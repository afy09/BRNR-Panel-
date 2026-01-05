export interface DataTotalPengguna {
  Total_user_terverifikasi: number;
  Total_user_belum_terverifikasi: number;
  Total_user_ditangguhkan: number;
  Total_user_diblokir: number;
  total_registered_users_today: number;
  total_users: number;

  percentages: {
    user_terverifikasi: {
      percentage: string;
      status: string;
    };

    user_belum_Diverifikasi: {
      percentage: string;
      status: string;
    };

    new_user_registered: {
      percentage: string;
      status: string;
    };
  };
}
