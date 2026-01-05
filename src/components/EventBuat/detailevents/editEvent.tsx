"use client";
import React, { useState, useEffect } from "react";
import { ArrowBack } from "@/components/Pengguna/icon/icon";
import { DataOutsideAnggota } from "@/models/DataEvent";
import { useRouter } from "next/navigation";
import AlertUpdateSuccses from "@/components/Succses/alert-succses-update";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";

interface EditEventPopupProps {
  detailEvents: any;
  dataOutsideAnggota: any;
  dataPenyelenggara: any;
  onClose: () => void;
  id: any;
}

const EditEventPopup: React.FC<EditEventPopupProps> = ({ detailEvents, dataPenyelenggara, dataOutsideAnggota, onClose, id }) => {
  const [formData, setFormData] = useState({
    title: detailEvents?.title || "",
    penyelenggara: detailEvents?.penyelenggara?.name || "",
    event_date: detailEvents?.event_date || "",
    max_participants: detailEvents?.max_participants || "",
    start_time: detailEvents?.start_time || "",
    end_time: detailEvents?.end_time || "",
    location_type: detailEvents?.location_type || "",
    organizers: detailEvents?.organizers || [],
    location_url: detailEvents?.location_url || "",
    location_detail: detailEvents?.location_detail?.address || "",
    description: detailEvents?.description || "",
  });
  const [selectedUsers, setSelectedUsers] = useState<DataOutsideAnggota[]>([]);
  const [selectedUser, setSelectedUser] = useState<any>(null);
  const [poster, setPoster] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showPopupStatus, setShowPopupStatus] = useState(false);
  const [content, setContent] = useState<string>("");
  // DROPDOWN
  const [nameDropdownOpen, setNameDropdownOpen] = useState(false);
  const [penyelenggaraDropdownOpen, setPenyelenggaraDropdownOpen] = useState(false);
  const [dropdownOpenLocation, setDropdownOpenLocation] = useState(false);
  // SEARCH
  const router = useRouter();
  const [searchPanitia, setsearchPanitia] = useState("");
  const [searchPenyelenggara, setsearchPenyelenggara] = useState("");
  const formattedEventDate = new Date(formData.event_date).toISOString().split("T")[0];
  const formattedStartTime = formData?.start_time.split("T")[1]?.split(".")[0].slice(0, 5);
  const formattedEndTime = formData?.end_time.split("T")[1]?.split(".")[0].slice(0, 5);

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

  const handleSelectUser = (user: any) => {
    setFormData((prev) => ({
      ...prev,
      organizers: [...prev.organizers, { id: user.id, user: user }],
    }));
    setNameDropdownOpen(false);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setPoster(e.target.files[0]);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const dataToSend = new FormData();
      dataToSend.append("title", formData.title);
      dataToSend.append("event_date", formattedEventDate);
      dataToSend.append("max_participants", formData.max_participants);
      dataToSend.append("start_time", formattedStartTime);
      dataToSend.append("end_time", formattedEndTime);
      dataToSend.append("location_type", formData.location_type);
      dataToSend.append("location_url", formData.location_url);
      dataToSend.append("location_detail[address]", formData.location_detail);
      dataToSend.append("description", formData.description);
      if (formData.description && typeof formData.description !== "string" && "ops" in formData.description) {
        const jsonDeltaDescription = JSON.stringify(formData.description.ops);
        dataToSend.append("description", jsonDeltaDescription);
      }
      const organizers = formData.organizers.map((organizer: any) => ({
        user_id: organizer.user?.id,
        role: "ADMIN",
      }));
      dataToSend.append("organizers", JSON.stringify(organizers));

      if (selectedUser) {
        dataToSend.append("penyelenggara", selectedUser.id);
      }
      if (poster) {
        dataToSend.append("poster", poster);
      }

      const response = await fetch(`/api/dataevent/put?id=${id}`, {
        method: "PUT",
        body: dataToSend,
      });

      if (response.ok) {
        console.log("Event updated successfully!");
        setShowPopupStatus(true);
      } else {
        console.error("Failed to update event");
      }
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (formData?.description) {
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

  return (
    <>
      <div className="fixed inset-0 flex items-center justify-center bg-black-2 bg-opacity-70 z-999999">
        <div className="bg-white p-6 rounded-2xl shadow-lg w-full ms-90 me-22">
          <div className="flex justify-between items-center">
            <div onClick={onClose} className="text-[24px] text-black-2 font-semibold flex gap-3 items-center mb-10 cursor-pointer">
              <ArrowBack />
              Edit Event
            </div>
          </div>
          <form className="flex flex-col gap-4 text-black-2" onSubmit={handleSubmit}>
            <div className="overflow-y-auto h-75">
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="font-medium">Judul Event</label>
                  <input type="text" name="title" value={formData.title} onChange={handleInputChange} className="w-full py-2.5 px-3 border rounded-xl mt-1 outline-none" />
                </div>

                <div className="relative flex flex-col w-full capitalize">
                  <label className="text-black-2 font-medium">Penyelenggara</label>
                  <div className="w-full py-2.5 px-3 border rounded-xl mt-1 outline-none cursor-pointer flex justify-between items-center" onClick={() => setPenyelenggaraDropdownOpen(!penyelenggaraDropdownOpen)}>
                    <span>{selectedUser?.name || formData.penyelenggara}</span>
                  </div>

                  {penyelenggaraDropdownOpen && (
                    <div className="absolute top-full left-0 mt-2 w-full bg-white border border-gray-300 rounded shadow-md z-10">
                      <input type="search" className="w-full p-2 border-b outline-none" placeholder="Cari Nama " value={searchPenyelenggara} onChange={handleSearchPenyelenggara} />
                      <ul className="max-h-60 overflow-y-auto">
                        {dataPenyelenggara?.map((user: any, index: any) => (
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
                <div>
                  <label className="font-medium">Tanggal Event</label>
                  <input type="date" name="event_date" value={formattedEventDate} onChange={handleInputChange} className="w-full py-2.5 px-3 border rounded-xl mt-1 outline-none" />
                </div>
                <div>
                  <label className="font-medium">Jumlah Peserta</label>
                  <input type="text" name="max_participants" value={formData.max_participants} onChange={handleInputChange} className="w-full py-2.5 px-3 border rounded-xl mt-1 outline-none" />
                </div>
                <div>
                  <label className="font-medium">Waktu Mulai</label>
                  <input type="time" name="start_time" value={formattedStartTime} onChange={handleInputChange} className="w-full py-2.5 px-3 border rounded-xl mt-1 outline-none" />
                </div>
                <div>
                  <label className="font-medium">Waktu Berakhir</label>
                  <input type="time" name="end_time" value={formattedEndTime} onChange={handleInputChange} className="w-full py-2.5 px-3 border rounded-xl mt-1 outline-none" />
                </div>
                <div>
                  <label className="font-medium">Tipe Lokasi</label>
                  <div className="relative">
                    <button type="button" className="w-full py-2.5 px-3 border rounded-xl mt-1 outline-none text-left bg-white" onClick={() => setDropdownOpenLocation(!dropdownOpenLocation)}>
                      {formData.location_type || "Pilih Tipe Lokasi"}
                    </button>
                    {dropdownOpenLocation && (
                      <div className="absolute z-10 bg-white border rounded-xl mt-1 w-full">
                        <div
                          className="px-3 py-2 cursor-pointer hover:bg-gray-200"
                          onClick={() => {
                            setFormData((prev) => ({ ...prev, location_type: "OFFLINE" }));
                            setDropdownOpenLocation(false);
                          }}>
                          OFFLINE
                        </div>
                        <div
                          className="px-3 py-2 cursor-pointer hover:bg-gray-200"
                          onClick={() => {
                            setFormData((prev) => ({ ...prev, location_type: "ONLINE" }));
                            setDropdownOpenLocation(false);
                          }}>
                          ONLINE
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {formData.location_type === "OFFLINE" && (
                  <div>
                    <label className="font-medium">Alamat Lokasi</label>
                    <input type="text" name="location_detail" value={formData.location_detail} onChange={handleInputChange} className="w-full py-2.5 px-3 border rounded-xl mt-1 outline-none" />
                  </div>
                )}

                {formData.location_type === "ONLINE" && (
                  <div>
                    <label className="font-medium">URL Lokasi</label>
                    <input type="text" name="location_url" value={formData.location_url} onChange={handleInputChange} className="w-full py-2.5 px-3 border rounded-xl mt-1 outline-none" />
                  </div>
                )}
              </div>

              <div className="mb-4">
                <label className="font-medium">Poster</label>
                <input type="file" name="poster" onChange={handleFileChange} className="w-full py-2.5 px-3 border rounded-xl mt-1 outline-none" />
              </div>

              <div className="relative flex flex-col w-full capitalize mb-7">
                <label className="text-black-2 font-medium mb-2">Pilih Panitia</label>
                <div className="bg-bgInput px-3 pt-2 pb-17 rounded-2xl cursor-pointer flex gap-2 items-center" onClick={() => setNameDropdownOpen(!nameDropdownOpen)}>
                  {formData.organizers.map((organizer: any, index: any) => (
                    <div key={index} className="flex items-center bg-gray-200 rounded-full px-3 py-1 text-sm text-primary2">
                      {organizer?.user.name}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setFormData((prev) => ({
                            ...prev,
                            organizers: prev.organizers.filter((selected: any) => selected.user.id !== organizer?.user.id),
                          }));
                        }}
                        className="ml-2 text-primary2 text-sm">
                        ✖
                      </button>
                    </div>
                  ))}
                </div>

                {nameDropdownOpen && (
                  <div className="absolute top-full left-0 mt-2 w-full bg-white border border-gray-300 rounded shadow-md z-10">
                    <input type="search" className="w-full p-2 border-b outline-none" placeholder="Cari Nama / Cari Nomor Anggota" value={searchPanitia} onChange={handleSearch} />
                    <ul className="max-h-60 overflow-y-auto">
                      {dataOutsideAnggota.map((user: any, index: any) => (
                        <li
                          key={user.id}
                          onClick={() => handleSelectUser(user)} // Menambahkan user ke organizers
                          className={`p-4 cursor-pointer ${index % 2 === 0 ? "bg-gray-200" : "bg-white"} hover:bg-gray-300`}>
                          {user.name} / {user.membershipNumber}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
              <div>
                <label className="font-medium">Deskripsi</label>
                <ReactQuill theme="snow" value={content} onChange={handleChange} className="w-full rounded-xl mt-1 outline-none" />
              </div>
            </div>
            <div className="flex justify-end gap-4 mt-2">
              <button type="submit" className="bg-primary2 text-white px-12 py-2 rounded-lg">
                {isLoading ? "Loading..." : "Simpan"}
              </button>
            </div>
          </form>
        </div>
      </div>

      {showPopupStatus && <AlertUpdateSuccses />}
    </>
  );
};

export default EditEventPopup;
