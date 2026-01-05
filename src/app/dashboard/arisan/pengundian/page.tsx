import React from "react";
import DataPengundian from "@/components/Arisan/pengundian/data-pengundian";
import TablePengundian from "@/components/Arisan/pengundian/table-pengundian";

export default function page() {
  return (
    <section>
      <DataPengundian />
      <TablePengundian />
    </section>
  );
}
