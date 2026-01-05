"use client";
import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowBack } from "../../Pengguna/icon/icon";
import Hls from "hls.js";

const DetailLive = ({ detailLive }: { detailLive: any }) => {
  const params = useParams();
  const { id } = params;
  const mediaSrc = detailLive?.video_url?.split("?")[0];
  const videoRef = useRef<HTMLVideoElement>(null);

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

  return (
    <>
      <div className="border rounded-xl px-6 py-7">
        <Link href={"/dashboard/video/livestream"}>
          <div className="flex items-center gap-2 mb-6 text-black-2 font-medium text-xl">
            <ArrowBack />
            Detail Live
          </div>
        </Link>
        <div className="flex flex-col gap-3 mt-4">
          <div className="flex gap-4 text-black-2">
            <div className="w-40 font-semibold">Nama Pengguna</div>
            <div>{detailLive?.user?.name}</div>
          </div>

          <div className="flex gap-4 text-black-2">
            <div className="w-40 font-semibold">Judul Live Video</div>
            <div>{detailLive?.title}</div>
          </div>

          <div className="flex gap-4 text-black-2">
            <div className="w-40 font-semibold">Waktu Mulai</div>
            <div>
              {detailLive?.createdAt &&
                new Date(detailLive?.createdAt).toLocaleString("id-ID", {
                  day: "numeric",
                  month: "numeric",
                  year: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                  second: "2-digit",
                })}
            </div>
          </div>

          <div className="flex gap-4 text-black-2">
            <div className="w-40 font-semibold">Jumlah Penonton</div>
            <div>{detailLive?.view_count}</div>
          </div>
          <div>
            <div className="w-40 font-semibold text-black-2 mb-4">Video Live</div>
            <video ref={videoRef} className="max-w-full max-h-full cursor-pointer" controls autoPlay />
          </div>

          <div className="flex gap-4 text-black-2 mt-8">
            <div className="w-40 font-semibold text-black-2 mb-4">Deskripsi</div>
            <div>{detailLive?.description}</div>
          </div>
        </div>
      </div>
    </>
  );
};

export default DetailLive;
