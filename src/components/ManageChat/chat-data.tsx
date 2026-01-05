import React from "react";

const CardDataPengguna = () => {
  return (
    <div className="flex gap-4">
      {/* DATA 1 */}
      <div className="flex flex-col gap-10 justify-between text-black-2 border rounded-3xl  p-4 w-full">
        <div className="text-[14px] font-semibold ">Total Event</div>
        <div className="text-[40px] font-medium">0</div>
        <div className="text-[14px] ">0 %</div>
      </div>

      {/* DATA 2 */}
      <div className="flex flex-col gap-10 justify-between text-black-2 border rounded-3xl  p-4 w-full">
        <div className="text-[14px] font-semibold ">Event Terbaru</div>
        <div className="text-[40px] font-medium">0</div>
        <div className="text-[14px] ">0 %</div>
      </div>
    </div>
  );
};

export default CardDataPengguna;
