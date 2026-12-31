import { ComponentFixture, TestBed } from '@angular/core/testing';
import { StatsDumbComponent } from './stats.dumb.component';

describe('StatsDumbComponent', () => {
  let component: StatsDumbComponent;
  let fixture: ComponentFixture<StatsDumbComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StatsDumbComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(StatsDumbComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
