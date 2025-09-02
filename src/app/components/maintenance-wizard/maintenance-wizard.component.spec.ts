import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MaintenanceWizardComponent } from './maintenance-wizard.component';

describe('MaintenanceWizardComponent', () => {
  let component: MaintenanceWizardComponent;
  let fixture: ComponentFixture<MaintenanceWizardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MaintenanceWizardComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MaintenanceWizardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
