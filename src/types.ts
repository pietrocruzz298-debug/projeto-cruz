export interface PhoneColor {
  id: string;
  name: string;
  hex: string;
  bgClass: string;
  accentColor: string;
  borderColor: string;
  description: string;
}

export interface PhoneSpec {
  category: string;
  items: {
    label: string;
    value: string;
    highlighted?: boolean;
  }[];
}

export interface CompetitorDevice {
  name: string;
  brand: string;
  screen: string;
  camera: string;
  processor: string;
  battery: string;
  weight: string;
  price: string;
  isAero?: boolean;
}

export interface PreOrderSubmission {
  id: string;
  fullName: string;
  email: string;
  colorId: string;
  storageGb: number;
  engraving?: string;
  isVipPass: boolean;
  timestamp: string;
  bookingCode: string;
}
