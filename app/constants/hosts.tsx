import {
  Car,
  Coffee,
  DoorOpen,
  House,
  Tv,
  Users,
  Wifi,
  Wind,
} from "lucide-react";

export const cancellationPolicy = [
  {
    name: "Flexible",
    description: "Full refund 24 hours before check-in",
  },

  {
    name: "Moderate",
    description: "Full refund 5 days before check-in",
  },
  {
    name: "Strict",
    description: "Full refund 14 days before check-in",
  },
];

export const propertyTypes = [
  {
    name: "Entire place",
    description: "Guests have the whole place to themselves",
    icon: <House size={32} />,
  },
  {
    name: "Private room",
    description: "Guests have their own room in a home",
    icon: <DoorOpen size={32} />,
  },
  {
    name: "Shared room",
    description: "Guests sleep in a room shared with others",
    icon: <Users size={32} />,
  },
] as const;

export const propertyCategory = [
  "House",
  "Apartment",
  "Guesthouse",
  "Hotel",
  "villa",
  "Bungalow",
  "Duplex",
  "studio",
  "Loft",
  "Cabin",
  "Cottage",
  "Penthouse",
];

export const propertyBasics = ["Guests", "Bedrooms", "Beds", "Bathrooms"];
export const propertyEssentials = [
  {
    name: "Wifi",
    icon: <Wifi />,
  },
  {
    name: "TV",
    icon: <Tv />,
  },
  {
    name: "Kitchen",
    icon: <Coffee />,
  },
  {
    name: "Air Conditioning",
    icon: <Wind />,
  },
  {
    name: "Free Parking",
    icon: <Car />,
  },
];

export const propertySafetyFeatures = [
  "Smoke alarm",
  "Fire extinguisher",
  "First aid kit",
  "Security Cameras",
];

export const hostFormSteps = [
  "Property Information",
  "Property Location",
  "Property Details",
  "Property Amenities",
  "Property Photos",
  "Property Description",
  "Pricing",
  "Availability",
  "Rules",
  "Bookings",
] as const;

export const hostFormStepsTitle = [
  {
    title: "What type of place will you host?",
    Description: "Choose the option that best describes your property",
  },
  {
    title: "Where is your place located?",
    Description:
      "Your address is only shared with guests after they have made a reservation",
  },
  {
    title: "Share some basics about your place",
    Description: "You can add more details later",
  },
  {
    title: "What amenities do you offer?",
    Description: "Select all that apply",
  },
  {
    title: "Add photos of your place",
    Description:
      "You'll need at least 5 photos to get started. You can add more or make changes later.",
  },
  {
    title: "Describe your place to guests",
    Description: "Share what makes your place special",
  },
  {
    title: "Set your pricing",
    Description: "You can change your prices anytime",
  },
  {
    title: "Set your availability",
    Description: "Control when guests can book your place",
  },
  {
    title: "Set house rules",
    Description: "Let guests know what to expect",
  },
  {
    title: "How do you want to receive bookings?",
    Description: "Choose your booking preferences",
  },
];
