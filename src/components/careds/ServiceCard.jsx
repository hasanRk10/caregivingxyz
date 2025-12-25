'use client'
import Image from 'next/image';
import React from 'react';
import { FaStar } from 'react-icons/fa6';
import { MdAddShoppingCart } from 'react-icons/md';

const ServiceCard = ({service}) => {
   const { title, ratings, image, monthly_rate, hourly_rate, daily_rate, service_type } = service;
    return (
        <div className="card bg-base-100 shadow-xl hover:shadow-2xl transition">
      
      {/* Image */}
      <figure className="relative h-48">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover"
        />
        <span className="badge badge-secondary absolute top-3 left-3">
          {service_type}
        </span>
      </figure>

      {/* Body */}
      <div className="card-body p-4">
        
        {/* Title */}
        <h2 className="card-title text-lg">{title}</h2>

        {/* Rating */}
        <div className="flex items-center gap-1 text-sm">
          <FaStar className="text-warning" />
          <span>{ratings}</span>
        </div>

        {/* Pricing */}
        <div className="text-sm space-y-1 mt-2">
          <p>⏱ Hourly: <span className="font-semibold">৳{hourly_rate}</span></p>
          <p>📅 Daily: <span className="font-semibold">৳{daily_rate}</span></p>
          <p>🗓 Monthly: <span className="font-semibold">৳{monthly_rate}</span></p>
        </div>

        {/* Action */}
        <div className="card-actions mt-4">
          <button
            onClick={() => onAddToCart(product)}
            className="btn btn-primary btn-sm w-full gap-2"
          >
            <MdAddShoppingCart size={18} />
            Add to Cart
          </button>
        </div>

      </div>
    </div>
    );
};

export default ServiceCard;