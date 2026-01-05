import React from "react";
import DataPesertaArisan from "@/components/Arisan/datapeserta/data-peserta";
import TablePesertaArisan from "@/components/Arisan/datapeserta/table-peserta";

export default function page() {
  return (
    <section>
      <DataPesertaArisan />
      <TablePesertaArisan />
    </section>
  );
}
