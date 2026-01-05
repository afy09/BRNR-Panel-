export interface DataAdmin {
  id: number;
  name: string;
  email: string;
  profile: string;
  role_id: number;
  status: boolean;
  role: {
    id: number;
    name: string;
  };
  kepengurusan: {
    tingkat_kepengurusan_id: number;
    name: string;
  };
  userId: number;
}
