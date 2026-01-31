import { IBecomeHostPayload } from "../types/payload"; // Assuming IBecomeHostPayload or a related type should now include 'id: string'

export const mockListing: (IBecomeHostPayload & { id: string })[] = [
  // 1. Lekki Luxury Apartment
  {
    id: "lst-a8d2e9c1", // Added ID
    propertyInfo: {
      propertyType: "Entire place",
      propertyCategory: ["Apartment"],
    },
    address: {
      streetAddress: "Admiralty Way",
      city: "Lagos",
      state: "Lagos",
      neighborhood: "Lekki Phase 1",
    },
    propertyBasics: { guests: 3, bedrooms: 3, beds: 3, bathrooms: 2 },
    propertyAmenities: {
      essentials: ["Wifi", "Air Conditioning", "Kitchen", "TV"],
      safetyFeatures: ["Fire Extinguisher"],
    },
    photos: [
      "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/1648768/pexels-photo-1648768.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/439227/pexels-photo-439227.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/276724/pexels-photo-276724.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/271743/pexels-photo-271743.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
    propertyDescription: {
      title: "Luxury Apartment in Lekki Phase 1",
      description:
        "A fully furnished 3-bedroom luxury apartment with elegant décor and quick access to Lekki hotspots.",
    },
    pricing: { currency: "NGN", price: 45000 },
    propertyAvailability: {
      minimumStay: 1,
      maximumStay: 21,
      checkInTime: "14:00",
      checkOutTime: "11:00",
      advanceNotice: "24 hours",
      prepTimeBtwBookings: "2 hours",
      availableFrom: "2025-01-01",
      availableTo: "2025-04-30", // Shorter period
    },
    houseRules: {
      rules: { smoking: false, pets: false, events: false },
      quietHoursStart: "22:00",
      quietHoursEnd: "06:00",
    },
    bookings: {
      instantBooking: true,
      requirements: { id: true, positiveReviewsOnly: false },
      cancellation: "Flexible",
    },
    ratings: { average: 4.7, reviews: 87 },
    completed: true,
  },

  // 2. Ikoyi Modern Suite
  {
    id: "lst-b1f4g6h2", // Added ID
    propertyInfo: {
      propertyType: "Entire place",
      propertyCategory: ["Apartment"],
    },
    address: {
      streetAddress: "Glover Road",
      city: "Lagos",
      state: "Lagos",
      neighborhood: "Ikoyi",
    },
    propertyBasics: { guests: 2, bedrooms: 2, beds: 2, bathrooms: 2 },
    propertyAmenities: {
      essentials: ["Wifi", "Air Conditioning", "Kitchen", "TV"],
      safetyFeatures: ["First Aid Kit"],
    },
    photos: [
      "https://images.pexels.com/photos/1457847/pexels-photo-1457847.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/186077/pexels-photo-186077.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/271816/pexels-photo-271816.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/3935320/pexels-photo-3935320.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/3935338/pexels-photo-3935338.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
    propertyDescription: {
      title: "Modern Suite in Ikoyi",
      description:
        "A stylish and serene 2-bedroom suite ideal for business travelers seeking comfort and privacy.",
    },
    pricing: { currency: "NGN", price: 68000 },
    propertyAvailability: {
      minimumStay: 1,
      maximumStay: 30,
      checkInTime: "13:00",
      checkOutTime: "11:00",
      advanceNotice: "24 hours",
      prepTimeBtwBookings: "3 hours",
      availableFrom: "2025-06-01", // New start date
      availableTo: "2025-11-30", // Shorter period
    },
    houseRules: {
      rules: { smoking: false, pets: true, events: false },
      quietHoursStart: "23:00",
      quietHoursEnd: "07:00",
    },
    bookings: {
      instantBooking: false,
      requirements: { id: true, positiveReviewsOnly: true },
      cancellation: "Moderate",
    },
    ratings: { average: 4.5, reviews: 64 },
    completed: true,
  },

  // 3. Beachfront Home - Oniru
  {
    id: "lst-c3h7j0k3", // Added ID
    propertyInfo: {
      propertyType: "Entire place",
      propertyCategory: ["House", "Beachfront"],
    },
    address: {
      streetAddress: "Ligali Ayorinde",
      city: "Lagos",
      state: "Lagos",
      neighborhood: "Oniru",
    },
    propertyBasics: { guests: 4, bedrooms: 2, beds: 3, bathrooms: 2 },
    propertyAmenities: {
      essentials: ["Wifi", "Kitchen", "Air Conditioning"],
      safetyFeatures: ["Smoke Detector"],
    },
    photos: [
      "https://images.pexels.com/photos/2373729/pexels-photo-2373729.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/2080075/pexels-photo-2080075.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/1034584/pexels-photo-1034584.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/1126742/pexels-photo-1126742.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/2607103/pexels-photo-2607103.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
    propertyDescription: {
      title: "Beachfront Home at Oniru",
      description:
        "Cozy waterfront home offering ocean views and serene evenings near Landmark Beach.",
    },
    pricing: { currency: "NGN", price: 52000 },
    propertyAvailability: {
      minimumStay: 2,
      maximumStay: 14,
      checkInTime: "15:00",
      checkOutTime: "10:00",
      advanceNotice: "48 hours",
      prepTimeBtwBookings: "4 hours",
      availableFrom: "2025-01-01",
      availableTo: "2025-06-30", // Shorter period
    },
    houseRules: {
      rules: { smoking: false, pets: false, events: true },
      quietHoursStart: "21:00",
      quietHoursEnd: "06:00",
    },
    bookings: {
      instantBooking: true,
      requirements: { id: true, positiveReviewsOnly: false },
      cancellation: "Flexible",
    },
    ratings: { average: 4.8, reviews: 103 },
    completed: true,
  },

  // 4. VI Serviced Apartment
  {
    id: "lst-d9m4n2p5", // Added ID
    propertyInfo: {
      propertyType: "Entire place",
      propertyCategory: ["Apartment"],
    },
    address: {
      streetAddress: "Akin Adesola Street",
      city: "Lagos",
      state: "Lagos",
      neighborhood: "Victoria Island",
    },
    propertyBasics: { guests: 2, bedrooms: 1, beds: 1, bathrooms: 1 },
    propertyAmenities: {
      essentials: ["Wifi", "Air Conditioning", "TV"],
      safetyFeatures: ["Fire Extinguisher"],
    },
    photos: [
      "https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/667838/pexels-photo-667838.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/279746/pexels-photo-279746.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/2988863/pexels-photo-2988863.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
    propertyDescription: {
      title: "Serviced Apartment in Victoria Island",
      description:
        "A premium single-bedroom serviced apartment ideal for corporate visitors.",
    },
    pricing: { currency: "NGN", price: 30000 },
    propertyAvailability: {
      minimumStay: 1,
      maximumStay: 30,
      checkInTime: "14:00",
      checkOutTime: "11:00",
      advanceNotice: "2 hours",
      prepTimeBtwBookings: "1 hour",
      availableFrom: "2025-07-01", // New start date
      availableTo: "2026-01-31", // Rolls into next year
    },
    houseRules: {
      rules: { smoking: false, pets: false, events: false },
      quietHoursStart: "22:00",
      quietHoursEnd: "07:00",
    },
    bookings: {
      instantBooking: true,
      requirements: { id: false, positiveReviewsOnly: false },
      cancellation: "Strict",
    },
    ratings: { average: 4.3, reviews: 42 },
    completed: true,
  },

  // 5. Yaba Studio
  {
    id: "lst-e0q6r8s7", // Added ID
    propertyInfo: {
      propertyType: "Entire place",
      propertyCategory: ["Studio"],
    },
    address: {
      streetAddress: "Herbert Macaulay Way",
      city: "Lagos",
      state: "Lagos",
      neighborhood: "Yaba",
    },
    propertyBasics: { guests: 2, bedrooms: 1, beds: 1, bathrooms: 1 },
    propertyAmenities: {
      essentials: ["Wifi", "Kitchen", "TV"],
      safetyFeatures: ["Smoke Detector"],
    },
    photos: [
      "https://images.pexels.com/photos/3935338/pexels-photo-3935338.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/271676/pexels-photo-271676.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/3935320/pexels-photo-3935320.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/439227/pexels-photo-439227.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/1034584/pexels-photo-1034584.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
    propertyDescription: {
      title: "Affordable Studio in Yaba",
      description:
        "Budget-friendly and clean studio close to UNILAG and major transport routes.",
    },
    pricing: { currency: "NGN", price: 15000 },
    propertyAvailability: {
      minimumStay: 1,
      maximumStay: 14,
      checkInTime: "13:00",
      checkOutTime: "10:00",
      advanceNotice: "12 hours",
      prepTimeBtwBookings: "1 hour",
      availableFrom: "2025-01-10", // Available early in the year
      availableTo: "2025-03-31", // Short seasonal availability
    },
    houseRules: {
      rules: { smoking: false, pets: false, events: false },
      quietHoursStart: "22:00",
      quietHoursEnd: "06:00",
    },
    bookings: {
      instantBooking: false,
      requirements: { id: true, positiveReviewsOnly: false },
      cancellation: "Moderate",
    },
    ratings: { average: 4.1, reviews: 29 },
    completed: true,
  },

  // 6. Surulere Private Room
  {
    id: "lst-f5t9u3v8", // Added ID
    propertyInfo: {
      propertyType: "Private room",
      propertyCategory: ["Shared Home"],
    },
    address: {
      streetAddress: "Ojuelegba Road",
      city: "Lagos",
      state: "Lagos",
      neighborhood: "Surulere",
    },
    propertyBasics: { guests: 1, bedrooms: 1, beds: 1, bathrooms: 1 },
    propertyAmenities: {
      essentials: ["Wifi", "TV"],
      safetyFeatures: ["Fire Extinguisher"],
    },
    photos: [
      "https://images.pexels.com/photos/271639/pexels-photo-271639.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/271735/pexels-photo-271735.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/271743/pexels-photo-271743.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/271790/pexels-photo-271790.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
    propertyDescription: {
      title: "Private Room in Surulere",
      description:
        "A cozy private room in a shared home with friendly hosts and easy transport access.",
    },
    pricing: { currency: "NGN", price: 10000 },
    propertyAvailability: {
      minimumStay: 1,
      maximumStay: 10,
      checkInTime: "14:00",
      checkOutTime: "10:00",
      advanceNotice: "4 hours",
      prepTimeBtwBookings: "1 hour",
      availableFrom: "2025-04-01",
      availableTo: "2025-04-30", // Only available for one month
    },
    houseRules: {
      rules: { smoking: false, pets: false, events: false },
      quietHoursStart: "22:00",
      quietHoursEnd: "07:00",
    },
    bookings: {
      instantBooking: false,
      requirements: { id: false, positiveReviewsOnly: false },
      cancellation: "Flexible",
    },
    ratings: { average: 4.0, reviews: 18 },
    completed: true,
  },

  // 7. Ikeja GRA Duplex
  {
    id: "lst-g2w0x4y9", // Added ID
    propertyInfo: {
      propertyType: "Entire place",
      propertyCategory: ["Duplex"],
    },
    address: {
      streetAddress: "Isaac John Street",
      city: "Lagos",
      state: "Lagos",
      neighborhood: "Ikeja GRA",
    },
    propertyBasics: { guests: 5, bedrooms: 3, beds: 4, bathrooms: 3 },
    propertyAmenities: {
      essentials: ["Wifi", "Kitchen", "Air Conditioning", "TV"],
      safetyFeatures: ["Smoke Detector", "Fire Extinguisher"],
    },
    photos: [
      "https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/259647/pexels-photo-259647.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/667838/pexels-photo-667838.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/259593/pexels-photo-259593.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
    propertyDescription: {
      title: "Family Duplex in Ikeja GRA",
      description:
        "A spacious and elegant duplex home perfect for families and group stays.",
    },
    pricing: { currency: "NGN", price: 60000 },
    propertyAvailability: {
      minimumStay: 2,
      maximumStay: 30,
      checkInTime: "14:00",
      checkOutTime: "11:00",
      advanceNotice: "24 hours",
      prepTimeBtwBookings: "3 hours",
      availableFrom: "2025-01-01",
      availableTo: "2025-12-31", // Year-long availability
    },
    houseRules: {
      rules: { smoking: false, pets: true, events: true },
      quietHoursStart: "21:00",
      quietHoursEnd: "06:00",
    },
    bookings: {
      instantBooking: false,
      requirements: { id: true, positiveReviewsOnly: false },
      cancellation: "Strict",
    },
    ratings: { average: 4.6, reviews: 92 },
    completed: true,
  },

  // 8. Banana Island Penthouse
  {
    id: "lst-h8z1a5b6", // Added ID
    propertyInfo: {
      propertyType: "Entire place",
      propertyCategory: ["Penthouse", "Luxury"],
    },
    address: {
      streetAddress: "Bourdillon Road",
      city: "Lagos",
      state: "Lagos",
      neighborhood: "Banana Island",
    },
    propertyBasics: { guests: 4, bedrooms: 2, beds: 2, bathrooms: 2 },
    propertyAmenities: {
      essentials: ["Wifi", "Air Conditioning", "Kitchen", "TV"],
      safetyFeatures: ["Smoke Detector"],
    },
    photos: [
      "https://images.pexels.com/photos/279746/pexels-photo-279746.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/3935338/pexels-photo-3935338.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/3935320/pexels-photo-3935320.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
    propertyDescription: {
      title: "Penthouse in Banana Island",
      description:
        "Top-floor penthouse offering premier comfort and stunning skyline views.",
    },
    pricing: { currency: "NGN", price: 110000 },
    propertyAvailability: {
      minimumStay: 3,
      maximumStay: 60,
      checkInTime: "15:00",
      checkOutTime: "11:00",
      advanceNotice: "48 hours",
      prepTimeBtwBookings: "5 hours",
      availableFrom: "2025-09-01", // Late year availability
      availableTo: "2026-03-31", // Rolls into next year
    },
    houseRules: {
      rules: { smoking: false, pets: false, events: true },
      quietHoursStart: "22:00",
      quietHoursEnd: "07:00",
    },
    bookings: {
      instantBooking: true,
      requirements: { id: true, positiveReviewsOnly: true },
      cancellation: "Flexible",
    },
    ratings: { average: 4.9, reviews: 120 },
    completed: true,
  },

  // 9. Festac Town Cozy Flat
  {
    id: "lst-i7c3d0e4", // Added ID
    propertyInfo: {
      propertyType: "Entire place",
      propertyCategory: ["Apartment"],
    },
    address: {
      streetAddress: "Festac Road",
      city: "Lagos",
      state: "Lagos",
      neighborhood: "Festac Town",
    },
    propertyBasics: { guests: 3, bedrooms: 2, beds: 2, bathrooms: 2 },
    propertyAmenities: {
      essentials: ["Wifi", "Air Conditioning", "Kitchen"],
      safetyFeatures: ["First Aid Kit"],
    },
    photos: [
      "https://images.pexels.com/photos/1571457/pexels-photo-1571457.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/1648768/pexels-photo-1648768.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/2988863/pexels-photo-2988863.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
    propertyDescription: {
      title: "Cozy Flat in Festac Town",
      description:
        "Affordable 2-bedroom flat with modern amenities, ideal for short or long stays.",
    },
    pricing: { currency: "NGN", price: 25000 },
    propertyAvailability: {
      minimumStay: 1,
      maximumStay: 20,
      checkInTime: "13:00",
      checkOutTime: "11:00",
      advanceNotice: "12 hours",
      prepTimeBtwBookings: "2 hours",
      availableFrom: "2025-05-01",
      availableTo: "2025-08-31", // Mid-year availability
    },
    houseRules: {
      rules: { smoking: false, pets: true, events: false },
      quietHoursStart: "22:00",
      quietHoursEnd: "06:00",
    },
    bookings: {
      instantBooking: false,
      requirements: { id: true, positiveReviewsOnly: false },
      cancellation: "Moderate",
    },
    ratings: { average: 4.2, reviews: 37 },
    completed: true,
  },

  // 10. Maryland Guest Room
  {
    id: "lst-j6f2g4h1", // Added ID
    propertyInfo: {
      propertyType: "Private room",
      propertyCategory: ["Shared Home"],
    },
    address: {
      streetAddress: "Ikorodu Road",
      city: "Lagos",
      state: "Lagos",
      neighborhood: "Maryland",
    },
    propertyBasics: { guests: 1, bedrooms: 1, beds: 1, bathrooms: 1 },
    propertyAmenities: {
      essentials: ["Wifi", "TV"],
      safetyFeatures: ["Smoke Detector"],
    },
    photos: [
      "https://images.pexels.com/photos/271639/pexels-photo-271639.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/271735/pexels-photo-271735.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/271790/pexels-photo-271790.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
    propertyDescription: {
      title: "Guest Room in Maryland",
      description:
        "Private room in a friendly home, close to shopping and transport.",
    },
    pricing: { currency: "NGN", price: 9000 },
    propertyAvailability: {
      minimumStay: 1,
      maximumStay: 15,
      checkInTime: "14:00",
      checkOutTime: "10:00",
      advanceNotice: "6 hours",
      prepTimeBtwBookings: "1 hour",
      availableFrom: "2025-10-01",
      availableTo: "2025-12-31", // Late year availability
    },
    houseRules: {
      rules: { smoking: false, pets: false, events: false },
      quietHoursStart: "22:00",
      quietHoursEnd: "07:00",
    },
    bookings: {
      instantBooking: false,
      requirements: { id: false, positiveReviewsOnly: false },
      cancellation: "Flexible",
    },
    ratings: { average: 4.0, reviews: 15 },
    completed: true,
  },

  // 11. Apapa Warehouse Loft
  {
    id: "lst-k9l5m7n3", // Added ID
    propertyInfo: {
      propertyType: "Entire place",
      propertyCategory: ["Loft", "Industrial"],
    },
    address: {
      streetAddress: "Apapa Wharf Road",
      city: "Lagos",
      state: "Lagos",
      neighborhood: "Apapa",
    },
    propertyBasics: { guests: 6, bedrooms: 3, beds: 4, bathrooms: 2 },
    propertyAmenities: {
      essentials: ["Wifi", "Kitchen", "Air Conditioning"],
      safetyFeatures: ["Fire Extinguisher"],
    },
    photos: [
      "https://images.pexels.com/photos/271676/pexels-photo-271676.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/259647/pexels-photo-259647.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/2607103/pexels-photo-2607103.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
    propertyDescription: {
      title: "Warehouse Loft in Apapa",
      description:
        "Spacious loft with industrial charm, suitable for events or group stays.",
    },
    pricing: { currency: "NGN", price: 70000 },
    propertyAvailability: {
      minimumStay: 2,
      maximumStay: 30,
      checkInTime: "14:00",
      checkOutTime: "11:00",
      advanceNotice: "24 hours",
      prepTimeBtwBookings: "3 hours",
      availableFrom: "2025-06-01",
      availableTo: "2025-08-31", // Mid-year seasonal use
    },
    houseRules: {
      rules: { smoking: true, pets: false, events: true },
      quietHoursStart: "22:00",
      quietHoursEnd: "06:00",
    },
    bookings: {
      instantBooking: true,
      requirements: { id: true, positiveReviewsOnly: false },
      cancellation: "Moderate",
    },
    ratings: { average: 4.4, reviews: 48 },
    completed: true,
  },

  // 12. Ajah Beach House
  {
    id: "lst-o4p1q5r0", // Added ID
    propertyInfo: {
      propertyType: "Entire place",
      propertyCategory: ["House", "Beachfront"],
    },
    address: {
      streetAddress: "Elegushi Beach Road",
      city: "Lagos",
      state: "Lagos",
      neighborhood: "Ajah",
    },
    propertyBasics: { guests: 5, bedrooms: 3, beds: 4, bathrooms: 3 },
    propertyAmenities: {
      essentials: ["Wifi", "Air Conditioning", "Kitchen", "TV"],
      safetyFeatures: ["Smoke Detector", "Fire Extinguisher"],
    },
    photos: [
      "https://images.pexels.com/photos/2080075/pexels-photo-2080075.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/2373729/pexels-photo-2373729.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/1126742/pexels-photo-1126742.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
    propertyDescription: {
      title: "Beach House in Ajah",
      description:
        "Spacious 3-bedroom beach house with direct access to the sand and sea, perfect for families.",
    },
    pricing: { currency: "NGN", price: 80000 },
    propertyAvailability: {
      minimumStay: 2,
      maximumStay: 21,
      checkInTime: "15:00",
      checkOutTime: "11:00",
      advanceNotice: "24 hours",
      prepTimeBtwBookings: "4 hours",
      availableFrom: "2025-01-01",
      availableTo: "2025-12-31", // Year-long availability
    },
    houseRules: {
      rules: { smoking: false, pets: true, events: true },
      quietHoursStart: "22:00",
      quietHoursEnd: "06:00",
    },
    bookings: {
      instantBooking: true,
      requirements: { id: true, positiveReviewsOnly: true },
      cancellation: "Flexible",
    },
    ratings: { average: 4.6, reviews: 75 },
    completed: true,
  },
];
