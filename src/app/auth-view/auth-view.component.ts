import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { IGX_INPUT_GROUP_DIRECTIVES, IgxButtonDirective, IgxCheckboxComponent, IgxIconButtonDirective, IgxIconComponent } from 'igniteui-angular';

@Component({
  selector: 'app-auth-view',
  imports: [IGX_INPUT_GROUP_DIRECTIVES, IgxIconButtonDirective, IgxCheckboxComponent, IgxButtonDirective, IgxIconComponent, FormsModule, RouterLink],
  templateUrl: './auth-view.component.html',
  styleUrls: ['./auth-view.component.scss']
})
export class AuthViewComponent {
  public value?: string;
  public value1?: string;
  public checked = false;
}
