"use client";
import React, { useState, useEffect } from "react";
import { ArrowBack } from "@/components/Pengguna/icon/icon";
import Link from "next/link";
import { Close } from "@/components/Pengguna/icon/icon";
import { useParams } from "next/navigation";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import AlertSuccsesDelete from "@/components/Succses/alert-delete";
import AlertUpdateSuccses from "@/components/Succses/alert-succses-update";
import EditEventPopup from "./editEvent";
import { LoadingSpiner } from "@/components/Kepengurusan/icons";
import { useRouter } from "next/navigation";
import { useAdmin } from "@/app/context/dataadmin/store";
import TableAbsenEvents from "./tableAbsen";

const DetailEvents = ({ detailEvents, dataPenyelenggara, dataOutsideAnggota, dataAbsenEvent, page, total }: { detailEvents: any; dataPenyelenggara: any; dataOutsideAnggota: any; dataAbsenEvent: any; page: any; total: any }) => {
  const { dataAdmin } = useAdmin();
  const router = useRouter();
  const [content, setContent] = useState<string>("");
  const [nameDropdownOpen, setNameDropdownOpen] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState<string>("");
  const statusEvent = ["UPCOMING", "ONGOING", "DRAFT", "COMPLETED", "CANCELLED"];
  const [isPopupOpenProfil, setIsPopupOpenProfil] = useState(false);
  const handleOpenPopup = () => setIsPopupOpenProfil(true);
  const handleClosePopup = () => setIsPopupOpenProfil(false);
  const [isPopupOpenGanti, setIsPopupOpenGanti] = useState(false);
  const handleOpenPopupGanti = () => setIsPopupOpenGanti(true);
  const handleClosePopupGanti = () => setIsPopupOpenGanti(false);
  const params = useParams();
  const { id } = params;
  const [isPopupOpenDelete, setIsPopupOpenDelete] = useState(false);
  const handleOpenPopupDelete = () => setIsPopupOpenDelete(true);
  const handleClosePopupDelete = () => setIsPopupOpenDelete(false);

  const [showPopupDelete, setShowPopupDelete] = useState(false);
  const [isLoadingDelete, setIsLoadingDelete] = useState(false);
  const [showPopupStatus, setShowPopupStatus] = useState(false);
  const [isLoadingStatus, setIsLoadingStatus] = useState(false);
  const [isValidating, setIsValidating] = useState(true);

  const formattedStartTime = detailEvents?.start_time.split("T")[1]?.split(".")[0].slice(0, 5);
  const formattedEndTime = detailEvents?.end_time.split("T")[1]?.split(".")[0].slice(0, 5);

  useEffect(() => {
    if (!detailEvents) return;
    if (detailEvents) {
      if (detailEvents?.status === "SUSPENDED") {
        router.replace("/dashboard/event-buat");
      } else {
        setIsValidating(false);
      }
    }
  }, [detailEvents, router]);

  const handleDelete = async () => {
    setIsLoadingDelete(true);
    try {
      const response = await fetch(`/api/dataevent/delete?id=${id}`, {
        method: "DELETE",
      });

      if (response.ok) {
        setIsPopupOpenDelete(false);
        setShowPopupDelete(true);
      } else {
        console.error("Error:", await response.json());
      }
    } catch (error) {
      console.error("Error delete event:", error);
    } finally {
      setIsLoadingDelete(false);
    }
  };

  const handleStatus = async () => {
    setIsLoadingStatus(true);
    try {
      const response = await fetch(`/api/dataevent/updateStatus?id=${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          status: selectedStatus.toUpperCase(),
        }),
      });

      if (response.ok) {
        setShowPopupStatus(true);
      } else {
        alert("Failed to send activation link. Please try again.");
      }
    } catch (error) {
      console.error("Error sending activation link:", error);
      alert("An error occurred. Please try again.");
    } finally {
      setIsLoadingStatus(false);
    }
  };

  useEffect(() => {
    if (detailEvents?.description) {
      try {
        const jsonContent = JSON.parse(detailEvents.description);
        setContent(jsonContent);
      } catch (error) {
        console.error("Error parsing content:", error);
        setContent("Konten tidak valid.");
      }
    }
  }, [detailEvents]);

  const handleChange = (value: string) => {
    setContent(value);
  };

  if (isValidating) {
    return (
      <div className="flex justify-center items-center h-screen">
        <LoadingSpiner />
      </div>
    );
  }

  return (
    <>
      <div className="border rounded-2xl px-7 py-7 ">
        <Link href={`/dashboard/event-buat`}>
          <div className="text-[24px] text-black-2 font-semibold flex gap-3 items-center mb-10">
            <ArrowBack />
            Detail Event
          </div>
        </Link>

        <div className="border rounded-2xl px-7 py-4 flex flex-col gap-4 text-black-2">
          <div className="flex gap-7">
            <div className="w-50 font-semibold">Judul Event</div>
            <div className="text-[#4A4D4F] capitalize">{detailEvents?.title}</div>
          </div>

          <div className="flex gap-7">
            <div className="w-50 font-semibold">Penyelenggara</div>
            <div className="text-[#4A4D4F] capitalize">{detailEvents?.penyelenggara?.name}</div>
          </div>

          <div className="flex gap-7">
            <div className="w-50 font-semibold">Tanggal Event</div>
            <div className="text-[#4A4D4F]">{detailEvents?.event_date ? new Date(detailEvents.event_date).toISOString().split("T")[0] : ""}</div>
          </div>

          <div className="flex gap-7">
            <div className="w-50 font-semibold">Jumlah Peserta</div>
            <div className="text-[#4A4D4F]">{detailEvents?.max_participants}</div>
          </div>

          <div className="flex gap-7">
            <div className="w-50 font-semibold">Waktu Event</div>
            <div className="text-[#4A4D4F]">
              {formattedStartTime} - {formattedEndTime}
            </div>
          </div>

          <div className="flex gap-7">
            <div className="w-50 font-semibold">Panitia</div>
            <div className="text-[#4A4D4F] flex gap-2">
              {detailEvents?.organizers?.map((organizer: any, index: any) => (
                <div key={index} className=" flex gap-2">
                  <div>{organizer?.user?.name}, </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex gap-7">
            <div className="w-50 font-semibold">Lokasi</div>
            <div className="text-[#4A4D4F]">
              <span className="font-medium">{detailEvents?.location_type} </span>(
              {detailEvents?.location_type === "OFFLINE"
                ? detailEvents?.location_detail?.address // Jika "OFFLINE", tampilkan address
                : detailEvents?.location_url}
              )
            </div>
          </div>

          <div className="flex gap-7">
            <div className="w-50 font-semibold">Deskripsi</div>
            <div className="">
              <ReactQuill value={content} onChange={handleChange} theme="" readOnly={true} />
            </div>
          </div>
        </div>

        {/* STATUS */}
        {detailEvents?.name?.role !== "Admin Kepengurusan" && (
          <div className="border rounded-2xl px-7 py-4 flex flex-col gap-4 text-black-2 relative mt-3">
            <div className="text-black-2 font-medium">Status</div>

            <div className={`mb-4 bg-bgInput p-3 rounded-2xl placeholder:text-[#D9D9D9] outline-none cursor-pointer flex justify-between items-center`} onClick={() => setNameDropdownOpen(!nameDropdownOpen)}>
              <span className="w-[220px] truncate">{selectedStatus || detailEvents?.status}</span>
            </div>

            {nameDropdownOpen && (
              <ul className="absolute top-full left-0 mt-2 w-full bg-white border border-gray-300 rounded shadow-md max-h-60 overflow-y-auto z-10">
                {statusEvent.map((status, index) => (
                  <li
                    key={index}
                    onClick={() => {
                      setSelectedStatus(status); // Set selected status
                      setNameDropdownOpen(false);
                    }}
                    className={`p-4 cursor-pointer ${index % 2 === 0 ? "bg-gray-200" : "bg-white"} hover:bg-gray-300`}>
                    {status}
                  </li>
                ))}
              </ul>
            )}

            {selectedStatus !== "" && (
              <div className="flex justify-end mt-4">
                <button className=" px-6 py-2 bg-primary2 text-white rounded-lg" onClick={handleStatus}>
                  {isLoadingStatus ? `Memperbarui` : `Simpan`}
                </button>
              </div>
            )}
          </div>
        )}

        {detailEvents?.created_by_admin === dataAdmin?.id && dataAdmin?.id && (
          <div className="flex justify-end gap-4 mt-5">
            <div className="border border-primary2 px-6 py-3 text-primary2 rounded-lg">
              <button onClick={handleOpenPopupGanti}>Edit Event</button>
            </div>

            <div className="bg-[#FF3B30] text-white py-3 px-10 text-center rounded-lg cursor-pointer" onClick={handleOpenPopupDelete}>
              <button>Hapus</button>
            </div>
          </div>
        )}
      </div>

      {isPopupOpenDelete && (
        <div className="fixed inset-0 flex items-center justify-center bg-black-2 bg-opacity-70 z-999999">
          <div className="bg-white p-8 rounded-2xl shadow-lg  ms-90 me-22">
            <div className="flex justify-end -mt-3 cursor-pointer" onClick={handleClosePopupDelete}>
              <Close />
            </div>
            <h1 className="text-black-2 font-medium text-xl text-center mt-3">
              Apakah anda yakin <br /> ingin menghapus event ini ?
            </h1>

            <div className="mt-6 flex justify-center gap-2">
              <button className="px-12 py-2 bg-red-600 text-white rounded-lg" onClick={handleDelete}>
                {isLoadingDelete ? `Menghapus` : `Ya, Hapus`}
              </button>
              <button className="px-12 py-2 border border-primary2 text-primary2 rounded-lg" onClick={handleClosePopupDelete}>
                Tidak
              </button>
            </div>
          </div>
        </div>
      )}

      {showPopupDelete && <AlertSuccsesDelete />}
      {showPopupStatus && <AlertUpdateSuccses />}

      {isPopupOpenGanti && <EditEventPopup detailEvents={detailEvents} onClose={handleClosePopupGanti} id={id} dataOutsideAnggota={dataOutsideAnggota} dataPenyelenggara={dataPenyelenggara} />}

      <TableAbsenEvents dataAbsenEvent={dataAbsenEvent} page={page} total={total} />
    </>
  );
};

export default DetailEvents;
