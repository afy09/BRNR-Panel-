import axiosInstance from "@/libs/axiosInstance";
import { NextResponse } from "next/server";
import { NextRequest } from "next/server";

export async function PUT(req: NextRequest) {
  try {
    const id = req.nextUrl.searchParams.get("id");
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
    const description = formData.get("description") as string;
    const poster = formData.get("poster") as File | null;
    const selected_users = formData.get("organizers") as string;

    const selectedUsersArray = selected_users
      ? JSON.parse(selected_users).map((user: { user_id: number; role: string }) => ({
          user_id: user?.user_id,
          role: user?.role || "MEMBER",
        }))
      : [];

    const dataToSend = new FormData();
    dataToSend.append("title", title);
    dataToSend.append("event_date", event_date);
    dataToSend.append("max_participants", max_participants);
    dataToSend.append("start_time", start_time);
    dataToSend.append("end_time", end_time);
    dataToSend.append("location_type", selectedOption);
    dataToSend.append("location_url", location_url);
    dataToSend.append("location_detail[address]", location_detail);
    dataToSend.append("description", description);
    dataToSend.append("organizers", JSON.stringify(selectedUsersArray));
    if (selectedUser) {
      dataToSend.append("penyelenggara", selectedUser);
    }
    if (poster) {
      dataToSend.append("poster", poster);
    }

    if (!id) {
      return NextResponse.json({ message: "Event ID is required" }, { status: 400 });
    }
    const response = await axiosInstance.put(`/brnr/v-1/administrator/update-events/${id}`, formData, {
      headers: {
        "Content-Type": "application/json",
      },
    });

    return NextResponse.json(
      {
        message: "Event updated successfully",
        result: response.data,
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("Error uploading:", error);
    const errorMessage = error.response?.data?.message || "Erorr";

    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
