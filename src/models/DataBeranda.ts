// ===============================//
// ===== SUMMARY BERANDA =========//
// ===============================//

export interface SummaryBeranda {
  user_registration: {
    total_user: number;
    today_count: number;
    yesterday_count: number;
    percentage: string;
    status: string;
  };
  forum_creation: {
    total_forum: number;
    today_count: number;
    yesterday_count: number;
    percentage: string;
    status: string;
  };
  video_creation: {
    total_video: number;
    today_count: number;
    yesterday_count: number;
    percentage: string;
    status: string;
  };
  event_creation: {
    total_event: number;
    today_count: number;
    yesterday_count: number;
    percentage: string;
    status: string;
  };
}
