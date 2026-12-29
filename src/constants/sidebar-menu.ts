import type { MenuSection } from '../types/menu';

export const sidebarMenu: MenuSection[] = [
  {
    id: 'admisi',
    title: 'ADMISI',
    items: [
      { id: 'admisi-dashboard', title: 'Dashboard', icon: 'home', to: '/dashboard' },
      { id: 'antrean', title: 'Antrean', icon: 'list', to: '/antrean' },
      {
        id: 'manajemen-antrean',
        title: 'Manajemen Antrean',
        icon: 'queue',
        children: [
          { id: 'daftar-antrean', title: 'Daftar Antrean', icon: 'list', to: '/manajemen-antrean/daftar' },
          { id: 'riwayat-antrean', title: 'Riwayat Antrean', icon: 'list', to: '/manajemen-antrean/riwayat' },
        ],
      },
      { id: 'admisi-jadwal-dokter', title: 'Jadwal Dokter', icon: 'calendar', to: '/jadwal-dokter' },
    ],
  },
  {
    id: 'dokter',
    title: 'DOKTER',
    items: [
      { id: 'dokter-dashboard', title: 'Dashboard', icon: 'home', to: '/dashboard' },
      { id: 'jadwal-booking', title: 'Jadwal Booking', icon: 'calendar-check', to: '/jadwal-booking' },
      { id: 'dokter-jadwal-dokter', title: 'Jadwal Dokter', icon: 'calendar', to: '/jadwal-dokter' },
      { id: 'statistik-pasien', title: 'Statistik Pasien', icon: 'chart', to: '/statistik-pasien' },
    ],
  },
  {
    id: 'laboratorium',
    title: 'LABORATORIUM',
    items: [
      { id: 'laboratorium-dashboard', title: 'Dashboard', icon: 'home', to: '/dashboard' },
    ],
  },
];
