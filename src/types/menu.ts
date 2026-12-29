export type MenuIcon =
  | 'home'
  | 'list'
  | 'queue'
  | 'calendar'
  | 'calendar-check'
  | 'chart';

export interface MenuItem {
  id: string;
  title: string;
  icon: MenuIcon;
  to?: string;
  children?: MenuItem[];
}

export interface MenuSection {
  id: string;
  title: string;
  items: MenuItem[];
}
