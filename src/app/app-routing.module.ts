import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { RegisterComponent } from './components/register/register.component';
import { UserDashboardComponent } from './components/user-dashboard/user-dashboard.component';
import { EventDetailComponent } from './components/event-detail/event-detail.component';
import { CalendarViewComponent } from './components/calender-view/calender-view.component';
import { BookingHistoryComponent } from './components/booking-history/booking-history.component';
import { authGuard } from './services/auth.guard';
import { AdminLoginComponent } from './admin/admin-login/admin-login.component';
import { AdminDashboardComponent } from './admin/admin-dashboard/admin-dashboard.component';
import { adminGuard } from './services/admin.guard';
import { EventListComponent } from './admin/event-list/event-list.component';
import { EventFormComponent } from './admin/event-form/event-form.component';
import { EventanalysisComponent } from './admin/eventAnalysis/eventanalysis.component';

 const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'dashboard', component: UserDashboardComponent, canActivate: [authGuard] },
  { path: 'event/:id', component: EventDetailComponent, canActivate: [authGuard] },
  { path: 'calendar', component: CalendarViewComponent, canActivate: [authGuard] },
  { path: 'booking-history', component: BookingHistoryComponent, canActivate: [authGuard] },

  { path:'admin-login',component:AdminLoginComponent, canActivate: [adminGuard]},
  { path: 'admin-dashboard', component: AdminDashboardComponent,canActivate: [adminGuard], children: [
     { path: '', redirectTo: 'events', pathMatch: 'full' },
     { path: 'events', component: EventListComponent },
     { path: 'events/new', component: EventFormComponent },
     { path: 'events/:id/edit', component: EventFormComponent },
     { path: 'analytics', component: EventanalysisComponent }
  ]
  }
     { path: '**', redirectTo: '/login' } // keep this LAST
];

@NgModule({
 imports: [RouterModule.forRoot(routes)],
 exports: [RouterModule]
})
export class AppRoutingModule { }
