<script setup lang="ts">
import { ref, watch } from 'vue';
import { RouterLink, useRoute } from 'vue-router';
import logo from '../../assets/logo-main-LwTVr-oa.png';
import { sidebarMenu } from '../../constants/sidebar-menu';
import type { MenuItem } from '../../types/menu';
import MenuIcon from './MenuIcon.vue';

const route = useRoute();
const expandedMenuIds = ref<string[]>([]);

function isRouteActive(to?: string): boolean {
  return to !== undefined && (route.path === to || route.path.startsWith(`${to}/`));
}

function isSectionMenuActive(item: MenuItem): boolean {
  return item.children?.some((child) => isRouteActive(child.to)) ?? false;
}

function toggleSubmenu(menuId: string): void {
  expandedMenuIds.value = expandedMenuIds.value.includes(menuId)
    ? expandedMenuIds.value.filter((id) => id !== menuId)
    : [...expandedMenuIds.value, menuId];
}

watch(
  () => route.path,
  () => {
    const activeSubmenu = sidebarMenu
      .flatMap((section) => section.items)
      .find((item) => isSectionMenuActive(item));

    if (activeSubmenu && !expandedMenuIds.value.includes(activeSubmenu.id)) {
      expandedMenuIds.value = [...expandedMenuIds.value, activeSubmenu.id];
    }
  },
  { immediate: true },
);
</script>

<template>
  <aside class="sidebar">
    <header class="sidebar-header">
      <RouterLink to="/admisi/dashboard" class="brand" aria-label="Prana - Dashboard">
        <img :src="logo" alt="" class="brand-logo">
      </RouterLink>
      <span class="sidebar-indicator" aria-hidden="true">
        <svg viewBox="0 0 20 20" fill="none">
          <circle cx="10" cy="10" r="7.5" />
          <circle cx="10" cy="10" r="1.5" />
        </svg>
      </span>
    </header>

    <nav class="sidebar-navigation" aria-label="Navigasi utama">
      <section v-for="section in sidebarMenu" :key="section.id" class="menu-section">
        <h2>{{ section.title }}</h2>
        <ul>
          <li v-for="item in section.items" :key="item.id">
            <button
              v-if="item.children?.length"
              :id="`${item.id}-toggle`"
              type="button"
              class="menu-link submenu-toggle"
              :class="{ 'is-active': isSectionMenuActive(item) }"
              :aria-expanded="expandedMenuIds.includes(item.id)"
              :aria-controls="`${item.id}-submenu`"
              @click="toggleSubmenu(item.id)"
            >
              <MenuIcon :name="item.icon" />
              <span>{{ item.title }}</span>
              <svg class="menu-chevron" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path d="m7 4 6 6-6 6" />
              </svg>
            </button>
            <RouterLink
              v-else-if="item.to"
              :to="item.to"
              class="menu-link"
              :class="{ 'is-active': isRouteActive(item.to) }"
            >
              <MenuIcon :name="item.icon" />
              <span>{{ item.title }}</span>
            </RouterLink>

            <ul
              v-if="item.children?.length && expandedMenuIds.includes(item.id)"
              :id="`${item.id}-submenu`"
              class="submenu"
            >
              <li v-for="child in item.children" :key="child.id">
                <RouterLink
                  v-if="child.to"
                  :to="child.to"
                  class="menu-link submenu-link"
                  :class="{ 'is-active': isRouteActive(child.to) }"
                >
                  <span>{{ child.title }}</span>
                </RouterLink>
              </li>
            </ul>
          </li>
        </ul>
      </section>
    </nav>
  </aside>
</template>

<style scoped>
.sidebar {
  box-sizing: border-box;
  display: flex;
  width: 260px;
  height: 100vh;
  flex: 0 0 260px;
  flex-direction: column;
  overflow-y: auto;
  border-right: 1px solid #eeeef1;
  background: #fff;
  color: #4c4b5b;
  font-family: Arial, Helvetica, sans-serif;
}

.sidebar-header {
  display: flex;
  height: 76px;
  flex: 0 0 76px;
  align-items: center;
  justify-content: space-between;
  padding: 0 17px 0 23px;
}

.brand {
  display: flex;
  align-items: center;
  color: #37383a;
  text-decoration: none;
}

.brand-logo {
  display: block;
  width: 8em;
  height: auto;
}

.sidebar-indicator {
  width: 20px;
  height: 20px;
  color: #403d50;
}

.sidebar-indicator svg {
  display: block;
  width: 100%;
  height: 100%;
  stroke: currentColor;
  stroke-width: 1.7;
}

.sidebar-navigation {
  padding: 4px 13px 18px 24px;
}

.menu-section + .menu-section {
  margin-top: 17px;
}

.menu-section h2 {
  margin: 7px 0 12px;
  color: #777682;
  font-size: 13px;
  font-weight: 500;
  line-height: 18px;
}

.menu-section ul {
  display: flex;
  flex-direction: column;
  gap: 1px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.menu-link {
  box-sizing: border-box;
  display: flex;
  width: 100%;
  min-height: 43px;
  align-items: center;
  gap: 11px;
  border: 0;
  border-radius: 5px;
  background: transparent;
  color: #4d4c5c;
  font: inherit;
  font-size: 14px;
  line-height: 20px;
  text-align: left;
  text-decoration: none;
  cursor: pointer;
  transition: background-color 120ms ease, color 120ms ease;
}

.menu-link:hover {
  background: #f5f6f8;
  color: #29283a;
}

.menu-link.is-active {
  background: #f5f6f8;
  color: #29283a;
  font-weight: 600;
}

.menu-chevron {
  width: 18px;
  height: 18px;
  margin-left: auto;
  stroke: currentColor;
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
  transition: transform 120ms ease;
}

.submenu-toggle[aria-expanded='true'] .menu-chevron {
  transform: rotate(90deg);
}

.submenu {
  margin-left: 30px !important;
  padding-left: 10px !important;
  border-left: 1px solid #eeeef1;
}

.submenu-link {
  min-height: 38px;
  font-size: 13px;
}

@media (min-width: 768px) {
  .sidebar {
    position: fixed;
    inset: 0 auto 0 0;
    z-index: 20;
  }
}

@media (max-width: 767px) {
  .sidebar {
    width: 100%;
    height: auto;
    flex-basis: 100%;
    max-height: 55vh;
    border-right: 0;
    border-bottom: 1px solid #eeeef1;
  }

  .sidebar-navigation {
    padding-right: 20px;
  }
}
</style>
