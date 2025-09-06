export interface Feedback {
  id: string;
  name: string;
  rating: number;
  comment: string;
  timestamp: Date;
}

export interface DashboardStats {
  totalFeedbacks: number;
  averageRating: number;
  ratingDistribution: { [key: number]: number };
}