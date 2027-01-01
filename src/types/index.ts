export type BookCategory =
  | 'Fiction'
  | 'Non-Fiction'
  | 'Mystery & Thriller'
  | 'Romance'
  | 'Science Fiction'
  | 'Fantasy'
  | 'Self-Development'
  | 'Biography'
  | 'Academic Books'
  | "Children's Books";

export type CoverMotif =
  | 'botanical'
  | 'arch'
  | 'compass'
  | 'astrolabe'
  | 'waves'
  | 'labyrinth'
  | 'crescent'
  | 'colonnade'
  | 'grid'
  | 'peaks'
  | 'lantern'
  | 'quill'
  | 'orbit'
  | 'sunburst';

export interface BookCoverStyle {
  bg: string;
  accent: string;
  text: string;
  motif: CoverMotif;
  edition?: string;
}

export interface Book {
  id: string;
  title: string;
  subtitle?: string;
  author: string;
  publisher: string;
  isbn: string;
  category: BookCategory;
  description: string;
  pages: number;
  language: string;
  format: 'Hardcover' | 'Paperback' | 'Collector Edition';
  publishedDate: string;
  originalPrice: number;
  price: number;
  rating: number;
  reviewsCount: number;
  stock: number;
  isBestSeller?: boolean;
  isNewArrival?: boolean;
  isTrending?: boolean;
  isRecommended?: boolean;
  isSpecialOffer?: boolean;
  cover: BookCoverStyle;
}

export interface CategoryInfo {
  name: BookCategory;
  slug: string;
  description: string;
  color: string;
  accent: string;
  motif: CoverMotif;
  image?: string;
}

export interface CartItem {
  bookId: string;
  quantity: number;
}

export interface OrderRecord {
  id: string;
  createdAt: string;
  customerName: string;
  email: string;
  city: string;
  state: string;
  paymentMethod: string;
  items: { bookId: string; title: string; author: string; price: number; quantity: number }[];
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
}

export interface ToastMessage {
  id: string;
  message: string;
  type: 'success' | 'info' | 'error';
  actionLabel?: string;
  actionTo?: string;
}

export interface DemoUser {
  fullName: string;
  email: string;
  signedInAt: string;
}
