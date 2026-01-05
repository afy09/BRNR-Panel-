"use client";
import Link from "next/link";
import React, { useEffect } from "react";
import { ArrowBack } from "../Pengguna/icon/icon";
import { useParams, useRouter } from "next/navigation";
import { IconAkun } from "../Akun/icon";
import Image from "next/image";

const DetailChat = ({ conversation, messages, page, totalPages }: { conversation: any; messages: any; page: number; totalPages: number }) => {
  const params = useParams();
  const { id } = params;
  const currentUserID = conversation?.participants[0]?.id || null;
  const router = useRouter();

  const formatMessageDate = (dateString: string) => {
    if (!dateString) return ""; // Hindari error jika dateString undefined/null

    const date = new Date(dateString);
    const now = new Date();
    const yesterday = new Date(now);
    yesterday.setDate(now.getDate() - 1);

    // Formatter dengan timezone tetap untuk menghindari perbedaan antara SSR & CSR
    const formatter = new Intl.DateTimeFormat("id-ID", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
      timeZone: "Asia/Jakarta", // Pastikan format tetap konsisten
    });

    // Format hanya waktu (tanpa tanggal)
    const time = new Intl.DateTimeFormat("id-ID", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
      timeZone: "Asia/Jakarta",
    }).format(date);

    // Cek apakah tanggal adalah hari ini
    if (date.toDateString() === now.toDateString()) {
      return time; // Hanya tampilkan waktu
    }

    // Cek apakah tanggal adalah kemarin
    if (date.toDateString() === yesterday.toDateString()) {
      return `Kemarin ${time}`; // Tampilkan "Kemarin" dan waktu
    }

    // Untuk tanggal sebelum kemarin
    return formatter.format(date);
  };

  const handlePageChange = (newPage: number) => {
    const urlParams = new URLSearchParams(window.location.search);
    urlParams.set("page", newPage.toString());
    router.push(`?${urlParams.toString()}`);
  };
  return (
    <div className="border rounded-xl px-6 py-7">
      <Link href={"/dashboard/chat"}>
        <div className="flex items-center gap-2 mb-6 text-black-2 font-medium text-xl">
          <ArrowBack />
          Detail Chat
        </div>
      </Link>

      <div className="flex gap-6">
        <div className="flex flex-col gap-3 items-center justify-center">
          {conversation?.participants?.map((participant: any, index: any) => (
            <div key={index} className="flex flex-col items-center gap-2 text-black-2">
              <div className="rounded-full border w-[80px] h-[80px] flex justify-center items-center overflow-hidden mt-10">
                {participant.profile_url ? <img src={participant.profile_url} alt="Profile" className="object-cover w-full h-full" /> : <Image className="object-cover" src="/images/user/user.svg" alt="logo" width={100} height={100} />}
              </div>

              <div className="text-center">
                <p className="font-semibold">{participant.name}</p>
                <p className="text-sm ">{participant.email}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="border w-full rounded-lg flex flex-col justify-between ">
          <div className="flex flex-col-reverse w-full gap-2 p-4 max-h-96 overflow-y-auto">
            {messages.map((msg: any) => {
              return (
                <div
                  key={msg.id}
                  className={`px-4 py-2  ${msg.sender.id === currentUserID ? "bg-primary4 text-white self-end rounded-tl-[12px] rounded-tr-[0px] rounded-br-[12px] rounded-bl-[12px]" : "bg-gray-100 text-black self-start rounded-tl-[0px] rounded-tr-[12px] rounded-br-[12px] rounded-bl-[12px]"}`}>
                  <div className="w-full flex flex-col ">
                    <div className="text-[8px] italic text-start">{msg.sender?.name}</div>
                    <div>
                      {msg.message ? (
                        <div>{msg.message}</div>
                      ) : msg.attachments && msg.attachments.length > 0 ? (
                        msg.attachments.map((attachment: any) => {
                          if (attachment.file_type.startsWith("image/")) {
                            return <img key={attachment.id} src={attachment.file_url} alt="Attachment" className="max-w-full h-auto" />;
                          } else if (attachment.file_type.startsWith("video/")) {
                            return (
                              <video key={attachment.id} controls className="max-w-full h-auto">
                                <source src={attachment.file_url} type={attachment.file_type} />
                                Your browser does not support the video tag.
                              </video>
                            );
                          } else {
                            return (
                              <a key={attachment.id} href={attachment.file_url} target="_blank" rel="noopener noreferrer" className="text-primary2 underline">
                                Lihat File
                              </a>
                            );
                          }
                        })
                      ) : (
                        <div>No message or attachment available.</div>
                      )}
                    </div>
                    <p className="text-[8px] text-end">{msg.created_at ? formatMessageDate(msg.created_at) : ""}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Pagination */}
          <div className="flex justify-end items-end my-3 text-[10px]">
            <button
              onClick={() => handlePageChange(Number(page) - 1)}
              disabled={Number(page) <= 1}
              className={`px-2 py-1 mx-1 rounded ${Number(page) <= 1 ? "bg-gray-300 text-gray-500 cursor-not-allowed" : "bg-primary2 text-white cursor-pointer"}`}>
              Prev
            </button>
            <span className="px-2 py-1 mx-1 text-primary2 border border-primary2 rounded">{`Page ${Number(page)} of ${Number(totalPages)}`}</span>
            <button
              onClick={() => handlePageChange(Number(page) + 1)}
              disabled={Number(page) >= Number(totalPages)}
              className={`px-2 py-1 mx-1 rounded  ${Number(page) >= Number(totalPages) ? "bg-gray-300 text-gray-500 cursor-not-allowed" : "bg-primary2 text-white cursor-pointer"}`}>
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailChat;
