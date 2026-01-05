import React from "react";
import ChartForum from "./chart-forum";
import ValidForum from "./verif-forum";
import TableForum from "./table-forum";

const Forum = ({ dataForum, current_page, total_page, dataCategory }: { dataForum: any[]; current_page: string; total_page: string; dataCategory: any[] }) => {
  return (
    <div className="">
      <ChartForum />
      <ValidForum />
      <TableForum dataForum={dataForum} current_page={current_page} total_page={total_page} dataCategory={dataCategory} />
    </div>
  );
};

export default Forum;
