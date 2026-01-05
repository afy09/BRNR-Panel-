"use client";
import { ApexOptions } from "apexcharts";
import React, { useEffect, useState } from "react";
import ReactApexChart from "react-apexcharts";

const options: ApexOptions = {
  chart: {
    fontFamily: "Satoshi, sans-serif",
    type: "donut",
  },
  colors: ["#67AE6E", "#A6D732"],

  labels: ["Pengguna Baru Hari ini", "Pengguna Baru Kemarin"],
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
    total_registered_users_today: number;
    total_registered_users_yesterday: number;
  };
}

const ChartWithLegend: React.FC<ChartWithLegendProps> = ({ dataTotalPenguna }) => {
  const [isClient, setIsClient] = useState(false);

  // Periksa apakah dataTotalPenguna dan dataTotalPenguna.today ada
  if (!dataTotalPenguna) {
    return <div>Data tidak tersedia</div>; // Tampilkan pesan error atau loading jika data tidak ada
  }

  // Ambil data dari today
  const { total_registered_users_today, total_registered_users_yesterday } = dataTotalPenguna;

  // Hitung persentase
  const totalCombined = total_registered_users_today + total_registered_users_yesterday;

  const todayPercentage = totalCombined > 0 ? Math.round((total_registered_users_today / totalCombined) * 100) : 0;
  const yesterdayPercentage = totalCombined > 0 ? Math.round((total_registered_users_yesterday / totalCombined) * 100) : 0;
  const totalPercentage = totalCombined > 0 ? "100%" : "0%";

  useEffect(() => {
    setIsClient(true); // Indikasi rendering sisi klien
  }, []);

  // Data untuk chart
  const series = [todayPercentage, yesterdayPercentage];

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
          <span className="text-black dark:text-white text-start w-[120px]">Pengguna Baru Hari ini</span>
          <span className="font-semibold">{todayPercentage.toString()}%</span>
        </div>

        <div className="flex gap-2 text-start">
          <span className="text-black dark:text-white text-start w-[120px]">Pengguna Baru Kemarin</span>
          <span className="font-semibold">{yesterdayPercentage.toString()}%</span>
        </div>
      </div>
    </div>
  );
};

export default ChartWithLegend;
