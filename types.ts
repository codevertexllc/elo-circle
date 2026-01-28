
export type ProfileStatus = 'draft' | 'pending' | 'approved' | 'rejected';

export interface UserProfile {
  id: string;
  full_name: string;
  email?: string;
  avatar_url?: string;
  status: ProfileStatus;
  profile_completed: boolean; 
  is_admin: boolean;
  is_client: boolean;
  language: string;
  specialties: string[];
  chakra_states: string[];
  has_active_subscription: boolean;
  subscription_expires_at?: string;
}

export enum ChakraId {
  ROOT = 'root',
  SACRAL = 'sacral',
  SOLAR_PLEXUS = 'solar_plexus',
  HEART = 'heart',
  THROAT = 'throat',
  THIRD_EYE = 'third_eye',
  CROWN = 'crown'
}

export interface ChakraState {
  id: ChakraId;
  name: string;
  color: string;
  image: string;
}

export interface SessionChakraAnalysis {
  chakraId: ChakraId;
  state: string;
}

export interface TreatmentPlanItem {
  resource_id: string;
  category: 'tea' | 'crystal' | 'book' | 'prayer' | 'diagram' | 'other';
  note?: string;
}

export interface ReportContent {
  generated_at: string;
  interpretation?: string;
  treatment_plan?: {
    items: TreatmentPlanItem[];
  };
}

export interface ResourceItem {
  id: string;
  title: string;
  description: string;
  category: string;
  primary_asset_url?: string;
  asset_type?: 'image' | 'audio' | 'pdf' | 'video';
  rating_avg?: number;
  rating_count?: number;
  distribution: 'free' | 'paid_digital' | 'physical_external';
  audience: 'client' | 'therapist' | 'both';
  shareable: boolean;
  external_url?: string;
  price?: number;
}

export interface Client {
  id: string;
  user_id: string;
  name: string;
  contact: string;
  dob: string;
  avatar_url?: string;
  private_notes: string;
  archived: boolean;
  created_at: string;
}
