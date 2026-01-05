export interface DataHakAkses {
  name: string;
  menuItems: {
    id: number;
    label: string;
    route: string;
    MenuAccess: {
      id: number;
      isActive: boolean;
      role: {
        name: string;
      };
    };
    children: {
      id: number;
      label: string;
      route: string;
      MenuAccess: {
        id: number;
        isActive: boolean;
        role: {
          name: string;
        };
      };
    };
  }[];
}
