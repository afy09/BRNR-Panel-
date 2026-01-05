"use client";
import React, { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Cloudfile, LoadingSpinner } from "../icons/icon";
import { ArrowBack } from "@/components/Pengguna/icon/icon";
import { ArrowDown01Icon } from "hugeicons-react";
import { DataOutsideAnggota, DataItemPenyelenggara } from "@/models/DataEvent";
import Link from "next/link";
import { useAdmin } from "@/app/context/dataadmin/store";
import { LoadingSpiner } from "@/components/Kepengurusan/icons";
import AlertSuccses from "@/components/Succses/alert-succses";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import { DeltaStatic } from "quill";

interface PageEventProps {
  dataOutsideAnggota: DataOutsideAnggota[];
  dataPenyelenggara: DataItemPenyelenggara[];
}

const TambahEvent: React.FC<PageEventProps> = ({ dataOutsideAnggota, dataPenyelenggara }) => {
  const [title, setTitle] = useState<string>("");

  const [eventDate, setEventDate] = useState<string>("");
  const [maxParticipants, setMaxParticipants] = useState<string>("");
  const [startTime, setStartTime] = useState<string>("");
  const [endTime, setEndTime] = useState<string>("");
  const [location_url, setlocation_url] = useState<string>("");
  const [location_detail, setlocation_detail] = useState<string>("");
  const [description, setDescription] = useState<DeltaStatic | string | null>(null);

  const [poster, setposter] = useState<File | null>(null);
  const [selectedOption, setSelectedOption] = useState<string>("");
  const [selectedUsers, setSelectedUsers] = useState<DataOutsideAnggota[]>([]);
  const [selectedUser, setSelectedUser] = useState<any>(null);

  // SEARCH
  const router = useRouter();
  const [searchPanitia, setsearchPanitia] = useState("");
  const [searchPenyelenggara, setsearchPenyelenggara] = useState("");

  // DROPDOWN
  const [nameDropdownOpen, setNameDropdownOpen] = useState(false);
  const [penyelenggaraDropdownOpen, setPenyelenggaraDropdownOpen] = useState(false);

  const [isLoading, setIsLoading] = useState(false);
  const [showPopup, setShowPopup] = useState(false);

  // ANIMATION UPLOAD
  const [uploadProgressPoster, setUploadProgressPoster] = useState<number>(0);
  const [isUploadingPoster, setIsUploadingPoster] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { dataAdmin } = useAdmin();
  const [isValidating, setIsValidating] = useState(true);

  useEffect(() => {
    if (!dataAdmin) return;
    if (dataAdmin) {
      if (dataAdmin.role?.name !== "Admin Kepengurusan") {
        router.replace("/dashboard");
      } else {
        setIsValidating(false);
      }
    }
  }, [dataAdmin, router]);
  if (isValidating) {
    return (
      <div className="flex justify-center items-center h-screen">
        <LoadingSpiner />
      </div>
    );
  }

  const handleFileChangePoster = (e: React.ChangeEvent<HTMLInputElement>, setFile: React.Dispatch<React.SetStateAction<File | null>>) => {
    if (e.target.files) {
      const file = e.target.files[0];
      setFile(file);
      uploadFilePoster(file);
    }
  };

  const uploadFilePoster = (file: File) => {
    setIsUploadingPoster(true);
    const fakeUpload = setInterval(() => {
      setUploadProgressPoster((prev) => {
        if (prev >= 100) {
          clearInterval(fakeUpload);
          setIsUploadingPoster(false);
          return 100;
        }
        return prev + 10;
      });
    }, 10);
  };

  // RESET FILE

  const handleFileReset = () => {
    setposter(null); // Reset state
    if (fileInputRef.current) {
      fileInputRef.current.value = ""; // Reset input file
    }
  };

  // FITUR FUNGSI SEACRH
  const debounce = (func: (...args: any[]) => void, delay: number) => {
    let timeout: NodeJS.Timeout;
    return (...args: any[]) => {
      clearTimeout(timeout);
      timeout = setTimeout(() => {
        func(...args);
      }, delay);
    };
  };

  // Fungsi untuk memperbarui query params
  const updateSearchParams = (query: string) => {
    const urlParams = new URLSearchParams(window.location.search);
    if (query) {
      urlParams.set("searchPanitia", query);
    } else {
      urlParams.delete("searchPanitia");
    }
    router.push(`?${urlParams.toString()}`);
  };

  const updateSearchParamsPenyelenggara = (query: string) => {
    const urlParams = new URLSearchParams(window.location.search);
    if (query) {
      urlParams.set("searchPenyelenggara", query);
    } else {
      urlParams.delete("searchPenyelenggara");
    }
    router.push(`?${urlParams.toString()}`);
  };

  // Debounce updateSearchParams agar tidak langsung dipanggil
  const handleDebouncedSearch = debounce(updateSearchParams, 100);
  const handleDebouncedSearchPenyelenggara = debounce(updateSearchParamsPenyelenggara, 100);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setsearchPanitia(e.target.value);
    handleDebouncedSearch(e.target.value);
  };

  const handleSearchPenyelenggara = (e: React.ChangeEvent<HTMLInputElement>) => {
    setsearchPenyelenggara(e.target.value);
    handleDebouncedSearchPenyelenggara(e.target.value);
  };

  const handleChange = (value: string) => {
    setSelectedOption(value);
  };

  const handleSelectUser = (user: DataOutsideAnggota) => {
    if (!selectedUsers.some((selected) => selected.id === user.id)) {
      setSelectedUsers([...selectedUsers, user]);
    }
    setNameDropdownOpen(false);
  };

  const isFormValid = title && selectedUser?.id && eventDate && maxParticipants && startTime && endTime && selectedOption && description && selectedUsers && poster;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const formData = new FormData();
      formData.append("title", title);
      formData.append("penyelenggara", selectedUser.id);
      formData.append("event_date", eventDate);
      formData.append("max_participants", maxParticipants);
      formData.append("start_time", startTime);
      formData.append("end_time", endTime);
      formData.append("location_type", selectedOption);
      formData.append("location_url", location_url);
      formData.append("location_detail[address]", location_detail);
      if (description && typeof description !== "string" && "ops" in description) {
        const jsonDeltaDescription = JSON.stringify(description.ops);
        formData.append("description", jsonDeltaDescription);
      }

      // Format organizers sebagai array objek JSON
      const organizers = selectedUsers.map((user) => ({
        user_id: user.id,
        role: "ADMIN",
      }));

      formData.append("organizers", JSON.stringify(organizers));

      if (poster) {
        formData.append("poster", poster);
      }

      const response = await fetch(`/api/dataevent/create`, {
        method: "POST",
        body: formData, // Kirim formData
      });

      if (response.ok) {
        setShowPopup(true);
      }
    } catch (error) {
      console.error("Error uploading data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <div className="border rounded-2xl px-7 py-7">
        <div className="text-[24px] text-black-2 font-semibold flex gap-3 items-center">
          <Link href="/dashboard/event-buat">
            <ArrowBack />
          </Link>
          Buat Event
        </div>

        <form onSubmit={handleSubmit} className="text-sm mt-5">
          {/* Judul dan Penyelenggara */}
          <div className="flex gap-5 mb-7">
            <div className="flex flex-col w-full">
              <label className="text-black-2 font-medium mb-2">Judul Event</label>
              <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} className="bg-bgInput p-3 rounded-2xl placeholder:text-[#D9D9D9] outline-none" placeholder="Masukkan judul event" />
            </div>
            <div className="relative flex flex-col w-full capitalize">
              <label className="text-black-2 font-medium mb-2">Penyelenggara</label>
              <div className="bg-bgInput p-3 rounded-2xl placeholder:text-[#D9D9D9] outline-none cursor-pointer flex justify-between items-center" onClick={() => setPenyelenggaraDropdownOpen(!penyelenggaraDropdownOpen)}>
                <span>{selectedUser?.name || "Pilih Nama"}</span>
              </div>

              {penyelenggaraDropdownOpen && (
                <div className="absolute top-full left-0 mt-2 w-full bg-white border border-gray-300 rounded shadow-md z-10">
                  <input type="search" className="w-full p-2 border-b outline-none" placeholder="Cari Nama " value={searchPenyelenggara} onChange={handleSearchPenyelenggara} />
                  <ul className="max-h-60 overflow-y-auto">
                    {dataPenyelenggara?.map((user, index) => (
                      <li
                        key={user.id}
                        onClick={() => {
                          setSelectedUser(user);
                          setPenyelenggaraDropdownOpen(false);
                        }}
                        className={`p-4 cursor-pointer ${index % 2 === 0 ? "bg-gray-200" : "bg-white"} hover:bg-gray-300`}>
                        {user.name} / {user.membershipNumber}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>

          {/* Tanggal dan jumlah peserta */}
          <div className="flex gap-5 mb-7">
            <div className="flex flex-col w-full">
              <label className="text-black-2 font-medium mb-2">Tanggal Event</label>
              <input type="date" value={eventDate} onChange={(e) => setEventDate(e.target.value)} className="bg-bgInput p-3 rounded-2xl placeholder:text-[#D9D9D9] outline-none" />
            </div>
            <div className="flex flex-col w-full">
              <label className="text-black-2 font-medium mb-2">Jumlah Peserta</label>
              <input type="text" value={maxParticipants} onChange={(e) => setMaxParticipants(e.target.value)} className="bg-bgInput p-3 rounded-2xl placeholder:text-[#D9D9D9] outline-none" placeholder="Masukkan Jumlah Peserta" />
            </div>
          </div>

          {/* Durasi */}
          <div className="flex gap-5 mb-7">
            <div className="flex flex-col w-full">
              <label className="text-black-2 font-medium mb-2">Waktu Mulai</label>
              <input type="time" value={startTime} onChange={(e) => setStartTime(e.target.value)} className="bg-bgInput p-3 rounded-2xl placeholder:text-[#D9D9D9] outline-none" />
            </div>
            <div className="flex flex-col w-full">
              <label className="text-black-2 font-medium mb-2">Waktu Berakhir</label>
              <input type="time" value={endTime} onChange={(e) => setEndTime(e.target.value)} className="bg-bgInput p-3 rounded-2xl placeholder:text-[#D9D9D9] outline-none" />
            </div>
          </div>

          {/* Panitia */}
          <div className="relative flex flex-col w-full capitalize mb-7">
            <label className="text-black-2 font-medium mb-2">Pilih Panitia</label>
            <div className="bg-bgInput px-3 pt-2 pb-17 rounded-2xl  cursor-pointer flex gap-2 items-center" onClick={() => setNameDropdownOpen(!nameDropdownOpen)}>
              {selectedUsers.map((user) => (
                <div key={user.id} className="flex items-center bg-gray-200 rounded-full px-3 py-1 text-sm text-primary2">
                  {user.name}
                  <button onClick={() => setSelectedUsers(selectedUsers.filter((selected) => selected.id !== user.id))} className="ml-2 text-primary2 text-sm">
                    ✖
                  </button>
                </div>
              ))}
            </div>

            {nameDropdownOpen && (
              <div className="absolute top-full left-0 mt-2 w-full bg-white border border-gray-300 rounded shadow-md z-10">
                <input type="search" className="w-full p-2 border-b outline-none" placeholder="Cari Nama / Cari Nomor Anggota" value={searchPanitia} onChange={handleSearch} />
                <ul className="max-h-60 overflow-y-auto">
                  <ul className="max-h-60 overflow-y-auto">
                    {dataOutsideAnggota.map((user, index) => (
                      <li key={user.id} onClick={() => handleSelectUser(user)} className={`p-4 cursor-pointer ${index % 2 === 0 ? "bg-gray-200" : "bg-white"} hover:bg-gray-300`}>
                        {user.name} / {user.membershipNumber}
                      </li>
                    ))}
                  </ul>
                </ul>
              </div>
            )}
          </div>

          {/* Deskripsi Event */}
          <div className="flex gap-5 mb-17">
            <div className="flex flex-col w-full">
              <label className="text-black-2 font-medium mb-2">Deskripsi Event</label>
              <ReactQuill
                theme="snow"
                value={description ? description : ""}
                onChange={(value, delta, source, editor) => setDescription(editor.getContents())}
                className="rounded-2xl placeholder:text-[#D9D9D9] outline-none"
                placeholder="Masukkan Deskripsi Event"
              />
            </div>
          </div>

          {/* Lokasi Event */}
          <div className="flex gap-5 mb-4">
            <div className="flex flex-col w-full">
              <div className="text-black-2 font-medium mb-2">Lokasi Event</div>
              <div className="flex space-x-4 mb-3 mt-2">
                {/* Radio button untuk "online" */}
                <label className={`flex items-center cursor-pointer ${selectedOption === "ONLINE" ? "text-primary2" : "text-black"}`}>
                  <input type="radio" value="online" checked={selectedOption === "ONLINE"} onChange={() => handleChange("ONLINE")} className="mr-2 accent-primary2" />
                  Online
                </label>

                {/* Radio button untuk "offline" */}
                <label className={`flex items-center cursor-pointer ${selectedOption === "OFFLINE" ? "text-primary2" : "text-black"}`}>
                  <input type="radio" value="OFFLINE" checked={selectedOption === "OFFLINE"} onChange={() => handleChange("OFFLINE")} className="mr-2 accent-primary2" />
                  Offline
                </label>
              </div>
            </div>
          </div>

          {selectedOption === "ONLINE" ? (
            <div className="mb-7">
              <label className="block text-black-2 font-medium mb-2">Link Event</label>
              <input
                type="url"
                value={location_url}
                onChange={(e) => setlocation_url(e.target.value)}
                className="bg-bgInput w-full p-3 rounded-2xl placeholder:text-[#D9D9D9] outline-none"
                placeholder="Masukkan URL untuk pertemuan online"
              />
            </div>
          ) : selectedOption && selectedOption === "OFFLINE" ? (
            <div className="mb-7">
              <label className="block text-black-2 font-medium mb-2">Alamat Event</label>
              <textarea rows={4} value={location_detail} onChange={(e) => setlocation_detail(e.target.value)} className="bg-bgInput w-full p-3 rounded-2xl placeholder:text-[#D9D9D9] outline-none" placeholder="Masukkan alamat event" />
            </div>
          ) : null}

          {/* Uload Poster */}
          <div className="mb-4 flex gap-10 justify-between text-start w-full">
            <div className="w-full">
              <label className="block text-black-2 mb-3 font-medium">Unggah Poster Event</label>
              <label className="flex items-center justify-center w-full mt-1 p-[10px] border-[1.5px] border-dashed border-primary2 rounded-2xl cursor-pointer">
                <div className="ml-2 text-gray-500">
                  {isUploadingPoster ? (
                    <div className="flex flex-col gap-2 items-center">
                      <LoadingSpinner />
                      <div>
                        <span>{uploadProgressPoster}% File sedang diunggah</span>
                        <button className="ml-2 text-primary2" onClick={() => setposter(null)}>
                          ✖
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col gap-2 items-center justify-center -z-10 ">
                      <Cloudfile />
                      <span className="text-black-2"> Pilih file untuk diunggah</span>
                    </div>
                  )}
                </div>
                <input ref={fileInputRef} type="file" accept="image/jpeg,image/gif,image/png,application/pdf,image/x-eps" onChange={(e) => handleFileChangePoster(e, setposter)} id="file-upload" className="hidden" />
              </label>

              {poster && !isUploadingPoster && (
                <div className="-mt-[90px] flex flex-col gap-2 w-full bg-white p-[8px] border-[1.5px] border-dashed border-primary2 rounded-2xl z-10 mb-6">
                  <div className="flex flex-col gap-2 items-center bg-white py-2 px-1">
                    <Cloudfile />
                    <p className="text-gray-700 text-sm ">{poster.name}</p>
                  </div>

                  <div className="flex justify-center">
                    <button className=" text-white  bg-primary2 py-1 px-13 rounded-xl text-[11px] " onClick={handleFileReset}>
                      Ganti
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="flex justify-end gap-3">
            <div className="border border-primary2 px-6 py-3 text-primary2 rounded-lg">
              <button>Batal</button>
            </div>

            <div className={`px-6 py-3 rounded-lg ${isFormValid ? "bg-primary2 text-white" : "bg-gray-300 text-gray-500 cursor-not-allowed"}`}>
              <button type="submit" disabled={!isFormValid}>
                {isLoading ? `Menambahkan` : `Simpan`}
              </button>
            </div>
          </div>
        </form>
      </div>
      {showPopup && <AlertSuccses />}
    </>
  );
};

export default TambahEvent;
