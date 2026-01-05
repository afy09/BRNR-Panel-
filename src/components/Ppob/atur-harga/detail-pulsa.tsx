"use client";
import React, { useState } from "react";
import { ArrowBack } from "@/components/Pengguna/icon/icon";
import AlertUpdateSuccses from "@/components/Succses/alert-succses-update";

interface HargaPulsaProps {
  data: {
    product_code: string;
    operatorName: string;
    value: string;
    hargaModel: number;
    hargaJual: number;
    margin: number;
  };
  onClose: () => void;
}

const DetailHargaPulsa: React.FC<HargaPulsaProps> = ({ data, onClose }) => {
  const [formData, setFormData] = useState({
    product_code: data?.product_code || "",
    harga: data?.margin,
  });
  const [hargaJual, setHargaJual] = useState(data?.hargaJual || 0);
  const [isLoading, setIsLoading] = useState(false);
  const [showPopupStatus, setShowPopupStatus] = useState(false);
  const handleMarginChange = (value: number) => {
    const newMargin = value;
    const newHargaJual = data.hargaModel + newMargin; // Harga Jual = Harga Modal + Margin
    setFormData({ ...formData, harga: newMargin });
    setHargaJual(newHargaJual); // Perbarui state harga jual
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const dataToSend = new FormData();
      dataToSend.append("product_code", formData.product_code);
      dataToSend.append("harga", formData.harga.toString());

      const response = await fetch(`/api/ppob/ppob-atur-harga/pulsa/patch`, {
        method: "PATCH",
        body: dataToSend,
      });

      if (response.ok) {
        console.log("Event updated successfully!");
        setShowPopupStatus(true);
      } else {
        console.error("Failed to update event");
      }
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <div className="fixed top-0 left-0 w-full h-full bg-white flex justify-center items-center">
        <div className="bg-white p-6 rounded-xl w-full ms-70 me-5 border -mt-6">
          <div onClick={onClose} className="flex items-center gap-2 mb-5 text-black-2 text-xl font-medium cursor-pointer">
            <ArrowBack />
            Detail
          </div>
          <form onSubmit={handleSubmit} className="text-black-2">
            <div className="flex gap-5">
              <div className="w-full">
                <label>Provider</label>
                <div className="border rounded-lg p-2 text-black-2 uppercase">{data.operatorName}</div>
              </div>

              <div className="w-full">
                <label>Nominal Pulsa</label>
                <div className="border rounded-lg p-2 text-black-2">{data.value.toLocaleString()}</div>
              </div>
            </div>

            <div className="flex gap-5 my-5">
              <div className="w-full">
                <label>Harga Modal (Rp)</label>
                <div className="border rounded-lg p-2 text-black-2">{data.hargaModel.toLocaleString()}</div>
              </div>

              <div className="w-full flex flex-col">
                <label>Harga Jual (Rp)</label>
                <div className="border rounded-lg p-2 text-black-2">{hargaJual.toLocaleString()}</div> {/* Tampilkan harga jual yang sudah dihitung */}
              </div>

              <div className="w-full flex flex-col">
                <label>Margin (Rp)</label>
                <input
                  type="number"
                  value={formData.harga}
                  onChange={(e) => handleMarginChange(parseFloat(e.target.value))} // Panggil fungsi handleMarginChange saat margin diubah
                  className="border rounded-lg p-2 text-black-2"
                />
              </div>
            </div>

            <div className="flex justify-end gap-3 mt-5">
              <button onClick={onClose} className="px-8 py-2 border border-primary2 text-primary2 rounded-lg">
                Batal
              </button>

              <button type="submit" className="px-8 py-2 border bg-primary2 text-white rounded-lg">
                {" "}
                {isLoading ? "Loading..." : "Simpan"}
              </button>
            </div>
          </form>
        </div>
      </div>

      {showPopupStatus && <AlertUpdateSuccses />}
    </>
  );
};

export default DetailHargaPulsa;
