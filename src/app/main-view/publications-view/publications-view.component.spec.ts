import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { HttpClientTestingModule } from '@angular/common/http/testing';

import { IGX_INPUT_GROUP_DIRECTIVES, IgxIconButtonDirective, IgxIconComponent, IgxButtonDirective, IGX_CARD_DIRECTIVES } from 'igniteui-angular';
import { PublicationsViewComponent } from './publications-view.component';

describe('PublicationsViewComponent', () => {
  let component: PublicationsViewComponent;
  let fixture: ComponentFixture<PublicationsViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PublicationsViewComponent, NoopAnimationsModule, FormsModule, ReactiveFormsModule, HttpClientTestingModule, IGX_INPUT_GROUP_DIRECTIVES, IgxIconButtonDirective, IgxIconComponent, IgxButtonDirective, IGX_CARD_DIRECTIVES]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PublicationsViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
