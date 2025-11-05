export interface EventSpace {
  _id: string;
  venueName: string;
  venueAddress: string;
  venueCategory: string;
  venueSubCategory: string[];
  venueMinCapacity: number;
  venueMaxCapacity: number;
  amenities: string[];
  pricePerDay: number;
  pricePerHour: number;
  pricePerPlate: number;
  visitVenueButton: boolean;
  tokenAmount: number;
  rating: number;
  reviews: string;
  availability: string;
  openingTime: string;
  closingTime: string;
  venueDescription: string;
  venueBannerImage: string;
  venuePhotos: string[];
  venueVideos: string[];
  approved: string;
  createdAt: string;
  updatedAt: string;
  __v: number;
}

export interface SearchFilters {
  location?: string;
  searchQuery?: string;
  onlyDate?: string;
  date?: string;
  startTime?: string;
  endTime?: string;
  ratingStart?: number;
  ratingEnd?: number;
  activityType?: string;
  order?: "asc" | "desc";
  sortBy?: string;
  eventType?: string;
  page?: number;
  limit?: number;
}

export interface ApiResponse {
  success: boolean;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  data: any;
  message: string;
}

export interface VenueDetailsResponse {
  _id: string;
  venueName: string;
  addToWishList: boolean;
  venueAddress: string;
  venueCategory: string;
  venueSubCategory: string[];
  venueMinCapacity: number;
  venueMaxCapacity: number;
  amenities: string[];
  pricePerDay: number;
  pricePerHour: number;
  pricePerPlate: number;
  googleMapLink: string;
  visitVenueButton: boolean;
  tokenAmount: number;
  rating: number;
  reviews: string;
  availability: string;
  openingTime: string;
  closingTime: string;
  venueDescription: string;
  venueBannerImage: string;
  ownerId: string;
  venuePhotos: string[];
  venueVideos: string[];
  approved: string;
  createdAt: string;
  updatedAt: string;
}
