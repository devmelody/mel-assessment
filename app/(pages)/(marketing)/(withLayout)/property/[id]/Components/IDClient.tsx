"use client";
import BackButton from "@/app/Components/BackButton";
import { mockListing } from "@/app/data/mockList";
import { formatCurrency } from "@/app/lib/helpers";
import { ChevronLeft, ChevronRight, MapPin, Star } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

const IDClient = ({ id }: { id: string }) => {
  const [currentSlide, setCurrentSlide] = useState(1);
  const data = mockListing.find(({ id: idx }) => idx == id);
  if (!data) return;

  const {
    propertyDescription,
    ratings,
    propertyInfo,
    address,
    photos,
    // propertyAmenities,
    propertyBasics,
    pricing,
  } = data;
  const { title, description } = propertyDescription;
  const { average, reviews } = ratings;
  const { propertyType } = propertyInfo;
  const { city, state } = address;
  // const { essentials, safetyFeatures } = propertyAmenities;
  const { guests, bedrooms, beds, bathrooms } = propertyBasics;
  const { price } = pricing;

  return (
    <main>
      <BackButton />
      <div className="mt-8">
        <div>
          <h2>{title}</h2>
          <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4 mt-2">
            <div className="flex items-center gap-1">
              <Star fill="black" strokeWidth={0} size={18} />
              <p>{average}</p>
              <p className="text-sm underline">{reviews} reviews</p>
            </div>
            <div className="flex items-center gap-1">
              <MapPin size={18} />
              <p className="text-sm underline">
                {city}, {state}, Nigeria
              </p>
            </div>
          </div>
        </div>
        <div className="hidden h-150 rounded-2xl overflow-hidden gap-4 md:grid grid-cols-1 md:grid-cols-2 mt-8">
          <div>
            <Image
              src={photos[0]}
              alt="img"
              width={500}
              height={500}
              className="size-full object-cover"
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 grid-rows-2">
            {photos.slice(1, 5).map((photo, idx) => {
              return (
                <div key={idx}>
                  <Image
                    src={photo}
                    alt="img"
                    width={500}
                    height={500}
                    className="size-full object-cover"
                  />
                </div>
              );
            })}
          </div>
        </div>
        <div className="md:hidden aspect-square mt-8 rounded-lg relative">
          <div
            className="absolute active:scale-95 hover:scale-101 transition-all ease-linear duration-300 bg-white top-1/2 -translate-y-1/2 left-0 -translate-x-1/2 p-2 rounded-full shadow-2xl cursor-pointer z-10"
            onClick={() => {
              if (currentSlide <= 0) {
                setCurrentSlide(photos.length - 1);
              } else setCurrentSlide(currentSlide - 1);
            }}
          >
            <ChevronLeft size={16} />
          </div>
          <div
            className="absolute active:scale-95 hover:scale-101 transition-all ease-linear duration-300 bg-white top-1/2 -translate-y-1/2 right-0 translate-x-1/2 p-2 rounded-full shadow-2xl cursor-pointer z-10"
            onClick={() => {
              if (currentSlide >= photos.length - 1) {
                setCurrentSlide(0);
              } else setCurrentSlide(currentSlide + 1);
            }}
          >
            <ChevronRight size={16} />
          </div>
          <div className="size-full overflow-hidden rounded-lg">
            <div
              className="transition-all ease-linear duration-300 flex size-full -translate-x-(--slideI)"
              style={
                { "--slideI": `${currentSlide * 100}%` } as React.CSSProperties
              }
            >
              {photos.map((photo, idx) => {
                return (
                  <div key={idx} className="aspect-square shrink-0">
                    <Image
                      src={photo}
                      alt="img"
                      width={500}
                      height={500}
                      className="size-full object-cover"
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
        <div className="mt-6">
          <p>
            {propertyType} hosted by {"Name"}
          </p>
        </div>
        <div className="mt-3 flex flex-col md:flex-row gap-6 md:items-start">
          <div className="flex-3">
            <div className="flex flex-wrap gap-2 *:after:ml-2 *:not-last:after:content-['\2022'] *:text-text-light">
              <p>
                {guests} Guest{guests > 1 ? "s" : ""}
              </p>
              <p>
                {bedrooms} Bedroom{bedrooms > 1 ? "s" : ""}
              </p>
              <p>
                {beds} bed{beds > 1 ? "s" : ""}
              </p>
              <p>
                {bathrooms} Bathroom{bathrooms > 1 ? "s" : ""}
              </p>
            </div>
            <hr className="border border-border-default my-4" />
            <p>{description}</p>
            <hr className="border border-border-default my-4" />
            <p className="mb-2">What this place offers</p>
          </div>
          <div className="flex-1 p-6 shadow-md/[0.08] rounded-lg">
            <div className="flex items-center gap-1">
              <h3 className="text-2xl">{formatCurrency(price)}</h3>
              <p>Night</p>
            </div>
            <div className="flex items-center gap-1">
              <Star fill="black" strokeWidth={0} size={18} />
              <p>{average}</p>
              <p className="text-sm underline">{reviews} reviews</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default IDClient;
