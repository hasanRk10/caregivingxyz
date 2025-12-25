import React from "react";
import services from "@/data/services.json";
import ServiceCard from "../careds/ServiceCard";


const CareServices = () => {
    
  return (
    <div>
      <h2 className="text-center text-4xl font-bold mb-10">Our Services</h2>
      <div className='grid md:grid-cols-3 gap-5'>
          {services.map((service) => (
          <ServiceCard
            key={service.title}
            service={service}            
            
          />
        ))}
      </div>
    </div>
  );
};

export default CareServices;
