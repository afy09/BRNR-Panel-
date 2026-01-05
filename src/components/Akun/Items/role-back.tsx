"use client";
import { useAdmin } from "@/app/context/dataadmin/store";
import NoDataImage from "@/components/no-data/noDataImage";
import React, { useState } from "react";

interface ToggleStates {
  Administrator: boolean;
  SuperAdmin: boolean;
  Admin: boolean;
  AdminKepengurusan: boolean;
  Keuangan: boolean;
  AdminPPOB: boolean;
}

export default function RoleBack({ dataRoleSidebar }: { dataRoleSidebar: any[] }) {
  const { dataAdmin } = useAdmin();
  const [toggleStates, setToggleStates] = useState<{
    [key: string]: ToggleStates;
  }>(
    dataRoleSidebar.reduce(
      (acc, menuGroup) => {
        acc[menuGroup.id] = {
          Administrator: menuGroup.MenuAccess.some((access: any) => access.role.name === "Administrator" && access.isActive),
          SuperAdmin: menuGroup.MenuAccess.some((access: any) => access.role.name === "Super Admin" && access.isActive),
          Admin: menuGroup.MenuAccess.some((access: any) => access.role.name === "Admin" && access.isActive),
          AdminKepengurusan: menuGroup.MenuAccess.some((access: any) => access.role.name === "Admin Kepengurusan" && access.isActive),
          Keuangan: menuGroup.MenuAccess.some((access: any) => access.role.name === "Keuangan" && access.isActive),

          AdminPPOB: menuGroup.MenuAccess.some((access: any) => access.role.name === "Admin PPOB" && access.isActive),
        };
        return acc;
      },
      {} as { [key: string]: ToggleStates }
    )
  );

  const sendToggleStateToBackend = async (menuAccessId: number, isActive: boolean) => {
    try {
      const response = await fetch(`/api/Sidebar/update?menuAccessId=${menuAccessId}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          isActive,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to update toggle state");
      }
    } catch (error) {
      console.error("Error sending toggle state to backend:", error);
      alert("An error occurred while updating the toggle state. Please try again.");
    }
  };

  const handleToggle = (menuAccessId: number, role: keyof ToggleStates) => {
    const menuId = dataRoleSidebar.find((menu) => menu.MenuAccess.some((access: any) => access.id === menuAccessId))?.id;

    if (!menuId) return;

    const updatedState = !toggleStates[menuId][role];
    setToggleStates((prevState) => ({
      ...prevState,
      [menuId]: {
        ...prevState[menuId],
        [role]: updatedState,
      },
    }));
    sendToggleStateToBackend(menuAccessId, updatedState);
  };

  return (
    <div className="w-full mt-5">
      {dataRoleSidebar && dataRoleSidebar.length > 0 ? (
        <table className="w-full">
          <thead className="bg-[#E6EEE9] text-[#252525] font-light text-[14px] rounded-lg">
            <tr>
              <th className="font-normal p-3">Nama Menu</th>
              {dataAdmin.role.name === "Administrator" && <th className="font-normal p-3">Nama URL</th>}
              {dataAdmin.role.name !== "Super Admin" && <th className="font-normal p-3">Administrator</th>}
              {dataAdmin.role.name !== "Super Admin" && <th className="font-normal p-3">Super Admin</th>}
              <th className="font-normal p-3">Admin</th>
              <th className="font-normal p-3">Admin Kepengurusan</th>
              <th className="font-normal p-3">Keuangan</th>
              <th className="font-normal p-3">Admin PPOB</th>
            </tr>
          </thead>
          <tbody>
            {dataRoleSidebar.map((menuGroup) => (
              <tr key={menuGroup?.id} className="text-center text-black-2 text-[13px] border">
                <td className="p-3 capitalize">{menuGroup?.label}</td>
                {dataAdmin.role.name === "Administrator" && <td className="p-3">{menuGroup?.route && menuGroup.route !== "" ? menuGroup.route : menuGroup?.children?.[0]?.route || "-"}</td>}

                {dataAdmin.role.name !== "Super Admin" && (
                  <td key="Administrator" className="p-3">
                    <div
                      className={`relative inline-block w-10 h-6 cursor-pointer rounded-full ${toggleStates[menuGroup.id]?.Administrator ? "bg-green-500" : "bg-gray-300"}`}
                      onClick={() => handleToggle(menuGroup.MenuAccess.find((access: any) => access.role.name === "Administrator")?.id, "Administrator")}>
                      <div className={`absolute top-1 left-1 h-4 w-4 rounded-full bg-white transition-transform ${toggleStates[menuGroup.id]?.Administrator ? "translate-x-4" : "translate-x-0"}`}></div>
                    </div>
                  </td>
                )}
                {dataAdmin.role.name !== "Super Admin" && (
                  <td key="SuperAdmin" className="p-3">
                    <div
                      className={`relative inline-block w-10 h-6 cursor-pointer rounded-full ${toggleStates[menuGroup.id]?.SuperAdmin ? "bg-green-500" : "bg-gray-300"}`}
                      onClick={() => handleToggle(menuGroup.MenuAccess.find((access: any) => access.role.name === "Super Admin")?.id, "SuperAdmin")}>
                      <div className={`absolute top-1 left-1 h-4 w-4 rounded-full bg-white transition-transform ${toggleStates[menuGroup.id]?.SuperAdmin ? "translate-x-4" : "translate-x-0"}`}></div>
                    </div>
                  </td>
                )}
                <td key="Admin" className="p-3">
                  <div
                    className={`relative inline-block w-10 h-6 cursor-pointer rounded-full ${toggleStates[menuGroup.id]?.Admin ? "bg-green-500" : "bg-gray-300"}`}
                    onClick={() => handleToggle(menuGroup.MenuAccess.find((access: any) => access.role.name === "Admin")?.id, "Admin")}>
                    <div className={`absolute top-1 left-1 h-4 w-4 rounded-full bg-white transition-transform ${toggleStates[menuGroup.id]?.Admin ? "translate-x-4" : "translate-x-0"}`}></div>
                  </div>
                </td>

                <td key="AdminKepengurusan" className="p-3">
                  <div
                    className={`relative inline-block w-10 h-6 cursor-pointer rounded-full ${toggleStates[menuGroup.id]?.AdminKepengurusan ? "bg-green-500" : "bg-gray-300"}`}
                    onClick={() => handleToggle(menuGroup.MenuAccess.find((access: any) => access.role.name === "Admin Kepengurusan")?.id, "AdminKepengurusan")}>
                    <div className={`absolute top-1 left-1 h-4 w-4 rounded-full bg-white transition-transform ${toggleStates[menuGroup.id]?.AdminKepengurusan ? "translate-x-4" : "translate-x-0"}`}></div>
                  </div>
                </td>

                <td key="Keuangan" className="p-3">
                  <div
                    className={`relative inline-block w-10 h-6 cursor-pointer rounded-full ${toggleStates[menuGroup.id]?.Keuangan ? "bg-green-500" : "bg-gray-300"}`}
                    onClick={() => handleToggle(menuGroup.MenuAccess.find((access: any) => access.role.name === "Keuangan")?.id, "Keuangan")}>
                    <div className={`absolute top-1 left-1 h-4 w-4 rounded-full bg-white transition-transform ${toggleStates[menuGroup.id]?.Keuangan ? "translate-x-4" : "translate-x-0"}`}></div>
                  </div>
                </td>

                <td key="Admin PPOB" className="p-3">
                  <div
                    className={`relative inline-block w-10 h-6 cursor-pointer rounded-full ${toggleStates[menuGroup.id]?.AdminPPOB ? "bg-green-500" : "bg-gray-300"}`}
                    onClick={() => handleToggle(menuGroup.MenuAccess.find((access: any) => access.role.name === "Admin PPOB")?.id, "AdminPPOB")}>
                    <div className={`absolute top-1 left-1 h-4 w-4 rounded-full bg-white transition-transform ${toggleStates[menuGroup.id]?.AdminPPOB ? "translate-x-4" : "translate-x-0"}`}></div>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <div>
          <NoDataImage />
        </div>
      )}
    </div>
  );
}
