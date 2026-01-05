"use client";
import React, { useState, useEffect } from "react";
import { ArrowBack } from "../Pengguna/icon/icon";
import Link from "next/link";
import Image from "next/image";
import AlertSuccses from "../Succses/alert-succses";
import { useAdmin } from "@/app/context/dataadmin/store";
import { CancelCircleIcon } from "hugeicons-react";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import { DeltaStatic } from "quill";

interface ImageFile extends File {
  preview: string;
}

const TambahProduk: React.FC = ({}) => {
  const { dataAdmin } = useAdmin();
  const [name, setname] = useState<string>("");
  const [price, setprice] = useState<string>("");
  const [discount, setdiscount] = useState<string>("");
  const [stock, setstock] = useState<string>("");
  const [category, setcategory] = useState<string>("");
  const [images, setImages] = useState<ImageFile[]>([]);
  const [colorVariants, setColorVariants] = useState<string[]>([]);
  const [sizeVariants, setSizeVariants] = useState<string[]>([]);
  const [description, setDescription] = useState<DeltaStatic | string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showPopup, setShowPopup] = useState(false);

  // VARIANT
  const [variants, setVariants] = useState<{ id: number; name: string; values: string[] }[]>([]);
  const [showVariantModal, setShowVariantModal] = useState(false);
  const [inputVariantValues, setInputVariantValues] = useState<Record<number, string>>({});

  //
  const [inputValue, setInputValue] = useState("");
  const [inputValueColor, setInputValueColor] = useState("");

  const handleUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (!event.target.files) return;
    const files = Array.from(event.target.files);
    const newFiles = files.map((file) => Object.assign(file, { preview: URL.createObjectURL(file) }));
    setImages((prev) => [...prev, ...newFiles]);
  };

  const handleRemoveImage = (indexToRemove: number) => {
    setImages((prev) => prev.filter((_, index) => index !== indexToRemove));
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };
  const handleAddSizeVariant = () => {
    const trimmedValue = inputValue.trim();
    if (trimmedValue === "") return;

    setSizeVariants((prev) => [...prev, trimmedValue]);
    setInputValue(""); // kosongkan input setelah ditambahkan
  };

  const handleRemoveSizeVariant = (index: number) => {
    setSizeVariants((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const formData = new FormData();
      formData.append("name", name);
      formData.append("price", price);
      formData.append("discount", discount);
      formData.append("stock", stock);
      formData.append("category", category);
      formData.append("name", name);
      // formData.append("variants", JSON.stringify(variants));

      if (description && typeof description !== "string" && "ops" in description) {
        const jsonDeltaDescription = JSON.stringify(description.ops);
        formData.append("description", jsonDeltaDescription);
      }
      images.forEach((file) => {
        formData.append("media", file);
      });
      formData.append("variants[colors]", colorVariants.join(", "));
      formData.append("variants[sizes]", sizeVariants.join(", "));

      const response = await fetch(`/api/datamerchandise/create`, {
        method: "POST",
        body: formData,
      });

      if (response.ok) {
        setShowPopup(true);
      }
    } catch (error) {
      console.error("Error uploading data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <section className="border rounded-xl px-6 py-7">
        <Link href={"/dashboard/merchandise"}>
          <div className="flex items-center gap-2 mb-6 text-black-2 font-medium text-xl">
            <ArrowBack />
            Unggah Produk
          </div>
        </Link>

        <form onSubmit={handleSubmit}>
          {/* INFORASI PRODUK */}
          <div className="mt-5">
            <div className="text-black-2 font-semibold text-xl mb-3">1. Informasi Produk</div>

            {/* nama kategori */}
            <div className="flex gap-5">
              <div className="w-full flex flex-col gap-1">
                <label className="text-black-2 font-medium">Nama Produk</label>
                <input type="text" value={name} onChange={(e) => setname(e.target.value)} placeholder="Masukkan Nama Produk" className="text-black-2 border  rounded-xl px-4 py-3 outline-none " />
              </div>

              <div className="w-full flex flex-col gap-1">
                <label className="text-black-2 font-medium">kategori Produk</label>
                <input type="text" value={category} onChange={(e) => setcategory(e.target.value)} placeholder="Masukkan Nama Produk" className="text-black-2 border  rounded-xl px-4 py-3 outline-none " />
              </div>
            </div>

            {/* harga diskon stok */}
            <div className="flex gap-5 mt-5">
              <div className="w-full flex flex-col gap-1">
                <label className="text-black-2 font-medium">Harga Produk (Rp) </label>
                <input type="number" value={price} onChange={(e) => setprice(e.target.value)} placeholder="10000" className="text-black-2 border  rounded-xl px-4 py-3 outline-none " />
              </div>

              <div className="w-full flex flex-col gap-1">
                <label className="text-black-2 font-medium">Diskon % (Opsional)</label>
                <input type="number" value={discount} onChange={(e) => setdiscount(e.target.value)} placeholder="10 %" className="text-black-2 border  rounded-xl px-4 py-3 outline-none " />
              </div>

              <div className="w-full flex flex-col gap-1">
                <label className="text-black-2 font-medium">Stok Produk</label>
                <input type="number" value={stock} onChange={(e) => setstock(e.target.value)} placeholder="10" className="text-black-2 border  rounded-xl px-4 py-3 outline-none " />
              </div>
            </div>

            {/* Deskripsi Event */}
            <div className="flex gap-5 mb-17 mt-5">
              <div className="flex flex-col w-full">
                <label className="text-black-2 font-medium mb-1">Deskripsi</label>
                <ReactQuill
                  theme="snow"
                  value={description ? description : ""}
                  onChange={(value, delta, source, editor) => setDescription(editor.getContents())}
                  className=" placeholder:text-[#D9D9D9] outline-none rounded-lg"
                  placeholder="Masukkan Deskripsi Produk"
                />
              </div>
            </div>
          </div>

          {/* UPLOAD IMGAE */}
          <div className="mt-5">
            <div className="text-black-2 font-semibold text-xl mb-3">2. Upload Gambar Produk</div>
            <div className="text-red-600 font-medium">Unggah Gambar / Video</div>
            <label className="border-2 border-dashed border-primary2 rounded-lg p-6 flex flex-col items-center justify-center cursor-pointer ">
              <span className="text-primary2 mb-2 ">
                <Image width={50} height={50} src={"/images/icon/upload-image.svg"} alt="kosong" className="flex justify-center content-center" />
              </span>
              <span className="text-black-2 text-sm font-semibold">Unggah file JPG, PNG, JPEG, PDF, atau MP4</span>
              <span className="text-sm text-gray-300 mt-2">- Atau -</span>
              <span className="border border-primary2 text-primary2 text-sm font-semibold mt-2 px-3 py-2 rounded-lg hover:bg-green-50">Cari File</span>
              <input type="file" accept="image/png, image/jpeg, image/jpg, video/mp4" multiple className="hidden" onChange={handleUpload} />
            </label>
            <div className="text-gray-600 font-light text-[14px]">Ukuran File Maksimal 10MB</div>

            {/* Preview Gambar */}
            <div className="mt-4 flex gap-5 flex-wrap">
              {images.map((file, index) => (
                <div key={index} className="relative w-32 h-32 rounded-lg overflow-hidden">
                  <button className="absolute top-1 left-1 border border-red-600 text-red-600 rounded-full w-5 h-5 flex items-center justify-center text-xs z-50" onClick={() => handleRemoveImage(index)}>
                    ✕
                  </button>

                  {file.type.startsWith("video/") ? (
                    <video src={file.preview} className="w-full h-full object-cover rounded-lg" controls />
                  ) : (
                    <Image src={file.preview} alt={`Upload preview ${index}`} layout="fill" objectFit="cover" className="rounded-lg" />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* VARIASI PRODUK */}
          <div className="mt-5">
            <div className="flex justify-between items-center">
              <div className="text-black-2 font-semibold text-xl mb-5">3. Variasi Produk (Opsional)</div>
              <div onClick={() => setShowVariantModal(true)} className="bg-primary2 text-white px-4 py-2 rounded-lg cursor-pointer ">
                + Tambah Variasi
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {/* ukuran */}
              {variants.map((variant, idx) => (
                <div key={variant.id} className="mb-5 mt-3 ">
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-black-2 font-medium">{variant.name}</label>
                    <div className="text-red-500 text-sm cursor-pointer" onClick={() => setVariants(variants.filter((v) => v.id !== variant.id))}>
                      Hapus Variasi
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder={`Tambahkan nilai ${variant.name}`}
                      className="border rounded-lg px-3 py-2 w-full"
                      value={inputVariantValues[variant.id] || ""}
                      onChange={(e) => setInputVariantValues({ ...inputVariantValues, [variant.id]: e.target.value })}
                    />

                    {(inputVariantValues[variant.id] || "").trim() !== "" && (
                      <div
                        className="bg-primary2 text-white px-4 py-2 rounded-lg cursor-pointer"
                        onClick={() => {
                          const trimmedValue = (inputVariantValues[variant.id] || "").trim();
                          if (!trimmedValue) return;

                          const updatedVariants = [...variants];
                          updatedVariants[idx].values.push(trimmedValue);
                          setVariants(updatedVariants);

                          setInputVariantValues({ ...inputVariantValues, [variant.id]: "" });
                        }}>
                        Tambah
                      </div>
                    )}
                  </div>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {variant.values.map((val, i) => (
                      <div key={i} className="bg-black-2 text-white px-4 py-2 rounded-lg flex items-center gap-2">
                        {val}
                        <div
                          className="cursor-pointer"
                          onClick={() => {
                            const updated = [...variants];
                            updated[idx].values = updated[idx].values.filter((_, vi) => vi !== i);
                            setVariants(updated);
                          }}>
                          <CancelCircleIcon className="text-white" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* BUTTON */}
          <div className="flex justify-end gap-3 mt-13">
            <Link href={"/dashboard/merchandise"}>
              <button className="border border-primary2 text-primary2 px-6 py-2 rounded-lg">Batal</button>
            </Link>
            <button type="submit" className="bg-primary2 text-white px-6 py-2 rounded-lg">
              {isLoading ? "Mengunggah..." : "Simpan"}
            </button>
          </div>
        </form>

        {showVariantModal && (
          <div className="fixed inset-0 bg-black-2 bg-opacity-75 flex justify-center items-center z-999999">
            <div
              className="bg-white p-6 rounded-xl w-96 shadow-lg text-black-2 xl:ms-60
            ">
              <h2 className="text-lg font-semibold mb-3">Tambah Variasi</h2>
              <input type="text" placeholder="Contoh: Warna, Ukuran" className="border w-full px-3 py-2 rounded-lg mb-4" onChange={(e) => setInputValue(e.target.value)} value={inputValue} />
              <div className="flex justify-end">
                <button className="  px-4 py-2 rounded-lg border border-primary2 text-primary2 mr-2" onClick={() => setShowVariantModal(false)}>
                  Batal
                </button>
                <button
                  className="bg-primary2 text-white px-4 py-2 rounded-lg "
                  onClick={() => {
                    if (!inputValue.trim()) return;
                    setVariants((prev) => [...prev, { id: Date.now(), name: inputValue.trim(), values: [] }]);
                    setInputValue("");
                    setShowVariantModal(false);
                  }}>
                  Simpan
                </button>
              </div>
            </div>
          </div>
        )}
      </section>

      {showPopup && <AlertSuccses />}
    </>
  );
};

export default TambahProduk;
