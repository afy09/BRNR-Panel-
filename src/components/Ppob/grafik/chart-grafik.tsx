"use client";

import { ApexOptions } from "apexcharts";
import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";

// Muat ReactApexChart secara dinamis hanya di client-side
const ReactApexChart = dynamic(() => import("react-apexcharts"), { ssr: false });

const options: ApexOptions = {
  colors: ["#00531F", "#FEEBE9"],
  chart: {
    fontFamily: "Poppins",
    type: "bar",
    height: 335,
    stacked: true,
    toolbar: {
      show: false,
    },
    zoom: {
      enabled: false,
    },
  },
  responsive: [
    {
      breakpoint: 1536,
      options: {
        plotOptions: {
          bar: {
            borderRadius: 0,
            columnWidth: "25%",
          },
        },
      },
    },
  ],
  plotOptions: {
    bar: {
      horizontal: false,
      borderRadius: 7,
      columnWidth: "40%",
      borderRadiusApplication: "end",
      borderRadiusWhenStacked: "last",
    },
  },
  dataLabels: {
    enabled: false,
  },
  xaxis: {
    categories: ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"],
  },
  yaxis: {
    show: false,
  },
  legend: {
    position: "top",
    horizontalAlign: "left",
    fontFamily: "Poppins",
    fontWeight: 500,
    fontSize: "14px",
  },
  fill: {
    opacity: 1,
  },
};

const ChartGrafik: React.FC = () => {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true); // Menandakan bahwa komponen ini sekarang di-render di client-side
  }, []);

  const series = [
    {
      name: "Sales",
      data: [44, 55, 41, 67, 22, 43, 65, 55, 41, 67, 22, 43],
    },
    {
      name: "Revenue",
      data: [13, 23, 20, 8, 13, 27, 15, 23, 20, 8, 13, 27],
    },
  ];

  if (!isClient) return null; // Hanya render di sisi klien

  return (
    <div className="col-span-12 rounded-xl border border-stroke bg-white p-7.5 shadow-default dark:border-strokedark dark:bg-boxdark xl:col-span-7">
      <div>
        <h4 className="text-xl font-semibold text-black dark:text-white">Transaksi User</h4>
      </div>

      <div>
        <div id="chartTwo" className="-mb-9 -ml-5">
          <ReactApexChart options={options} series={series} type="bar" height={350} width={"100%"} />
        </div>
      </div>
    </div>
  );
};

export default ChartGrafik;
