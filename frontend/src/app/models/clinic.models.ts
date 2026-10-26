export interface ClinicInfo {
  id?: number;
  name: string;
  address: string;
  phone: string;
  whatsapp: string;
  email?: string;
  schedule: string;
  map_iframe_url: string;
  instagram_url?: string;
  facebook_url?: string;
}

export interface Service {
  id?: number;
  title: string;
  short_description: string;
  long_description: string;
  icon_name: string;
  video_url?: string;
  image?: string;
  order: number;
  is_active: boolean;
}

export interface ContactMessage {
  id?: number;
  name: string;
  email?: string;
  phone?: string;
  subject?: string;
  message: string;
  created_at?: string;
  is_read?: boolean;
}
