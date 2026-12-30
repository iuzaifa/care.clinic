import { useEffect, useState, type FormEvent } from "react";
import { createPortal } from "react-dom";
import { FaCheckCircle, FaTimes } from "react-icons/fa";

type AppointmentModalProps = {
  open: boolean;
  onClose: () => void;
};

type AppointmentReceipt = {
  name: string;
  gender: string;
  date: string;
  time: string;
  token: string;
};

const fieldsClassName = "w-full rounded-lg border border-slate-200 px-3.5 py-3 text-sm text-slate-800 outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-600/15";

const AppointmentModal = ({ open, onClose }: AppointmentModalProps) => {
  const [appointment, setAppointment] = useState<AppointmentReceipt | null>(null);
  const [dateError, setDateError] = useState("");

  const today = new Date();
  const minDate = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      window.removeEventListener("keydown", closeOnEscape);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, onClose]);

  if (!open) return null;

  const submitAppointment = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget).entries());
    const date = String(data.date ?? "");
    if (!date || date < minDate) {
      setDateError("Choose today or a future date for your appointment.");
      return;
    }
    setDateError("");
    const token = `CC-${Date.now().toString(36).toUpperCase()}-${window.crypto.randomUUID().slice(0, 8).toUpperCase()}`;
    const patient: AppointmentReceipt = {
      name: String(data.name ?? ""),
      gender: String(data.gender ?? ""),
      date,
      time: String(data.time ?? ""),
      token,
    };
    const subject = encodeURIComponent("CareClinic appointment request");
    const body = encodeURIComponent(Object.entries(data).map(([key, value]) => `${key}: ${value}`).join("\n"));
    window.location.href = `mailto:info@careclinic.com?subject=${subject}&body=${body}`;
    setAppointment(patient);
  };

  const downloadReceipt = () => {
    if (!appointment) return;
    const receipt = [
      "CareClinic Appointment Request Receipt",
      `Token: ${appointment.token}`,
      `Patient: ${appointment.name}`,
      `Gender: ${appointment.gender}`,
      `Date: ${appointment.date}`,
      `Time: ${appointment.time}`,
      "Status: Request ready to email; clinic confirmation is pending.",
    ].join("\n");
    const blobUrl = URL.createObjectURL(new Blob([receipt], { type: "text/plain;charset=utf-8" }));
    const downloadLink = document.createElement("a");
    downloadLink.href = blobUrl;
    downloadLink.download = `careclinic-receipt-${appointment.token}.txt`;
    downloadLink.click();
    URL.revokeObjectURL(blobUrl);
  };

  return createPortal(
    (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/60 p-3 sm:p-6" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section role="dialog" aria-modal="true" aria-labelledby="appointment-modal-title" className="w-full max-w-3xl rounded-2xl bg-white shadow-2xl sm:rounded-3xl">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-100 bg-white px-5 py-4 sm:px-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-green-800">CareClinic</p>
            <h2 id="appointment-modal-title" className="mt-1 text-xl font-bold text-slate-900 sm:text-2xl">Book Appointment</h2>
          </div>
          <button type="button" aria-label="Close appointment form" onClick={onClose} className="flex h-10 w-10 items-center justify-center rounded-full text-slate-500 hover:bg-slate-100 hover:text-slate-900">
            <FaTimes />
          </button>
        </div>

        {appointment ? (
          <div role="status" className="flex min-h-[380px] flex-col items-center justify-center px-5 py-10 text-center sm:px-10">
            <FaCheckCircle className="mb-4 text-5xl text-green-600" />
            <h3 className="text-2xl font-bold text-slate-900">Appointment request ready</h3>
            <p className="mt-2 max-w-lg text-sm leading-6 text-slate-600">Your email app should open with the request. Send that email to complete your booking request.</p>
            <div className="mt-6 w-full max-w-md rounded-xl bg-green-50 p-5 text-left">
              <p className="text-xs font-bold uppercase tracking-wider text-green-800">Appointment details</p>
              <p className="mt-3 text-sm text-slate-700"><strong>Patient:</strong> {appointment.name}</p>
              <p className="mt-2 text-sm text-slate-700"><strong>Gender:</strong> {appointment.gender}</p>
              <p className="mt-2 text-sm text-slate-700"><strong>Date:</strong> {appointment.date || "Not selected"}</p>
              <p className="mt-2 text-sm text-slate-700"><strong>Time:</strong> {appointment.time || "Not selected"}</p>
              <p className="mt-3 break-all text-sm font-semibold text-green-900"><strong>Token:</strong> {appointment.token}</p>
            </div>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button type="button" onClick={downloadReceipt} className="rounded-xl bg-green-600 px-6 py-3 font-semibold text-white transition hover:bg-green-700">Download Receipt</button>
              <button type="button" onClick={onClose} className="rounded-xl border border-slate-200 px-6 py-3 font-semibold text-slate-700 hover:bg-slate-50">Done</button>
            </div>
          </div>
        ) : (
        <form onSubmit={submitAppointment} className="grid grid-cols-2 gap-x-3 gap-y-3 p-4 sm:gap-x-5 sm:gap-y-4 sm:p-7">
          <label className="text-sm font-medium text-slate-700">Name <span className="text-red-600">*</span>
            <input className={`${fieldsClassName} mt-1`} name="name" type="text" autoComplete="name" required />
          </label>
          <label className="text-sm font-medium text-slate-700">Phone <span className="text-red-600">*</span>
            <input className={`${fieldsClassName} mt-1`} name="phone" type="tel" autoComplete="tel" required />
          </label>
          <label className="text-sm font-medium text-slate-700">Gender <span className="text-red-600">*</span>
            <select className={`${fieldsClassName} mt-1`} name="gender" required defaultValue="">
              <option value="" disabled>Select gender</option>
              <option>Female</option><option>Male</option><option>Non-binary</option><option>Prefer not to say</option>
            </select>
          </label>
          <label className="text-sm font-medium text-slate-700">Guardian Phone
            <input className={`${fieldsClassName} mt-1`} name="guardianPhone" type="tel" />
          </label>
          <label className="text-sm font-medium text-slate-700">Guardian Name
            <input className={`${fieldsClassName} mt-1`} name="guardianName" type="text" />
          </label>
          <label className="text-sm font-medium text-slate-700">Email
            <input className={`${fieldsClassName} mt-1`} name="email" type="email" autoComplete="email" />
          </label>
          <label className="text-sm font-medium text-slate-700">Department
            <select className={`${fieldsClassName} mt-1`} name="department" defaultValue="">
              <option value="">Select department</option>
              <option>Cardiology</option><option>Neurology</option><option>Orthopedics</option><option>Pediatrics</option><option>General Consultation</option>
            </select>
          </label>
          <label className="text-sm font-medium text-slate-700">Doctor
            <select className={`${fieldsClassName} mt-1`} name="doctor" defaultValue="">
              <option value="">Select doctor</option>
              <option>Dr. John Doe</option><option>Dr. Jane Smith</option><option>Dr. Robert Johnson</option>
            </select>
          </label>
          <label className="col-span-2 text-sm font-medium text-slate-700">Disease / Illness
            <textarea className={`${fieldsClassName} mt-1 resize-y`} name="disease" rows={2} />
          </label>
          <label className="text-sm font-medium text-slate-700">Date <span className="text-red-600">*</span>
            <input className={`${fieldsClassName} mt-1`} name="date" type="date" min={minDate} required onChange={() => setDateError("")} />
            {dateError && <span role="alert" className="mt-1 block text-xs font-medium text-red-700">{dateError}</span>}
          </label>
          <label className="text-sm font-medium text-slate-700">Time <span className="text-red-600">*</span>
            <input className={`${fieldsClassName} mt-1`} name="time" type="time" required />
          </label>
          <button type="submit" className="col-span-2 mt-1 inline-flex min-h-11 items-center justify-center rounded-xl bg-green-600 px-6 py-2.5 font-semibold text-white transition hover:bg-green-700">
            Send Appointment Request
          </button>
        </form>
        )}
      </section>
    </div>
    ),
    document.body,
  );
};

export default AppointmentModal;
