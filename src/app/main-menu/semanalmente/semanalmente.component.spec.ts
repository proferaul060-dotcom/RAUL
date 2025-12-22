import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { HttpClientTestingModule } from '@angular/common/http/testing';

import { IGX_CARD_DIRECTIVES } from 'igniteui-angular';
import { SemanalmenteComponent } from './semanalmente.component';

describe('SemanalmenteComponent', () => {
  let component: SemanalmenteComponent;
  let fixture: ComponentFixture<SemanalmenteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SemanalmenteComponent, NoopAnimationsModule, FormsModule, ReactiveFormsModule, HttpClientTestingModule, IGX_CARD_DIRECTIVES]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SemanalmenteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
