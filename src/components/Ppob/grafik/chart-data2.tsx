import React from "react";
import { Hp, PaketData, Pdam, Pln, Telepon, Internet, Bpjs } from "../icons/icon";

const ICON_MAP: { [key: string]: JSX.Element } = {
  data: <PaketData />,
  pulsa: <Hp />,
  pdam: <Pdam />,
  pln: <Pln />,
  telepon: <Telepon />,
  internet: <Internet />,
  bpjs: <Bpjs />,
};

const CardDataTwo = ({ dataSummaryPpob }: { dataSummaryPpob: any }) => {
  const pendapatanTransaksi = dataSummaryPpob?.data?.pendapatanTransaksi || [];

  return (
    <div className="w-full">
      <div className="flex flex-col gap-10 justify-between text-black-2 border rounded-3xl py-5 px-7">
        <div className="text-[20px] font-semibold">Pendapatan Transaksi</div>

        {pendapatanTransaksi.map((item: any, index: number) => (
          <div key={index} className="flex justify-between items-center border-b pb-2">
            <div className="flex gap-5 items-center">
              <div className="font-medium">{ICON_MAP[item.nama.toLowerCase()] || <div>{item.nama}</div>}</div>
              <div className="flex flex-col gap-1">
                <div className="capitalize">{item.nama}</div>
                <div className="flex gap-2 items-center text-[12px]">
                  {item.naik.persen}% <span className="text-[#828282]">Hari ini</span>
                </div>
              </div>
            </div>

            <div className="text-[30px] text-[#1A1A1A]">
              <span className="text-base">Rp. </span>
              {item?.jumlah.toLocaleString("id-ID")}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CardDataTwo;
