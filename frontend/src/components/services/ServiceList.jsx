import ServiceCard from "./ServiceCard";

const services = [
  {
    id: 1,
    name: "General Checkup",
    categories: ["Checkup"],
    description:
      "Complete physical examination for your pet.",
  },
  {
    id: 2,
    name: "Vaccination",
    categories: ["Vaccination"],
    description:
      "Protect your pet from infectious diseases.",
  },
  {
    id: 3,
    name: "Dental Care",
    categories: ["Dental"],
    description:
      "Professional dental cleaning and treatment.",
  },
];

const ServiceList = () => {
  return (
    <section className="flex-1">
      <div className="space-y-5">
        {services.map((service) => (
          <ServiceCard
            key={service.id}
            service={service}
          />
        ))}
      </div>
    </section>
  );
};

export default ServiceList;