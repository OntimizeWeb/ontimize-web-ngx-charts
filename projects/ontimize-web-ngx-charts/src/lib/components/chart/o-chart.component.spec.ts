import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { TranslateModule } from '@ngx-translate/core';
import { Injector } from '@angular/core';
import { APP_CONFIG, AppConfig, appConfigFactory, ONTIMIZE_PROVIDERS, OTranslateService, provideODateAdapter } from 'ontimize-web-ngx';

import { OChartComponent } from './o-chart.component';
import { OCHART_PROVIDERS } from '../../o-services';

describe('OChartComponent', () => {
  let component: OChartComponent;
  let fixture: ComponentFixture<OChartComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      imports: [
        OChartComponent,
        HttpClientTestingModule,
        NoopAnimationsModule,
        TranslateModule.forRoot()
      ],
      providers: [
        provideRouter([]),
        {
          provide: APP_CONFIG,
          useValue: {
            uuid: 'com.ontimize.web.test',
            title: 'Ontimize Web Testing',
            locale: 'en'
          }
        },
        { provide: AppConfig, useFactory: appConfigFactory, deps: [Injector] },
        ...ONTIMIZE_PROVIDERS,
        ...OCHART_PROVIDERS
      ]
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(OChartComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('getDateTickFormatter', () => {
    const date = new Date(2026, 2, 5);

    it('should format with Luxon tokens by default', () => {
      const format = component.getDateTickFormatter('dd/MM/yyyy');
      expect(format(date.getTime())).toBe('05/03/2026');
      expect(format(date)).toBe('05/03/2026');
      expect(format('2026-03-05')).toBe('05/03/2026');
    });

    it('should return an empty string when there is no date', () => {
      const format = component.getDateTickFormatter('dd/MM/yyyy');
      expect(format(undefined)).toBe('');
      expect(format(null)).toBe('');
      expect(format(new Date(Number.NaN))).toBe('');
    });

    it('should use the current language', () => {
      spyOn(TestBed.inject(OTranslateService), 'getCurrentLang').and.returnValue('es');
      expect(component.getDateTickFormatter('MMMM')(date)).toBe('marzo');
    });
  });
});

describe('OChartComponent with the moment date adapter', () => {
  it('should format with moment tokens', () => {
    TestBed.configureTestingModule({
      imports: [OChartComponent, HttpClientTestingModule, NoopAnimationsModule, TranslateModule.forRoot()],
      providers: [
        provideRouter([]),
        { provide: APP_CONFIG, useValue: { uuid: 'com.ontimize.web.test', title: 'Ontimize Web Testing', locale: 'en' } },
        { provide: AppConfig, useFactory: appConfigFactory, deps: [Injector] },
        ...ONTIMIZE_PROVIDERS,
        ...OCHART_PROVIDERS,
        provideODateAdapter('moment')
      ]
    });
    const component = TestBed.createComponent(OChartComponent).componentInstance;
    const format = component.getDateTickFormatter('DD/MM/YYYY');
    expect(format(new Date(2026, 2, 5))).toBe('05/03/2026');
    expect(format(new Date(2026, 2, 5).getTime())).toBe('05/03/2026');
    expect(format(undefined)).toBe('');
  });
});
