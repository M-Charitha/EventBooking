import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { FormsModule } from '@angular/forms';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { AppComponent } from './app.component';
import { LoginComponent } from './components/login/login.component';
import { RegisterComponent } from './components/register/register.component';
import { AdminDashboardComponent } from './admin/admin-dashboard/admin-dashboard.component';
import { JwtInterceptor } from './services/jwt.interceptor';
import { AuthService } from 'src/app/services/auth.service';
import { UserDashboardComponent } from './components/user-dashboard/user-dashboard.component';
import { EventDetailComponent } from './components/event-detail/event-detail.component';
import { BookingHistoryComponent } from './components/booking-history/booking-history.component';
import { EventCardComponent } from './shared/event-card/event-card.component';
import { CalendarViewComponent } from './components/calender-view/calender-view.component';
import { SortByPipe } from './pipes/sort-by.pipe';
import { AdminLoginComponent } from './admin/admin-login/admin-login.component';
import { EventFormComponent } from './admin/event-form/event-form.component';
import { EventListComponent } from './admin/event-list/event-list.component';
import { EventAnalysisComponent } from './admin/eventAnalysis/eventanalysis.component';
import { NgChartsModule } from 'ng2-charts';



@NgModule({

  declarations: [
    AppComponent,
    LoginComponent,
    RegisterComponent,
    AdminDashboardComponent,
     UserDashboardComponent,
     EventDetailComponent,
     BookingHistoryComponent,
     EventCardComponent,
     CalendarViewComponent,
     SortByPipe,
     AdminLoginComponent,
     EventFormComponent,
     EventListComponent,
     EventAnalysisComponent,
    

  ],

  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    FormsModule,
    HttpClientModule,
    NgChartsModule,
   

  ],

  providers: [
    AuthService,
    { provide: HTTP_INTERCEPTORS, useClass: JwtInterceptor, multi: true }
  ],

  bootstrap: [AppComponent]
})

export class AppModule { }
 