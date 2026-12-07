import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { IonicModule } from '@ionic/angular/lazy';
import { DashboardPage } from './dashboard.page';

describe('DashboardPage', () => {
  let fixture: ComponentFixture<DashboardPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DashboardPage],
      imports: [IonicModule.forRoot()],
      providers: [provideRouter([])],
    }).compileComponents();
    fixture = TestBed.createComponent(DashboardPage);
  });

  it('creates the dashboard and starts loading the user', () => {
    const dashboard = fixture.componentInstance;
    const loadUser = spyOn(dashboard, 'SupaBaseGet');
    spyOn(dashboard, 'ngAfterViewInit');
    fixture.detectChanges();
    expect(dashboard).toBeTruthy();
    expect(loadUser).toHaveBeenCalledTimes(1);
  });
});
