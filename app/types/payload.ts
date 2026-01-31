export interface IBecomeHostPayload {
  id: string;
  propertyInfo: {
    propertyType: string;
    propertyCategory: string[];
  };
  address: {
    streetAddress: string;
    city: string;
    state: string;
    neighborhood?: string;
    direction?: string;
  };
  propertyBasics: {
    guests: number;
    bedrooms: number;
    beds: number;
    bathrooms: number;
  };
  propertyAmenities: {
    essentials: string[];
    safetyFeatures: string[];
  };
  photos: string[];
  propertyDescription: {
    title: string;
    description: string;
  };
  pricing: {
    currency: "NGN";
    price: number;
    cleaningFee?: number;
    weeklyDiscount?: number;
  };
  propertyAvailability: {
    minimumStay: number;
    maximumStay: number;
    checkInTime: string;
    checkOutTime: string;
    advanceNotice: string;
    prepTimeBtwBookings: string;
    availableFrom: string;
    availableTo: string;
  };
  houseRules: {
    rules: {
      smoking: boolean;
      pets: boolean;
      events: boolean;
    };
    quietHoursStart: string;
    quietHoursEnd: string;
    additionalRules?: string;
  };
  bookings: {
    instantBooking: boolean;
    requirements: {
      id: boolean;
      positiveReviewsOnly: boolean;
    };
    cancellation: "Flexible" | "Moderate" | "Strict";
  };
  ratings: {
    average: number;
    reviews: number;
  };
  completed: boolean;
}

export interface ISignupPayload {
  first_name: string;
  last_name: string;
  email: string;
  password: string;
  phone_number: string;
  location: string;
  password_confirm: string;
}
export interface ISignInPayload {
  email_or_phone: string;
  password: string;
}
