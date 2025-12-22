import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { IGX_INPUT_GROUP_DIRECTIVES, IgxButtonDirective } from 'igniteui-angular';

@Component({
  selector: 'app-profile-registration-view',
  imports: [IGX_INPUT_GROUP_DIRECTIVES, IgxButtonDirective, FormsModule, RouterLink],
  templateUrl: './profile-registration-view.component.html',
  styleUrls: ['./profile-registration-view.component.scss']
})
export class ProfileRegistrationViewComponent {
  public value?: string;
  public value1?: string;
  public value2?: string;
  public value3?: string;
}
