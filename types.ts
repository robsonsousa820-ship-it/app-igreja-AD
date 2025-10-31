export interface Study {
  id: string;
  title: string;
  author: string;
  date: string;
  type: 'video' | 'text';
  youtubeId?: string;
  content?: string;
  topic: string;
  pdfUrl?: string;
  imageUrl?: string;
}

export interface Event {
  id: string;
  title: string;
  date: string;
  description: string;
  imageUrl: string;
  category: string;
}

export interface Leader {
  id: string;
  name: string;
  role: string;
  bio: string;
  imageUrl: string;
  imagePath?: string;
}

export interface Ministry {
    id: string;
    name: string;
    description: string;
    leader: string;
    imageUrl: string;
    detailedDescription?: string;
    schedule?: { day: string; time: string; activity: string }[];
    galleryImages?: string[];
    leaderId?: number;
}

export interface Testimonial {
    id: string;
    author: string;
    date: string;
    content: string;
    type: 'text' | 'video';
    videoUrl?: string;
}

export interface GalleryMedia {
    id: string;
    type: 'image' | 'video';
    src: string;
    thumbnail: string;
    title: string;
}

export interface Notification {
  id: string;
  title: string;
  date: string;
  read: boolean;
  link: string;
}

// Fix: Add User interface for authentication context.
export interface User {
  uid: string;
  email: string | null;
  displayName: string | null;
}