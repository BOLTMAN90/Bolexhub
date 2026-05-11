export type UserProfile = {
  id: string;
  email: string;
  name: string | null;
  avatar_url: string | null;
  address: string | null;
  is_deleted: boolean | null;
  created_at: string | null;
  updated_at: string | null;
};
