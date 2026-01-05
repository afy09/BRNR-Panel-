import axiosInstance from "@/libs/axiosInstance";
import { NextResponse } from "next/server";
import { NextRequest } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const title = formData.get("title") as string;
    const selectedUser = formData.get("penyelenggara") as string;
    const event_date = formData.get("event_date") as string;
    const max_participants = formData.get("max_participants") as string;
    const start_time = formData.get("start_time") as string;
    const end_time = formData.get("end_time") as string;
    const selectedOption = formData.get("location_type") as string;
    const location_url = formData.get("location_url") as string;
    const location_detail = formData.get("location_detail[address]") as string;
    const description = formData.get("description");
    const poster = formData.get("poster") as File | null;
    const selected_users = formData.get("organizers") as string;

    const selectedUsersArray = selected_users
      ? JSON.parse(selected_users).map((user: { user_id: number; role: string }) => ({
          user_id: user.user_id,
          role: user.role || "MEMBER",
        }))
      : [];

    const dataToSend = new FormData();
    dataToSend.append("title", title);
    dataToSend.append("penyelenggara", selectedUser);
    dataToSend.append("event_date", event_date);
    dataToSend.append("max_participants", max_participants);
    dataToSend.append("start_time", start_time);
    dataToSend.append("end_time", end_time);
    dataToSend.append("location_type", selectedOption);
    dataToSend.append("location_url", location_url);
    dataToSend.append("location_detail[address]", location_detail);
    if (description) {
      dataToSend.append("description", description);
    }
    dataToSend.append("organizers", JSON.stringify(selectedUsersArray));

    if (poster) {
      dataToSend.append("poster", poster);
    }
    const response = await axiosInstance.post("/brnr/v-1/administrator/create-events", dataToSend, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    return NextResponse.json(
      {
        message: "Uploaded successfully",
        result: response.data,
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("Error uploading:", error);

    // Tangkap pesan error dari backend
    const errorMessage = error.response?.data?.message || "Error uploading";

    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
