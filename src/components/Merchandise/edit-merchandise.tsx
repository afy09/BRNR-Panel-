"use client";
import React, { useState, useEffect } from "react";
import { ArrowBack, Close } from "../Pengguna/icon/icon";
import Link from "next/link";
import Image from "next/image";
import { useParams } from "next/navigation";
import { CancelCircleIcon } from "hugeicons-react";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import { DeltaStatic } from "quill";
import { DataDetailProduk } from "@/models/DataMerchandise";
import AlertDeleteProduk from "../Succses/alert-delete-produk";
import AlertUpdateSuccses from "../Succses/alert-succses-update";

interface ImageFile {
  name: string;
  preview: string;
  type: string;
}

interface DeltaDescription {
  ops: Array<{ insert: string }>;
}

interface dataMerchandiseprops {
  detailMerchandise: DataDetailProduk;
}

const EditProduk: React.FC<dataMerchandiseprops> = ({ detailMerchandise }) => {
  const [name, setname] = useState<string>("");
  const [price, setprice] = useState<string>("");
  const [discount, setdiscount] = useState<string>("");
  const [stock, setstock] = useState<string>("");
  const [category, setcategory] = useState<string>("");
  const [images, setImages] = useState<ImageFile[]>([]);
  const [colorVariants, setColorVariants] = useState<string[]>([]);
  const [sizeVariants, setSizeVariants] = useState<string[]>([]);
  const [content, setContent] = useState<string>("");

  const [dataToSend, setdataToSend] = useState({
    description: detailMerchandise?.information?.description || "",
  });
  const params = useParams();
  const { id } = params;
  const [isPopupOpenDelete, setIsPopupOpenDelete] = useState(false);
  const handleOpenPopupDelete = () => setIsPopupOpenDelete(true);
  const handleClosePopupDelete = () => setIsPopupOpenDelete(false);
  const [showPopupDelete, setShowPopupDelete] = useState(false);
  const [isLoadingDelete, setIsLoadingDelete] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showPopup, setShowPopup] = useState(false);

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

  const handleInputColorChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValueColor(e.target.value);
  };

  const handleAddSizeVariantColor = () => {
    const trimmedValue = inputValueColor.trim();
    if (trimmedValue === "") return;

    setColorVariants((prev) => [...prev, trimmedValue]);
    setInputValueColor("");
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

  const handleRemoveColorVariant = (index: number) => {
    setColorVariants((prev) => prev.filter((_, i) => i !== index));
  };

  const handleRemoveSizeVariant = (index: number) => {
    setSizeVariants((prev) => prev.filter((_, i) => i !== index));
  };

  const handleDelete = async () => {
    setIsLoadingDelete(true);
    try {
      const response = await fetch(`/api/datamerchandise/delete?id=${id}`, {
        method: "DELETE",
      });

      if (response.ok) {
        setIsPopupOpenDelete(false);
        setShowPopupDelete(true);
      } else {
        console.error("Error:", await response.json());
      }
    } catch (error) {
      console.error("Error delete event:", error);
    } finally {
      setIsLoadingDelete(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const formData = new FormData();
      if (name) formData.append("name", name);
      if (price) formData.append("price", price);
      if (discount) formData.append("discount", discount);
      if (stock) formData.append("stock", stock);
      if (category) formData.append("category", category);
      if (dataToSend.description && typeof dataToSend.description !== "string") {
        const description = dataToSend.description as DeltaDescription;
        if ("ops" in description) {
          const jsonDeltaDescription = JSON.stringify(description.ops);
          formData.append("description", jsonDeltaDescription);
        }
      }
      images.forEach((file: any) => {
        formData.append("media", file);
      });
      formData.append("variants[colors]", colorVariants.join(", "));
      formData.append("variants[sizes]", sizeVariants.join(", "));

      const response = await fetch(`/api/datamerchandise/update?id=${id}`, {
        method: "PUT",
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

  useEffect(() => {
    if (dataToSend?.description) {
      try {
        const jsonContent = JSON.parse(detailMerchandise.information.description);
        setContent(jsonContent);
      } catch (error) {
        console.error("Error parsing content:", error);
        setContent("Konten tidak valid.");
      }
    }
  }, [detailMerchandise]);

  const handleChange = (value: string) => {
    setContent(value);
  };

  useEffect(() => {
    if (detailMerchandise) {
      // Konversi media menjadi format ImageFile[]
      const mediaFiles: ImageFile[] = detailMerchandise.media.map((media, index) => ({
        name: media.image_url?.split("/").pop() || `media-${index}`,
        preview: media.image_url || media.video_url || "",
        type: media.video_url ? "video/mp4" : "image/png",
      }));

      setImages(mediaFiles);
      setColorVariants(detailMerchandise.variants.colors || []);
      setSizeVariants(detailMerchandise.variants.sizes || []);
    }
  }, [detailMerchandise]);

  return (
    <>
      <section className="border rounded-xl px-6 py-7">
        <Link href={"/dashboard/merchandise"}>
          <div className="flex items-center gap-2 mb-6 text-black-2 font-medium text-xl">
            <ArrowBack />
            Edit Produk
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
                <input type="text" value={name} onChange={(e) => setname(e.target.value)} placeholder={detailMerchandise?.information?.name} className="text-black-2 border  rounded-xl px-4 py-3 outline-none placeholder:text-black-2 " />
              </div>

              <div className="w-full flex flex-col gap-1">
                <label className="text-black-2 font-medium">kategori Produk</label>
                <input
                  type="text"
                  value={category}
                  onChange={(e) => setcategory(e.target.value)}
                  placeholder={detailMerchandise?.information?.category?.name}
                  className="text-black-2 border  rounded-xl px-4 py-3 outline-none placeholder:text-black-2  "
                />
              </div>
            </div>

            {/* harga diskon stok */}
            <div className="flex gap-5 mt-5">
              <div className="w-full flex flex-col gap-1">
                <label className="text-black-2 font-medium">Harga Produk (Rp) </label>
                <input
                  type="text"
                  value={price}
                  onChange={(e) => setprice(e.target.value)}
                  placeholder={`${detailMerchandise?.information?.price.toString().toLocaleString()}`}
                  className="text-black-2 border  rounded-xl px-4 py-3 outline-none placeholder:text-black-2  "
                />
              </div>

              <div className="w-full flex flex-col gap-1">
                <label className="text-black-2 font-medium">Diskon % (Opsional)</label>
                <input
                  type="text"
                  value={discount}
                  onChange={(e) => setdiscount(e.target.value)}
                  placeholder={`${detailMerchandise?.information?.discount?.toString()}` || "0"}
                  className="text-black-2 border  rounded-xl px-4 py-3 outline-none placeholder:text-black-2  "
                />
              </div>

              <div className="w-full flex flex-col gap-1">
                <label className="text-black-2 font-medium">Stok Produk</label>
                <input
                  type="text"
                  value={stock}
                  onChange={(e) => setstock(e.target.value)}
                  placeholder={detailMerchandise?.information?.stock.toString()}
                  className="text-black-2 border  rounded-xl px-4 py-3 outline-none placeholder:text-black-2 "
                />
              </div>
            </div>

            {/* Deskripsi Event */}
            <div className="flex gap-5 mb-17 mt-5">
              <div className="flex flex-col w-full">
                <label className="text-black-2 font-medium mb-1">Deskripsi</label>
                <ReactQuill theme="snow" value={content} onChange={handleChange} className="w-full rounded-xl mt-1 outline-none" />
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
              {images?.map((file, index) => (
                <div key={index} className="relative w-32 h-32 rounded-lg overflow-hidden">
                  <button className="absolute top-1 left-1 border border-red-600 text-red-600 rounded-full w-5 h-5 flex items-center justify-center text-xs z-50" onClick={() => handleRemoveImage(index)}>
                    ✕
                  </button>

                  {file.type.startsWith("video/") ? <video src={file.preview} className="w-full h-full object-cover rounded-lg" controls /> : <img src={file.preview} alt={`Upload preview ${index}`} className="rounded-lg" />}
                </div>
              ))}
            </div>
          </div>

          {/* VARIASI PRODUK */}
          <div className="mt-5">
            <div className="text-black-2 font-semibold text-xl mb-5">3. Variasi Produk (Opsional)</div>
            <div className="flex gap-5">
              {/* ukuran */}
              <div className="flex flex-col gap-3 w-full">
                <div className="flex flex-col gap-1">
                  <label className="text-black-2 font-medium">Varian</label>
                  <input type="text" readOnly placeholder="Ukuran" className="text-black-2 border  rounded-xl px-4 py-3 outline-none placeholder:text-black-2" />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-black-2 font-medium">Nama Varian (Ukuran)</label>

                  <div className="flex gap-1 w-full">
                    <input type="text" placeholder="Masukkan Nama Varian Ukuran" className="text-black-2 border rounded-xl px-4 py-3 outline-none w-full" value={inputValue} onChange={handleInputChange} />

                    {inputValue.trim() !== "" && (
                      <button type="button" onClick={handleAddSizeVariant} className="px-4 py-2 bg-primary2 text-white rounded-xl w-fit">
                        Simpan
                      </button>
                    )}
                  </div>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {sizeVariants.map((size, index) => (
                      <div key={index} className="bg-black-2 text-white px-4 py-2 rounded-lg flex items-center gap-2">
                        {size}
                        <div onClick={() => handleRemoveSizeVariant(index)} className="text-white cursor-pointer">
                          <CancelCircleIcon />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* warna */}
              <div className="flex flex-col gap-3 w-full">
                <div className="flex flex-col gap-1">
                  <label className="text-black-2 font-medium">Varian</label>
                  <input type="text" readOnly placeholder="Warna" className="text-black-2 border  rounded-xl px-4 py-3 outline-none placeholder:text-black-2" />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-black-2 font-medium">Nama Varian (Warna)</label>
                  <div className="flex gap-1 w-full">
                    <input type="text" placeholder="Masukkan Nama Varian Ukuran" className="text-black-2 border rounded-xl px-4 py-3 outline-none w-full" value={inputValueColor} onChange={handleInputColorChange} />

                    {inputValueColor.trim() !== "" && (
                      <button type="button" onClick={handleAddSizeVariantColor} className="px-4 py-2 bg-primary2 text-white rounded-xl w-fit">
                        Simpan
                      </button>
                    )}
                  </div>
                </div>
                <div className="mt-2 flex flex-wrap gap-2">
                  {colorVariants.map((color, index) => (
                    <div key={index} className="bg-black-2 text-white px-4 py-2 rounded-lg flex items-center gap-2">
                      {color}
                      <div onClick={() => handleRemoveColorVariant(index)} className="text-white cursor-pointer">
                        <CancelCircleIcon />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* BUTTON */}
          <div className="flex justify-end gap-3 mt-6">
            <div className="bg-[#FF3B30] text-white px-6 py-2 text-center rounded-lg cursor-pointer" onClick={handleOpenPopupDelete}>
              Hapus
            </div>
            <Link href={"/dashboard/merchandise"}>
              <button className="border border-primary2 text-primary2 px-6 py-2 rounded-lg">Batal</button>
            </Link>
            <div className="bg-primary2 text-white px-6 py-2 rounded-lg">
              <button type="submit">{isLoading ? "Mengunggah..." : "Simpan"}</button>
            </div>
          </div>
        </form>
      </section>

      {isPopupOpenDelete && (
        <div className="fixed inset-0 flex items-center justify-center bg-black-2 bg-opacity-70 z-999999">
          <div className="bg-white p-8 rounded-2xl shadow-lg  ms-90 me-22">
            <div className="flex justify-end -mt-3 cursor-pointer" onClick={handleClosePopupDelete}>
              <Close />
            </div>
            <h1 className="text-black-2 font-medium text-xl text-center mt-3">
              Apakah anda yakin <br /> ingin menghapus Produk ini ?
            </h1>

            <div className="mt-6 flex justify-center gap-2">
              <button className="px-12 py-2 bg-red-600 text-white rounded-lg" onClick={handleDelete}>
                {isLoadingDelete ? `Menghapus` : `Ya, Hapus`}
              </button>
              <button className="px-12 py-2 border border-primary2 text-primary2 rounded-lg" onClick={handleClosePopupDelete}>
                Tidak
              </button>
            </div>
          </div>
        </div>
      )}

      {showPopupDelete && <AlertDeleteProduk />}
      {showPopup && <AlertUpdateSuccses />}
    </>
  );
};

export default EditProduk;
