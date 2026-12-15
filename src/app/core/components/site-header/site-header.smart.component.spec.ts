import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SiteHeaderSmartComponent } from './site-header.smart.component';

describe('SiteHeaderSmartComponent', () => {
  let component: SiteHeaderSmartComponent;
  let fixture: ComponentFixture<SiteHeaderSmartComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SiteHeaderSmartComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(SiteHeaderSmartComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
