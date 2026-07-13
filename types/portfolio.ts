export type PortfolioImage = {
  src: string;
  alt?: string;
  width?: number;
  height?: number;
};

export type Portfolio = {
  slug: string;
  title: string;
  client?: string;
  category?: string[];
  thumbnail: PortfolioImage;
  coverImage: PortfolioImage;
  coverVideo?: string;
  gallery: PortfolioImage[];
  summary?: string;
  description?: string;
  year: number;
  isFeatured: boolean;
  isPublished: boolean;
  order: number;
};
