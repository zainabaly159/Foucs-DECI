import { Component, ChangeDetectionStrategy, inject, computed } from '@angular/core';
import { StoreStateService, AppView } from '../../services/store-state';
import { I18nService } from '../../services/i18n';

interface NavItem {
  view: AppView;
  label: string;
  icon: string;
  badge?: string;
}

@Component({
  selector: 'app-sidebar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  template: `
    <!-- Desktop Sidebar -->
    <aside class="hidden lg:flex flex-col w-64 border-r border-[#E5DFD3] rtl:border-r-0 rtl:border-l bg-[#F2EDE4] h-screen sticky top-0 z-30 transition-colors">
      <!-- Brand Logo -->
      <div class="p-6 border-b border-[#E5DFD3] flex items-center justify-between">
        <button (click)="navigate('dashboard')" class="flex items-center space-x-3 rtl:space-x-reverse text-start focus:outline-none cursor-pointer">
          <div class="w-10 h-10 rounded-2xl bg-[#8A9A5B] text-white flex items-center justify-center font-bold text-xl shadow-sm">
            <span class="material-icons text-xl">spa</span>
          </div>
          <div>
            <h1 class="font-bold text-[#3D3833] text-lg leading-tight tracking-tight">FocusHaven</h1>
            <p class="text-[11px] text-[#A69F96] font-medium">Study & Productivity</p>
          </div>
        </button>
      </div>

      <!-- User Stats Pill -->
      <div class="p-4 mx-4 my-3 bg-[#FDFBF9] rounded-2xl border border-[#E5DFD3] shadow-xs">
        <div class="flex items-center justify-between mb-2">
          <div class="flex items-center space-x-1.5 rtl:space-x-reverse text-[#D27D56] font-bold text-xs bg-[#D27D56]/10 px-2.5 py-1 rounded-xl border border-[#D27D56]/20">
            <span class="material-icons text-sm">local_fire_department</span>
            <span>{{ store.user().streak }} {{ i18n.t().streak }}</span>
          </div>
          <div class="flex items-center space-x-1.5 rtl:space-x-reverse text-[#8A9A5B] font-bold text-xs bg-[#8A9A5B]/10 px-2.5 py-1 rounded-xl border border-[#8A9A5B]/20">
            <span class="material-icons text-sm">stars</span>
            <span>{{ store.user().points }} {{ i18n.t().points }}</span>
          </div>
        </div>
        <div class="text-[11px] text-[#A69F96] flex justify-between items-center pt-1 border-t border-[#E5DFD3]">
          <span>{{ i18n.t().rank }}: <strong class="text-[#3D3833] font-semibold">{{ store.userRank() }}</strong></span>
        </div>
      </div>

      <!-- Navigation Menu -->
      <nav class="flex-1 px-4 space-y-1.5 overflow-y-auto py-2">
        @for (item of navItems(); track item.view) {
          <button
            (click)="navigate(item.view)"
            [class]="getItemClasses(item.view)"
            class="w-full flex items-center space-x-3 rtl:space-x-reverse px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 text-start cursor-pointer"
          >
            <span class="material-icons text-lg opacity-80">{{ item.icon }}</span>
            <span class="flex-1 text-[#3D3833]">{{ item.label }}</span>
            @if (item.badge) {
              <span class="px-2 py-0.5 text-[10px] font-bold rounded-full bg-[#8A9A5B] text-white shadow-xs">{{ item.badge }}</span>
            }
          </button>
        }
      </nav>

      <!-- User Profile Quick Card & Logout -->
      <div class="p-4 border-t border-[#E5DFD3]">
        <div class="flex items-center justify-between p-2.5 rounded-2xl bg-[#FDFBF9] border border-[#E5DFD3] hover:bg-[#EAE4D9] transition-colors">
          <button (click)="navigate('profile')" class="flex items-center space-x-2.5 rtl:space-x-reverse flex-1 text-start focus:outline-none cursor-pointer">
            <div class="w-9 h-9 rounded-full bg-[#E5DFD3] text-[#8A9A5B] flex items-center justify-center font-bold text-sm border-2 border-white shadow-xs">
              <span class="material-icons text-base">face</span>
            </div>
            <div class="overflow-hidden px-1">
              <p class="text-xs font-bold text-[#3D3833] truncate leading-tight">{{ store.user().name }}</p>
              <p class="text-[10px] text-[#A69F96] truncate">{{ store.user().email }}</p>
            </div>
          </button>
          <button
            (click)="store.logout()"
            [title]="i18n.t().signOut"
            class="p-1.5 text-[#A69F96] hover:text-[#D27D56] hover:bg-[#D27D56]/10 rounded-xl transition-colors cursor-pointer"
          >
            <span class="material-icons text-lg rtl:rotate-180">logout</span>
          </button>
        </div>
      </div>
    </aside>

    <!-- Mobile Top Bar & Drawer -->
    <div class="lg:hidden sticky top-0 z-40 bg-[#F2EDE4] border-b border-[#E5DFD3] px-4 py-3 flex items-center justify-between">
      <button (click)="navigate('dashboard')" class="flex items-center space-x-2 rtl:space-x-reverse text-start focus:outline-none">
        <div class="w-8 h-8 rounded-xl bg-[#8A9A5B] text-white flex items-center justify-center font-bold">
          <span class="material-icons text-lg">spa</span>
        </div>
        <span class="font-bold text-[#3D3833] text-base">FocusHaven</span>
      </button>

      <div class="flex items-center space-x-2 rtl:space-x-reverse">
        <div class="flex items-center space-x-1 rtl:space-x-reverse text-[#D27D56] font-bold text-xs bg-[#D27D56]/10 px-2 py-0.5 rounded-lg border border-[#D27D56]/20">
          <span class="material-icons text-xs">local_fire_department</span>
          <span>{{ store.user().streak }}d</span>
        </div>
        <div class="flex items-center space-x-1 rtl:space-x-reverse text-[#8A9A5B] font-bold text-xs bg-[#8A9A5B]/10 px-2 py-0.5 rounded-lg border border-[#8A9A5B]/20">
          <span class="material-icons text-xs">stars</span>
          <span>{{ store.user().points }}</span>
        </div>
        <button
          (click)="mobileOpen = !mobileOpen"
          class="p-1.5 rounded-xl text-[#3D3833] hover:bg-[#EAE4D9]"
        >
          <span class="material-icons">{{ mobileOpen ? 'close' : 'menu' }}</span>
        </button>
      </div>
    </div>

    <!-- Mobile Navigation Menu Overlay -->
    @if (mobileOpen) {
      <div class="lg:hidden fixed inset-0 top-14 bg-[#3D3833]/40 backdrop-blur-sm z-30 flex flex-col justify-between p-4 bg-[#F2EDE4] transition-all border-b border-[#E5DFD3]">
        <nav class="space-y-1.5 py-2">
          @for (item of navItems(); track item.view) {
            <button
              (click)="navigate(item.view); mobileOpen = false"
              [class]="getItemClasses(item.view)"
              class="w-full flex items-center space-x-3 rtl:space-x-reverse px-4 py-3 rounded-xl text-base font-medium text-start"
            >
              <span class="material-icons text-xl opacity-80">{{ item.icon }}</span>
              <span class="text-[#3D3833] font-medium">{{ item.label }}</span>
            </button>
          }
        </nav>
        <div class="pt-4 border-t border-[#E5DFD3] flex items-center justify-between">
          <span class="text-xs text-[#A69F96]">{{ i18n.t().loggedInAs }} {{ store.user().name }}</span>
          <button (click)="store.logout()" class="text-xs text-[#D27D56] font-bold flex items-center space-x-1 rtl:space-x-reverse">
            <span class="material-icons text-sm rtl:rotate-180">logout</span>
            <span>{{ i18n.t().signOut }}</span>
          </button>
        </div>
      </div>
    }
  `,
})
export class Sidebar {
  readonly store = inject(StoreStateService);
  readonly i18n = inject(I18nService);

  mobileOpen = false;

  readonly navItems = computed<NavItem[]>(() => [
    { view: 'dashboard', label: this.i18n.t().dashboard, icon: 'dashboard' },
    { view: 'tasks', label: this.i18n.t().tasks, icon: 'task_alt' },
    { view: 'focus', label: this.i18n.t().focus, icon: 'timer' },
    { view: 'store', label: this.i18n.t().store, icon: 'shopping_bag' },
    { view: 'community', label: this.i18n.t().community, icon: 'forum' },
    { view: 'ai', label: this.i18n.t().ai, icon: 'smart_toy', badge: 'AI' },
    { view: 'profile', label: this.i18n.t().profile, icon: 'person' },
    { view: 'settings', label: this.i18n.t().settings, icon: 'settings' },
    { view: 'support', label: this.i18n.t().support, icon: 'help_outline' },
  ]);

  navigate(view: AppView): void {
    this.store.setView(view);
  }

  getItemClasses(view: AppView): string {
    const isSelected = this.store.activeView() === view;
    if (isSelected) {
      return 'bg-[#E5DFD3] text-[#3D3833] font-bold shadow-2xs border border-[#D8D0C3]';
    }
    return 'text-[#4A443F] hover:bg-[#EAE4D9] hover:text-[#3D3833]';
  }
}
