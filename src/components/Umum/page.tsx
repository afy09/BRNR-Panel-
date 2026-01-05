"use client";

import { useState } from "react";
import Accseskey from "./accseskey";
import Ipwhitelist from "./ipwhitelist";
import Notif from "./notif";
import Izin from "./izin";

interface TabProps {
  label: string;
  activeTab: string;
  onClick: (tab: string) => void;
}

const Tab: React.FC<TabProps> = ({ label, activeTab, onClick }) => {
  const isActive = activeTab === label;

  return (
    <li className={`cursor-pointer px-4 py-2 text-[17px] font-semibold ${isActive ? "border-b-2 border-red-500 text-red-500" : "text-gray-500"}`} onClick={() => onClick(label)}>
      {label}
    </li>
  );
};

const Tabs: React.FC = () => {
  const [activeTab, setActiveTab] = useState("Ip Whitelist");

  const handleTabClick = (tab: string) => {
    setActiveTab(tab);
  };

  return (
    <div>
      <ul className="flex flex-wrap justify-center md:justify-normal gap-4 md:gap-13  mb-4">
        <Tab label="Ip Whitelist" activeTab={activeTab} onClick={handleTabClick} />
        <Tab label="Accses Key" activeTab={activeTab} onClick={handleTabClick} />
        <Tab label="Notifikasi" activeTab={activeTab} onClick={handleTabClick} />
        <Tab label="Izin Aplikasi" activeTab={activeTab} onClick={handleTabClick} />
      </ul>
      <div className="mt-4">
        {activeTab === "Ip Whitelist" && <Ipwhitelist />}
        {activeTab === "Accses Key" && <Accseskey />}
        {activeTab === "Notifikasi" && <Notif />}
        {activeTab === "Izin Aplikasi" && <Izin />}
      </div>
    </div>
  );
};

export default Tabs;
