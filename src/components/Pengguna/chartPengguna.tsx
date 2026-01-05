"use client";
import { ApexOptions } from "apexcharts";
import React, { useEffect, useState } from "react";
import ReactApexChart from "react-apexcharts";

const options: ApexOptions = {
  chart: {
    fontFamily: "Satoshi, sans-serif",
    type: "donut",
  },
  colors: ["#219653", "#00531F"],
  labels: ["Pengguna Terverifikasi", "Pengguna Belum Diverifikasi"],
  legend: {
    show: false,
  },
  plotOptions: {
    pie: {
      donut: {
        size: "65%",
        labels: {
          show: false,
        },
      },
    },
  },
  dataLabels: {
    enabled: false,
  },
};

interface ChartWithLegendProps {
  dataTotalPenguna: {
    Total_user_terverifikasi: number;
    Total_user_belum_terverifikasi: number;
    total_registered_users_today: number;
    total_users: number;
  };
}

const ChartWithLegend: React.FC<ChartWithLegendProps> = ({ dataTotalPenguna }) => {
  const [isClient, setIsClient] = useState(false);

  // Periksa apakah dataTotalPenguna dan dataTotalPenguna.today ada
  if (!dataTotalPenguna) {
    return <div>Data tidak tersedia</div>; // Tampilkan pesan error atau loading jika data tidak ada
  }

  // Ambil data dari today
  const { Total_user_terverifikasi, Total_user_belum_terverifikasi, total_users } = dataTotalPenguna;

  // Hitung persentase
  const activePercentage = Math.round((Total_user_terverifikasi / total_users) * 100);
  const nonActivePercentage = Math.round((Total_user_belum_terverifikasi / total_users) * 100);
  const totalPercentage = total_users > 0 ? "100%" : "0%";

  useEffect(() => {
    setIsClient(true); // Indikasi rendering sisi klien
  }, []);

  // Data untuk chart
  const series = [activePercentage, nonActivePercentage];

  if (!isClient) return null;

  return (
    <div className="flex justify-center items-center dark:border-strokedark dark:bg-boxdark">
      <div className="relative flex flex-col items-center justify-center">
        <div className="absolute text-center text-xl font-bold text-black dark:text-white">{totalPercentage}</div>
        {/* Chart */}
        <ReactApexChart options={options} series={series} type="donut" width={180} />
      </div>
      <div className="flex items-center flex-col gap-5 text-[12px] text-start">
        <div className="flex gap-2 text-start">
          <span className="text-black dark:text-white text-start w-[120px]">Pengguna Terverifikasi</span>
          <span className="font-semibold">{activePercentage.toString()}%</span>
        </div>

        <div className="flex gap-2 text-start">
          <span className="text-black dark:text-white text-start w-[120px]">Pengguna Belum Diverifikasi</span>
          <span className="font-semibold">{nonActivePercentage.toString()}%</span>
        </div>
      </div>
    </div>
  );
};

export default ChartWithLegend;
