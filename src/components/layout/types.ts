export interface CurrentUser {
  id: number;
  email: string | null;
  full_name: string | null;
  profile_picture: string | null;
  is_guest: boolean;
  created_at: string;
}

export interface UnreadCountResponse {
  unread_count: number;
}
