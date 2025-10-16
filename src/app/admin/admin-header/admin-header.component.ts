import { Component, Output, EventEmitter } from '@angular/core';

@Component({

  selector: 'app-admin-header',

  templateUrl: './admin-header.component.html',

  styleUrls: ['./admin-header.component.scss']

})

export class AdminHeaderComponent {

  @Output() toggleSidebar = new EventEmitter<void>();

}
 