"use client";
import { ApexOptions } from "apexcharts";
import React from "react";
import ReactApexChart from "react-apexcharts";

const options: ApexOptions = {
  chart: {
    fontFamily: "Satoshi, sans-serif",
    type: "donut",
  },
  colors: ["#000000", "#F15A24", "#F8931F", "#555770", "#90BE6D", "#35CAC1", "#F81F1F"],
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

const ChartWithLegend: React.FC = () => {
  const series = [10, 20, 20, 10, 15, 15, 10]; // Data sesuai dengan nilai persentase

  return (
    <div className="felx gap-5 justify-center rounded-xl border border-stroke bg-white px-6 pt-2 pb-6 shadow-default dark:border-strokedark dark:bg-boxdark sm:p-8 xl:col-span-5">
      <div className="text-lg font-medium text-black dark:text-white -mt-3 mb-6">Presentase Transaksi</div>
      <div className="relative flex flex-col items-center justify-center">
        {/* Border abu-abu yang disesuaikan ukurannya agar tepat di dalam donut */}
        <div className="absolute rounded-full border-[4px] border-gray-200 bg-transparent w-[112px] h-[112px]"></div>
        <div className="absolute text-center text-2xl font-bold text-black dark:text-white">100%</div>
        {/* Chart */}
        <ReactApexChart options={options} series={series} type="donut" width={250} />

        {/* Legend di bawah chart */}
      </div>
      <div className="text-[#1A1A1A] text-[18px] font-medium mt-6">Keterangan</div>
      <div className="flex gap-8">
        <div className="flex justify-between flex-col gap-4 mt-4 text-sm">
          <div className="flex items-center ">
            <span className="w-3 h-3 bg-[#000000] rounded-full mr-2"></span>
            <span className="text-black dark:text-white">Pulsa</span>
            <span className="font-semibold ml-3 ms-auto ">30%</span>
          </div>
          <div className="flex items-center ">
            <span className="w-3 h-3 bg-[#F15A24] rounded-full mr-2"></span>
            <span className="text-black dark:text-white">Paket Data</span>
            <span className="font-semibold ml-3 ms-auto">40%</span>
          </div>
          <div className="flex items-center">
            <span className="w-3 h-3 bg-[#F8931F] rounded-full mr-2"></span>
            <span className="text-black dark:text-white">PDAM</span>
            <span className="font-semibold ml-3 ms-auto">20%</span>
          </div>
          <div className="flex  items-center">
            <span className="w-3 h-3 bg-[#555770] rounded-full mr-2"></span>
            <span className="text-black dark:text-white">PLN</span>
            <span className="font-semibold ml-3 ms-auto">10%</span>
          </div>
        </div>

        {/*  */}
        <div className="flex flex-col gap-4 mt-4 text-sm">
          <div className="flex items-center ">
            <span className="w-3 h-3 bg-[#90BE6D] rounded-full mr-2"></span>
            <span className="text-black dark:text-white ">Telepon</span>
            <span className="font-semibold ml-3 ms-auto ">30%</span>
          </div>
          <div className="flex items-center ">
            <span className="w-3 h-3 bg-[#35CAC1] rounded-full mr-2"></span>
            <span className="text-black dark:text-white ">Internet</span>
            <span className="font-semibold ml-3 ms-auto ">40%</span>
          </div>
          <div className="flex items-center">
            <span className="w-3 h-3 bg-[#F81F1F] rounded-full mr-2"></span>
            <span className="text-black dark:text-white ">BPJS</span>
            <span className="font-semibold ml-3 ms-auto">20%</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChartWithLegend;
