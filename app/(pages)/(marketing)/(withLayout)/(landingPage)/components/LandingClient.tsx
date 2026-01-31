"use client";

import { mockListing } from "@/app/data/mockList";
import { formatCurrency } from "@/app/lib/helpers";
import { Dot, Star } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";

const LandingClient = () => {
  const router = useRouter();
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
      {mockListing.map(
        ({
          photos,
          propertyDescription,
          propertyBasics,
          propertyInfo,
          ratings,
          propertyAvailability,
          pricing,
          id,
        }) => {
          const { beds } = propertyBasics;
          const { title } = propertyDescription;
          const { propertyType } = propertyInfo;
          const { average } = ratings;
          const { availableFrom, availableTo } = propertyAvailability;
          const { price } = pricing;
          return (
            <div
              key={id}
              className="transition-all ease-linear duration-300 p-4 rounded-lg bg-surface-light shadow/[0.04] bg-clip-padding border border-border-default hover:scale-101 cursor-pointer active:scale-95"
              tabIndex={0}
              onClick={() => {
                router.push(`/property/${id}`);
              }}
            >
              <div className="relative aspect-square overflow-hidden rounded-md">
                <Image
                  src={photos[0]}
                  alt={title}
                  width={500}
                  height={500}
                  className="size-full object-cover"
                />
              </div>
              <div className="mt-3 flex flex-col gap-0.5">
                <div className="flex justify-between">
                  <p className="text-text font-medium">{title}</p>
                  <div className="flex items-center">
                    <Star fill="#FFD700" strokeWidth={0} size={20} />
                    <p className="text-sm">{average.toFixed(1)}</p>
                  </div>
                </div>
                <p className="flex items-center">
                  {propertyType}{" "}
                  <span>
                    <Dot />
                  </span>
                  <span>
                    {beds} bed{beds > 1 ? "s" : ""}
                  </span>
                </p>
                <p className="flex items-center gap-2">
                  <span>
                    {new Date(availableFrom).toLocaleDateString(undefined, {
                      day: "2-digit",
                      month: "short",
                    })}
                  </span>
                  -
                  <span>
                    {new Date(availableTo).toLocaleDateString(undefined, {
                      day: "2-digit",
                      month: "short",
                    })}
                  </span>
                </p>
                <p className="text-sm">
                  <span className="text-lg font-medium">
                    {formatCurrency(price)}{" "}
                  </span>
                  Night
                </p>
              </div>
            </div>
          );
        },
      )}
    </div>
  );
};

export default LandingClient;
