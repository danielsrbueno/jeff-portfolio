export interface Photo {
  id: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  title?: string;
  year?: number;
  location?: string;
  blurDataURL?: string;
}

export interface Collection {
  id: string;
  title: string;
  description?: string;
  photos: Photo[];
}

export interface WorksData {
  collections: Collection[];
}

export interface Highlight {
  label: string;
  value: string;
}

export interface Portrait {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface InstagramContact {
  handle: string;
  url: string;
}

export interface WhatsAppContact {
  number: string;
  message: string;
}

export interface SiteData {
  name: string;
  tagline: string;
  seo: {
    title: string;
    description: string;
    url: string;
  };
  about: {
    headline: string;
    paragraphs: string[];
    portrait: Portrait;
    highlights: Highlight[];
  };
  contact: {
    instagram: InstagramContact;
    whatsapp: WhatsAppContact;
  };
}
