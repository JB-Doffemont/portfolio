import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HeroDumbComponent } from './hero.dumb.component';

describe('HeroDumbComponent', () => {
  let component: HeroDumbComponent;
  let fixture: ComponentFixture<HeroDumbComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HeroDumbComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(HeroDumbComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
