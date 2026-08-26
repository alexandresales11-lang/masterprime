export interface ServiceItem {
  id: string;
  title: string;
  category: 'lavagem' | 'pintura' | 'interior' | 'restauracao';
  shortDesc: string;
  fullDesc: string;
  duration: string;
  iconName: string;
  highlights: string[];
  recommendedFor: string;
  badge?: string;
}

export interface BeforeAfterItem {
  id: string;
  title: string;
  vehicle: string;
  service: string;
  beforeImg: string;
  afterImg: string;
  description: string;
  benefits: string[];
}

export interface TestimonialReview {
  id: string;
  author: string;
  vehicle: string;
  rating: number;
  date: string;
  content: string;
  verified: boolean;
  avatarUrl?: string;
  serviceType: string;
}

export interface DirectMessageProof {
  id: string;
  platform: 'whatsapp' | 'instagram';
  author: string;
  avatarUrl: string;
  time: string;
  messages: {
    sender: 'client' | 'masterprime';
    text: string;
    time: string;
    audioDuration?: string;
  }[];
}

export interface AudioReview {
  id: string;
  clientName: string;
  vehicle: string;
  audioDuration: string;
  transcript: string;
  clientAvatar: string;
  rating: number;
  highlight: string;
}

export interface VehicleTypeOption {
  id: string;
  name: string;
  category: string;
  icon: string;
  multiplier: number;
  examples: string;
}

export interface HotspotArea {
  id: string;
  label: string;
  x: number; // percentage
  y: number; // percentage
  problem: string;
  solution: string;
  serviceId: string;
  iconName: string;
}
