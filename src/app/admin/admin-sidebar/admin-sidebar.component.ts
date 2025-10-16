import { Component, Output, EventEmitter } from '@angular/core';

@Component({

  selector: 'app-admin-sidebar',

  templateUrl: './admin-sidebar.component.html',

  styleUrls: ['./admin-sidebar.component.scss']

})

export class AdminSidebarComponent {

  @Output() filterChanged = new EventEmitter<any>();

  filters = {

    status: '',

    q: '',

    from: '',

    to: ''

  };

  apply() {

    this.filterChanged.emit(this.filters);

  }

  clear() {

    this.filters = { status: '', q: '', from: '', to: '' };

    this.apply();

  }

}
 