import { Component } from '@angular/core';
import { ServerStatusComponent } from './dashboard/server-status/server-status.component';
import { TicketsComponent } from './dashboard/tickets/tickets.component';
import { TrafficComponent } from './dashboard/traffic/traffic.component';
import { HeaderComponent } from "./header/header.component";
import { DachboardItemComponent } from "./dashboard/dachboard-item/dachboard-item.component";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ServerStatusComponent, TicketsComponent, TrafficComponent, HeaderComponent, DachboardItemComponent],
  templateUrl: './app.component.html',
})
export class AppComponent {
 

}
