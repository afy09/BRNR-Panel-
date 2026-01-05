export interface DataSidebar {
  name: string;
  menuItems: MenuItems[];
}

export interface MenuItems {
  label: string;
  route: string;
  id: number;
  children: {
    id: number;
    label: string;
    route: string;
    MenuAccess: {
      id: number;
      menuId: number;
      roleId: number;
      isActive: boolean;
    };
  }[];
  MenuAccess: {
    id: number;
    menuId: number;
    roleId: number;
    isActive: boolean;
  }[];
  action: string;
}

export interface MenuToggle {
  totalData: number;
  totalPage: number;
  currentPage: number;
  data: MenuItems[];
}
