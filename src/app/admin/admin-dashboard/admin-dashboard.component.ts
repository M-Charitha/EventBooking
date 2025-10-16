import { Component, ViewChild } from '@angular/core';

import { AdminSidebarComponent } from '../admin-sidebar/admin-sidebar.component';

@Component({

  selector: 'app-admin-dashboard',

  templateUrl: './admin-dashboard.component.html',

  styleUrls: ['./admin-dashboard.component.scss']

})

export class AdminDashboardComponent {

  sidebarOpen = true;

  toggleSidebar() {

    this.sidebarOpen = !this.sidebarOpen;

  }

  onFilterChange(filters: any) {

    // We broadcast using a simple custom event via window; the EventList listens to it.

    window.dispatchEvent(new CustomEvent('adminFiltersChanged', { detail: filters }));

  }

}
 