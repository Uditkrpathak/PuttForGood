export interface Charity {
  id: string;
  name: string;
  category: string;
  description: string | null;
  impact_goal: string | null;
  location: string | null;
  image_url: string | null;
}

export interface Profile {
  id: string;
  full_name: string | null;
  subscription_status: 'active' | 'inactive' | 'lapsed';
  renewal_date: string | null;
  selected_charity_id: string | null;
  charities?: Charity;
  is_admin?: boolean;
}

export interface Score {
  id: string;
  score_value: number;
  played_at: string;
  user_id?: string;
  created_at?: string;
}

export interface WinnerProof {
  id: string;
  draw_id: string;
  user_id?: string;
  match_type: string;
  prize_amount: number;
  verification_status: "pending" | "verified" | "rejected";
  proof_url?: string | null;
  draws?: {
    draw_month: string;
  };
  created_at?: string;
}

export interface Draw {
  id: string;
  draw_month: string;
  winning_numbers: number[];
  total_pool: number;
  jackpot_amount?: number;
  is_published?: boolean;
  status: string;
  created_at?: string;
}
