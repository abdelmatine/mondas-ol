export type Language = "de" | "en" | "fr" | "ar";

export interface Testimonial {
  id: string;
  userId: string;
  userName: string;
  userRole: string;
  text: string;
  rating: number;
  date: string;
}
