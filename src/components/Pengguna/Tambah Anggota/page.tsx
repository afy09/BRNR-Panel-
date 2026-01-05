"use client";

import React from "react";
import Tambah from "./tambah";
import TableTambah from "./table-tambah";

const TambahAnggota = ({ dataAnggotaActivate }: { dataAnggotaActivate: any }) => {
  return (
    <div>
      <Tambah />
      <TableTambah dataAnggotaActivate={dataAnggotaActivate} />
    </div>
  );
};

export default TambahAnggota;
