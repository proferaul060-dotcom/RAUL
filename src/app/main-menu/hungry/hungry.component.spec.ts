import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';

import { IGX_NAVBAR_DIRECTIVES, IgxIconButtonDirective, IgxIconComponent, IGX_SELECT_DIRECTIVES, IGX_INPUT_GROUP_DIRECTIVES, IGX_CARD_DIRECTIVES, IgcFormsModule, IgxButtonDirective } from 'igniteui-angular';
import { HungryComponent } from './hungry.component';

describe('HungryComponent', () => {
  let component: HungryComponent;
  let fixture: ComponentFixture<HungryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HungryComponent, NoopAnimationsModule, FormsModule, ReactiveFormsModule, IGX_NAVBAR_DIRECTIVES, IgxIconButtonDirective, IgxIconComponent, IGX_SELECT_DIRECTIVES, IGX_INPUT_GROUP_DIRECTIVES, IGX_CARD_DIRECTIVES, IgcFormsModule, IgxButtonDirective]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HungryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
