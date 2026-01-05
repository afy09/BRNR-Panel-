import React from "react";
import ChartData from "./chart-data";
import ChartDataTwo from "./chart-data2";
import dynamic from "next/dynamic";

const ChartGrafik = dynamic(() => import("@/components/Ppob/grafik/chart-grafik"), {
  ssr: false,
});

const ChartDonat = dynamic(() => import("@/components/Ppob/grafik/chart-donat"), {
  ssr: false,
});

const Grafik = ({ dataSummaryPpob }: { dataSummaryPpob: any }) => {
  return (
    <div className="flex gap-3">
      <div className="w-full flex flex-col gap-5">
        <ChartData dataSummaryPpob={dataSummaryPpob} />
        <ChartDataTwo dataSummaryPpob={dataSummaryPpob} />
      </div>
      <div className="w-full flex flex-col gap-5">
        <ChartGrafik />
        <ChartDonat />
      </div>
    </div>
  );
};

export default Grafik;
