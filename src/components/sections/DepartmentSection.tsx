import { departmentData } from "./data";
import SectionHeader from "./SectionHeader";
import { Card, CardContent, CardTitle, CardImage } from "../Card";
import { Link } from "react-router-dom";

const DepartmentSection = () => {
  return (
    <>
      <section className="bg-gray-100 py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader className="text-center max-w-2xl mx-auto" subtitle="Our Departments" title="Providing Medical Care For The Sickest In Our Community." />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mt-10">
            {departmentData.map((data) => {
              const Icon = data.icon;
              return (
                <Card key={data.title} className="group bg-white cursor-pointer transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_8px_35px_rgba(30,58,138,0.2)] border border-slate-50 hover:border-b-4 hover:border-b-green-600">
                  <CardImage src={data.imagesrc} alt={data.title} />
                  <div className="p-8">
                    <CardTitle className="text-gray-700">{data.title}</CardTitle>
                    <CardContent className="text-gray-600 text-sm">{data.description}</CardContent>
                    <Link to={`/service?department=${encodeURIComponent(data.title)}`} className="card-btn mt-5">
                      {data.redoc}
                      {Icon && (
                        <span className="transition-transform duration-300 group-hover:translate-x-1">
                          <Icon size={10} />
                        </span>
                      )}
                    </Link>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};

export default DepartmentSection;
