"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import ClickOutside from "@/components/ClickOutside";
import { removeToken } from "@/libs/axiosInstance";

const DropdownUser = ({ dataAdmin, errorAdmin }: { dataAdmin: any; errorAdmin: string | null }) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  // const { dataAdmin } = useAdmin();
  useEffect(() => {
    if (errorAdmin === "unauthorized") {
      console.warn("Unauthorized error detected, removing token...");
      removeToken(); // Hapus token jika ada error 401
      window.location.href = "/";
    }
  }, [errorAdmin]);

  return (
    <ClickOutside onClick={() => setDropdownOpen(false)} className="relative">
      <Link onClick={() => setDropdownOpen(!dropdownOpen)} className="flex items-center gap-4" href="#">
        <div className="h-14 w-14 rounded-full border overflow-hidden">
          <Image src="/images/user/user.svg" alt="logo" width={56} height={56} />
        </div>

        {/* {participant.profile_url ? <img src={participant.profile_url} alt="Profile" className="object-cover w-full h-full" /> : <Image className="object-cover" src="/images/user/user.svg" alt="logo" width={100} height={100} />} */}
        {/* <div className="rounded-full border w-14 h-14 flex justify-center items-center  overflow-hidden ">
          <img src={dataAdmin?.profile} alt="Photo Profil" className="object-cover w-full h-full" />
        </div> */}
        <span className="hidden text-right lg:block ">
          <span className="block text-sm font-medium text-black dark:text-white uppercase text-start">{dataAdmin?.name}</span>
          <span className="block text-sm font-light text-black dark:text-white uppercase text-start">{dataAdmin?.role?.name}</span>
        </span>
      </Link>
    </ClickOutside>
  );
};

export default DropdownUser;
