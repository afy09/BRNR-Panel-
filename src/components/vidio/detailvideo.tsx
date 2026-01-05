"use client";
import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { ArrowBack, Close } from "../Pengguna/icon/icon";
import Hls from "hls.js";
import AlertUpdateSuccses from "../Succses/alert-succses-update";
import AlertSuccsesDelete from "../Succses/alert-delete-video";
import NoDataImage from "../no-data/noDataImage";
import KomenVideo from "./komenVideo";

const DetailVideo = ({ detailVideo, dataKomen, currentPage, totalPages }: { detailVideo: any; dataKomen: any; currentPage: number; totalPages: number }) => {
  const params = useParams();
  const { id } = params;
  const router = useRouter();
  const mediaSrc = detailVideo?.video_url.split("?i=")[0];
  const videoRef = useRef<HTMLVideoElement>(null);
  const [nameDropdownOpen, setNameDropdownOpen] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState<string>("");
  const statusEvent = ["ACTIVE", "SUSPENDED"];
  const [showPopupStatus, setShowPopupStatus] = useState(false);
  const [isLoadingStatus, setIsLoadingStatus] = useState(false);

  const [isPopupOpenDelete, setIsPopupOpenDelete] = useState(false);
  const handleOpenPopupDelete = () => setIsPopupOpenDelete(true);
  const handleClosePopupDelete = () => setIsPopupOpenDelete(false);
  const [showPopupDelete, setShowPopupDelete] = useState(false);
  const [isLoadingDelete, setIsLoadingDelete] = useState(false);

  useEffect(() => {
    if (mediaSrc?.endsWith(".m3u8") && videoRef.current) {
      if (Hls.isSupported()) {
        const hls = new Hls();
        hls.loadSource(mediaSrc);
        hls.attachMedia(videoRef.current);
      } else {
        videoRef.current.src = mediaSrc;
      }
    }
  }, [mediaSrc]);

  const handleStatus = async () => {
    setIsLoadingStatus(true);
    try {
      const response = await fetch(`/api/datavideo/update?id=${id}`, {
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

  const handleDelete = async () => {
    setIsLoadingDelete(true);
    try {
      const response = await fetch(`/api/datavideo/delete?id=${id}`, {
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

  const handlePageChange = (newPage: number) => {
    const urlParams = new URLSearchParams(window.location.search);
    urlParams.set("page", newPage.toString());
    router.push(`?${urlParams.toString()}`);
  };

  return (
    <>
      <div className="border rounded-xl px-6 py-7">
        <Link href={"/dashboard/video/manage-video"}>
          <div className="flex items-center gap-2 mb-6 text-black-2 font-medium text-xl">
            <ArrowBack />
            Detail Video
          </div>
        </Link>
        <div className="flex flex-col gap-3 mt-4">
          <div className="flex gap-4 text-black-2">
            <div className="w-40 font-semibold">Pengguna</div>
            <div>{detailVideo?.user?.name}</div>
          </div>

          <div className="flex gap-4 text-black-2">
            <div className="w-40 font-semibold">Judul Video</div>
            <div>{detailVideo?.title}</div>
          </div>

          <div className="flex gap-4 text-black-2">
            <div className="w-40 font-semibold">Tanggal Unggah</div>
            <div>{detailVideo?.createdAt && new Date(detailVideo?.createdAt).toLocaleDateString("id-ID")}</div>
          </div>

          <div className="flex gap-4 text-black-2">
            <div className="w-40 font-semibold">Like Video</div>
            <div>{detailVideo?._count?.likes}</div>
          </div>

          <div>
            <div className="w-40 font-semibold text-black-2 mb-4">Video</div>
            <video ref={videoRef} className="max-w-full max-h-full cursor-pointer" controls autoPlay />
          </div>

          <div className="flex gap-4 text-black-2 mt-8">
            <div className="w-40 font-semibold text-black-2 mb-4">Deskripsi</div>
            <div>{detailVideo?.description}</div>
          </div>

          <div className="border rounded-2xl px-7 py-4 flex flex-col gap-4 text-black-2 relative mt-3">
            <div className="text-black-2 font-medium">Status</div>

            <div className={`mb-4 bg-bgInput p-3 rounded-2xl placeholder:text-[#D9D9D9] outline-none cursor-pointer flex justify-between items-center`} onClick={() => setNameDropdownOpen(!nameDropdownOpen)}>
              <span className="w-[220px] truncate">{selectedStatus || detailVideo?.status}</span>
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
        </div>

        <div className="flex justify-end ">
          <div className="mt-10 bg-[#FF3B30] text-white py-3 px-10 text-center rounded-lg cursor-pointer" onClick={handleOpenPopupDelete}>
            <button>Hapus</button>
          </div>
        </div>
      </div>

      {isPopupOpenDelete && (
        <div className="fixed inset-0 flex items-center justify-center bg-black-2 bg-opacity-70 z-999999">
          <div className="bg-white p-8 rounded-2xl shadow-lg  ms-90 me-22">
            <div className="flex justify-end -mt-3 cursor-pointer" onClick={handleClosePopupDelete}>
              <Close />
            </div>
            <h1 className="text-black-2 font-medium text-xl text-center mt-3">
              Apakah anda yakin <br /> ingin menghapus video ini ?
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

      {showPopupStatus && <AlertUpdateSuccses />}
      {showPopupDelete && <AlertSuccsesDelete />}

      {/* KOMENTAR VIDEO */}

      <KomenVideo dataKomen={dataKomen} currentPage={currentPage} totalPages={totalPages} />
    </>
  );
};

export default DetailVideo;
