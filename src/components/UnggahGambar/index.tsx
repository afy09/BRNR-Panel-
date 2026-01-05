"use client";
import React, { useState, useEffect, useRef } from "react";
import { Search } from "../Pengguna/icon/icon";
import NoDataImage from "../no-data/noDataImage";
import Link from "next/link";
import { useAdmin } from "@/app/context/dataadmin/store";
import ImagePopup from "./popupimage";
import Hls from "hls.js";

const UnggahGambar = ({ dataMedia }: { dataMedia: any }) => {
  const { dataAdmin } = useAdmin();
  const [showAll, setShowAll] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    if (selectedIndex !== null) {
      const currentMedia = dataMedia[selectedIndex];
      const mediaSrc = currentMedia.video_url;
      if (mediaSrc && mediaSrc.endsWith(".m3u8") && videoRef.current) {
        const hls = new Hls();
        hls.loadSource(mediaSrc);
        hls.attachMedia(videoRef.current);
      }
    }
  }, [selectedIndex]);

  const handleNext = () => {
    setSelectedIndex((prev) => (prev !== null && prev < dataMedia.length - 1 ? prev + 1 : prev));
  };

  const handlePrev = () => {
    setSelectedIndex((prev) => (prev !== null && prev > 0 ? prev - 1 : prev));
  };
  return (
    <>
      <div className="flex justify-between mb-3">
        <div className="p-3 w-[400px] outline-none border rounded-2xl flex gap-2 items-center">
          <label>
            <Search />
          </label>
          <input type="search" className="w-full outline-none placeholder:text-[#9B9B9B] placeholder:text-[12px] text-[12px]" placeholder="Cari Informasi" />
        </div>

        {dataMedia && dataMedia.length === 0 ? (
          <Link href={"/dashboard/unggah-gambar/tambah"}>
            <div>
              <button className="text-sm text-white bg-primary2 rounded-xl px-5 py-4 flex items-center">Unggah Gambar / Video</button>
            </div>
          </Link>
        ) : (
          ""
        )}
      </div>

      {dataMedia && dataMedia.length > 0 ? (
        <div className="flex justify-between items-center mb-3 p-4 border rounded-xl mt-6">
          <div className="flex items-center gap-10">
            <div>
              <div className="text-sm text-gray-500">
                {dataAdmin?.kepengurusan?.tingkat_kepengurusan_id === 3 && "Provinsi"}
                {dataAdmin?.kepengurusan?.tingkat_kepengurusan_id === 4 && "Kabupaten / Kota"}
                {dataAdmin?.kepengurusan?.tingkat_kepengurusan_id === 5 && "Kecamatan"}
                {dataAdmin?.kepengurusan?.tingkat_kepengurusan_id === 6 && "Kelurahan"}
              </div>
              <div className="text-md font-semibold">{dataAdmin?.kepengurusan?.name}</div>
            </div>
            <div className="flex flex-wrap gap-2 items-center">
              {(showAll ? dataMedia : dataMedia.slice(0, 4)).map((item: any, index: any) => {
                const mediaSrc = item.image_url || item.video_url;
                return (
                  <div key={index} className="w-17 h-13 my-1 rounded-lg overflow-hidden">
                    {mediaSrc ? (
                      item.image_url ? (
                        <img onClick={() => setSelectedIndex(index)} src={mediaSrc} alt={`Image ${index}`} className="w-17 h-13 rounded-lg object-cover cursor-pointer" />
                      ) : (
                        <video ref={videoRef} onClick={() => setSelectedIndex(index)} className="w-full h-full object-cover cursor-pointer" controls>
                          <source src={mediaSrc} type="application/x-mpegURL" />
                        </video>
                      )
                    ) : (
                      <div className="w-15 h-13 bg-gray-200 flex items-center justify-center text-xs text-gray-500">No Media</div>
                    )}
                  </div>
                );
              })}
              {dataMedia.length > 4 && (
                <button onClick={() => setShowAll(!showAll)} className="text-sm text-green-600">
                  {showAll ? "Tutup" : "Lihat Lainnya"}
                </button>
              )}
            </div>
          </div>
          <Link href={"/dashboard/unggah-gambar/tambah"}>
            <button className="text-sm text-green-700 border border-green-700 px-4 py-2 rounded-lg">Tambah Gambar / Video</button>
          </Link>
        </div>
      ) : (
        <NoDataImage />
      )}

      {selectedIndex !== null && <ImagePopup mediaList={dataMedia} selectedIndex={selectedIndex} onClose={() => setSelectedIndex(null)} onNext={handleNext} onPrev={handlePrev} />}
    </>
  );
};

export default UnggahGambar;
