"use client";

import { useState } from "react";
import { DataTransaksiPpobDetail } from "@/models/DataPpob";
import Pulsa from "./pulsa";
import PaketData from "./paket-data";
import Pdam from "./pdam";
import Pln from "./pln";
import Telepon from "./tlpn";
import Internet from "./internet";
import Bpjs from "./bpjs";

interface DataPulsaItem {
  id: string;
  name: string;
  price: number;
  // Tambahkan properti lain yang sesuai dengan struktur dataPulsa Anda
}

interface TabProps {
  label: string;
  activeTab: string;
  onClick: (tab: string) => void;
}

const Tab: React.FC<TabProps> = ({ label, activeTab, onClick }) => {
  const isActive = activeTab === label;

  return (
    <li className={`cursor-pointer px-4 py-2 ${isActive ? "bg-primary2 text-white rounded-lg" : "bg-[#E8E8E8] text-[#828282] rounded-lg"}`} onClick={() => onClick(label)}>
      {label}
    </li>
  );
};

interface TabsProps {
  dataPulsa: DataTransaksiPpobDetail[];
  current_page_pulsa: number;
  total_page_pulsa: number;
  dataPaket: DataTransaksiPpobDetail[];
  current_page_data: number;
  total_page_data: number;
  dataPdam: DataTransaksiPpobDetail[];
  current_page_pdam: number;
  total_page_pdam: number;
  dataPln: DataTransaksiPpobDetail[];
  current_page_pln: number;
  total_page_pln: number;
  dataTelepon: DataTransaksiPpobDetail[];
  current_page_telepon: number;
  total_page_telepon: number;
  dataInternet: DataTransaksiPpobDetail[];
  current_page_internet_kabel: number;
  total_page_internet_kabel: number;
  dataBpjs: DataTransaksiPpobDetail[];
  current_page_bpjs: number;
  total_page_bpjs: number;
}

const Tabs: React.FC<TabsProps> = ({
  dataPulsa,
  dataPaket,
  current_page_pulsa,
  total_page_pulsa,
  current_page_data,
  total_page_data,
  dataPdam,
  current_page_pdam,
  total_page_pdam,
  dataPln,
  current_page_pln,
  total_page_pln,
  dataTelepon,
  current_page_telepon,
  total_page_telepon,
  dataInternet,
  current_page_internet_kabel,
  total_page_internet_kabel,
  dataBpjs,
  current_page_bpjs,
  total_page_bpjs,
}) => {
  const [activeTab, setActiveTab] = useState("Pulsa");

  const handleTabClick = (tab: string) => {
    setActiveTab(tab);
  };

  return (
    <div className="border rounded-2xl">
      <ul className="flex flex-wrap justify-center md:justify-normal gap-6 my-4  px-4 py-3 ">
        <Tab label="Pulsa" activeTab={activeTab} onClick={handleTabClick} />
        <Tab label="Paket Data" activeTab={activeTab} onClick={handleTabClick} />
        <Tab label="PDAM" activeTab={activeTab} onClick={handleTabClick} />
        <Tab label="PLN" activeTab={activeTab} onClick={handleTabClick} />
        <Tab label="Telepon" activeTab={activeTab} onClick={handleTabClick} />
        <Tab label="Internet" activeTab={activeTab} onClick={handleTabClick} />
        <Tab label="BPJS" activeTab={activeTab} onClick={handleTabClick} />
      </ul>
      <div className="mt-4">
        {activeTab === "Pulsa" && <Pulsa dataPulsa={dataPulsa} current_page_pulsa={current_page_pulsa} total_page_pulsa={total_page_pulsa} />}
        {activeTab === "Paket Data" && <PaketData dataPaket={dataPaket} current_page_data={current_page_data} total_page_data={total_page_data} />}
        {activeTab === "PDAM" && <Pdam dataPdam={dataPdam} current_page_pdam={current_page_pdam} total_page_pdam={total_page_pdam} />}
        {activeTab === "PLN" && <Pln dataPln={dataPln} current_page_pln={current_page_pln} total_page_pln={total_page_pln} />}
        {activeTab === "Telepon" && <Telepon dataTelepon={dataTelepon} current_page_telepon={current_page_telepon} total_page_telepon={total_page_telepon} />}
        {activeTab === "Internet" && <Internet dataInternet={dataInternet} current_page_internet_kabel={current_page_internet_kabel} total_page_internet_kabel={total_page_internet_kabel} />}
        {activeTab === "BPJS" && <Bpjs dataBpjs={dataBpjs} current_page_bpjs={current_page_bpjs} total_page_bpjs={total_page_bpjs} />}
      </div>
    </div>
  );
};

export default Tabs;
