import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IGX_CARD_DIRECTIVES } from 'igniteui-angular';

@Component({
  selector: 'app-home-view',
  imports: [IGX_CARD_DIRECTIVES, RouterLink],
  templateUrl: './home-view.component.html',
  styleUrls: ['./home-view.component.scss']
})
export class HomeViewComponent {}
