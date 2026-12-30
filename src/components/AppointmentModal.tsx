import { useEffect, useState, type FormEvent } from "react";
import { createPortal } from "react-dom";
import { FaCalendarAlt, FaClock, FaDownload, FaTimes, FaUserMd, FaVenusMars } from "react-icons/fa";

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
const formatReceiptDate = (date: string) => {
  const [year, month, day] = date.split("-");
  return year && month && day ? `${day}/${month}/${year.slice(-2)}` : "Not selected";
};

const AppointmentModal = ({ open, onClose }: AppointmentModalProps) => {
  const [appointment, setAppointment] = useState<AppointmentReceipt | null>(null);
  const [selectedDate, setSelectedDate] = useState("");
  const [dateError, setDateError] = useState("");
  const [timeError, setTimeError] = useState("");

  const today = new Date();
  const minDate = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
  const minTime = `${String(today.getHours()).padStart(2, "0")}:${String(today.getMinutes()).padStart(2, "0")}`;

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

  const submitAppointment = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget).entries());
    const date = String(data.date ?? "");
    const time = String(data.time ?? "");
    const submittedAt = new Date();
    const submittedDate = `${submittedAt.getFullYear()}-${String(submittedAt.getMonth() + 1).padStart(2, "0")}-${String(submittedAt.getDate()).padStart(2, "0")}`;
    if (!date || date < submittedDate) {
      setDateError("Choose today or a future date for your appointment.");
      setTimeError("");
      return;
    }
    const requestedDateTime = new Date(`${date}T${time}`);
    if (!time || Number.isNaN(requestedDateTime.getTime()) || requestedDateTime.getTime() <= submittedAt.getTime()) {
      setDateError("");
      setTimeError(date === submittedDate ? "For today, choose a time later than the current time." : "Choose a valid appointment time.");
      return;
    }
    setDateError("");
    setTimeError("");
    const token = `CC-${window.crypto.randomUUID().toUpperCase()}`;
    const patient: AppointmentReceipt = {
      name: String(data.name ?? ""),
      gender: String(data.gender ?? ""),
      date,
      time,
      token,
    };
    const form = event.currentTarget;
    await downloadReceipt(patient);
    form.reset();
    setSelectedDate("");
    setDateError("");
    setTimeError("");
    const subject = encodeURIComponent("CareClinic appointment request");
    const body = encodeURIComponent(Object.entries(data).map(([key, value]) => `${key}: ${value}`).join("\n"));
    window.location.assign(`mailto:info@careclinic.com?subject=${subject}&body=${body}`);
    setAppointment(patient);
  };

  const downloadReceipt = async (receiptData: AppointmentReceipt) => {
    const logo = new Image();
    logo.src = "/careclinic-logo.svg";
    await logo.decode();
    const logoCanvas = document.createElement("canvas");
    logoCanvas.width = logo.naturalWidth;
    logoCanvas.height = logo.naturalHeight;
    const logoContext = logoCanvas.getContext("2d");
    if (!logoContext) return;
    logoContext.fillStyle = "#ffffff";
    logoContext.fillRect(0, 0, logoCanvas.width, logoCanvas.height);
    logoContext.drawImage(logo, 0, 0);
    const logoBase64 = logoCanvas.toDataURL("image/jpeg", 0.9).split(",")[1];
    const logoBytes = Uint8Array.from(atob(logoBase64), (character) => character.charCodeAt(0));
    const escapePdfText = (value: string) => value.replace(/[^\x20-\x7E]/g, "?").replace(/([\\()])/g, "\\$1");
    const text = (value: string, x: number, y: number, size = 11, color = "0.16 0.22 0.2") =>
      `BT ${color} rg /F1 ${size} Tf ${x} ${y} Td (${escapePdfText(value)}) Tj ET`;
    const stream = [
      "q 0.94 0.97 0.95 rg 0 660 612 132 re f Q",
      "q 180 0 0 78 42 686 cm /Logo Do Q",
      text("APPOINTMENT", 276, 747, 18, "0.09 0.23 0.16"),
      text("REQUEST RECEIPT", 276, 724, 13, "0.18 0.49 0.36"),
      text("CARECLINIC PATIENT SERVICES", 276, 705, 8, "0.32 0.42 0.36"),
      text("REQUEST TOKEN", 48, 630, 9, "0.18 0.49 0.36"),
      text(receiptData.token, 48, 607, 15, "0.09 0.23 0.16"),
      "q 0.94 0.97 0.95 rg 40 405 532 165 re f Q",
      "q 0.18 0.49 0.36 rg 55 527 30 30 re f Q",
      text("P", 65, 537, 12, "1 1 1"),
      text("PATIENT", 101, 544, 8, "0.3 0.4 0.35"),
      text(receiptData.name, 101, 523, 13),
      "0.78 0.85 0.8 RG 0.7 w 55 505 m 557 505 l S",
      "q 0.18 0.49 0.36 rg 55 460 30 30 re f Q",
      text("A", 65, 470, 12, "1 1 1"),
      text("GENDER", 101, 477, 8, "0.3 0.4 0.35"),
      text(receiptData.gender, 101, 456, 13),
      "q 0.18 0.49 0.36 rg 55 415 30 30 re f Q",
      text("D", 65, 425, 12, "1 1 1"),
      text("DATE & TIME", 101, 432, 8, "0.3 0.4 0.35"),
      text(`${formatReceiptDate(receiptData.date)} at ${receiptData.time}`, 101, 411, 13),
      text("Your request is ready to send. Appointment confirmation is pending clinic review.", 48, 355, 10, "0.32 0.39 0.35"),
      text("Keep this receipt and token for your records.", 48, 333, 9, "0.42 0.48 0.44"),
      "q 0.18 0.49 0.36 rg 40 70 532 2 re f Q",
      text("CareClinic  |  info@careclinic.com", 48, 48, 9, "0.18 0.49 0.36"),
    ].join("\n");
    const objects = [
      "<< /Type /Catalog /Pages 2 0 R >>",
      "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
      "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R >> /XObject << /Logo 6 0 R >> >> /Contents 5 0 R >>",
      "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
      `<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`,
    ];
    const chunks: BlobPart[] = [];
    const offsets = [0];
    let byteOffset = 0;
    const writeText = (value: string) => {
      const bytes = new TextEncoder().encode(value);
      chunks.push(bytes);
      byteOffset += bytes.length;
    };
    writeText("%PDF-1.4\n");
    objects.forEach((object, index) => {
      offsets.push(byteOffset);
      writeText(`${index + 1} 0 obj\n${object}\nendobj\n`);
    });
    offsets.push(byteOffset);
    writeText(`6 0 obj\n<< /Type /XObject /Subtype /Image /Width ${logoCanvas.width} /Height ${logoCanvas.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${logoBytes.length} >>\nstream\n`);
    chunks.push(logoBytes);
    byteOffset += logoBytes.length;
    writeText(`\nendstream\nendobj\n`);
    const crossReferenceOffset = byteOffset;
    writeText(`xref\n0 ${offsets.length}\n0000000000 65535 f \n`);
    for (const offset of offsets.slice(1)) writeText(`${String(offset).padStart(10, "0")} 00000 n \n`);
    writeText(`trailer\n<< /Size ${offsets.length} /Root 1 0 R >>\nstartxref\n${crossReferenceOffset}\n%%EOF`);

    const blobUrl = URL.createObjectURL(new Blob(chunks, { type: "application/pdf" }));
    const downloadLink = document.createElement("a");
    downloadLink.href = blobUrl;
    downloadLink.download = `careclinic-receipt-${receiptData.token}.pdf`;
    downloadLink.click();
    window.setTimeout(() => URL.revokeObjectURL(blobUrl), 1000);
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
            <span className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-green-100 text-green-800"><FaUserMd className="text-3xl" /></span>
            <h3 className="text-2xl font-bold text-slate-900">Appointment request ready</h3>
            <p className="mt-2 max-w-lg text-sm leading-6 text-slate-600">Your email app should open with the request. Send that email to complete your booking request.</p>
            <div className="mt-6 w-full max-w-md rounded-xl bg-green-50 p-5 text-left">
              <p className="text-xs font-bold uppercase tracking-wider text-green-800">Appointment details</p>
              <p className="mt-3 flex items-center gap-2 text-sm text-slate-700"><FaUserMd className="shrink-0 text-green-700" /><strong>Patient:</strong> {appointment.name}</p>
              <p className="mt-2 flex items-center gap-2 text-sm text-slate-700"><FaVenusMars className="shrink-0 text-green-700" /><strong>Gender:</strong> {appointment.gender}</p>
              <p className="mt-2 flex items-center gap-2 text-sm text-slate-700"><FaCalendarAlt className="shrink-0 text-green-700" /><strong>Date:</strong> {formatReceiptDate(appointment.date)}</p>
              <p className="mt-2 flex items-center gap-2 text-sm text-slate-700"><FaClock className="shrink-0 text-green-700" /><strong>Time:</strong> {appointment.time || "Not selected"}</p>
              <p className="mt-3 break-all text-sm font-semibold text-green-900"><strong>Token:</strong> {appointment.token}</p>
            </div>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button type="button" onClick={() => void downloadReceipt(appointment)} aria-label="Download receipt PDF again" title="Download receipt PDF" className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-600 text-xl text-white transition hover:bg-green-700"><FaDownload /></button>
              <button type="button" onClick={() => { setAppointment(null); setSelectedDate(""); setDateError(""); setTimeError(""); }} className="rounded-xl bg-green-600 px-6 py-3 font-semibold text-white transition hover:bg-green-700">Book Another Appointment</button>
              <button type="button" onClick={onClose} className="rounded-xl border border-slate-200 px-6 py-3 font-semibold text-slate-700 hover:bg-slate-50">Done</button>
            </div>
          </div>
        ) : (
        <form autoComplete="off" onSubmit={submitAppointment} className="grid grid-cols-2 gap-x-3 gap-y-3 p-4 sm:gap-x-5 sm:gap-y-4 sm:p-7">
          <label className="text-sm font-medium text-slate-700">Name <span className="text-red-600">*</span>
            <input className={`${fieldsClassName} mt-1`} name="name" type="text" required />
          </label>
          <label className="text-sm font-medium text-slate-700">Phone <span className="text-red-600">*</span>
            <input className={`${fieldsClassName} mt-1`} name="phone" type="tel" required />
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
            <input className={`${fieldsClassName} mt-1`} name="email" type="email" />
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
            <input className={`${fieldsClassName} mt-1`} name="date" type="date" min={minDate} required onChange={(event) => { setSelectedDate(event.target.value); setDateError(""); setTimeError(""); }} />
            {dateError && <span role="alert" className="mt-1 block text-xs font-medium text-red-700">{dateError}</span>}
          </label>
          <label className="text-sm font-medium text-slate-700">Time <span className="text-red-600">*</span>
            <input className={`${fieldsClassName} mt-1`} name="time" type="time" min={selectedDate === minDate ? minTime : undefined} required onChange={() => setTimeError("")} />
            {timeError && <span role="alert" className="mt-1 block text-xs font-medium text-red-700">{timeError}</span>}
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
