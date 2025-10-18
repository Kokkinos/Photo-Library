import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { PhotoStream } from './photo-stream';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { By } from '@angular/platform-browser';

fdescribe('PhotoStreamComponent', () => {
  let component: PhotoStream;
  let fixture: ComponentFixture<PhotoStream>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PhotoStream, MatCardModule, MatIconModule]
    }).compileComponents();

    fixture = TestBed.createComponent(PhotoStream);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should render initial photos', () => {
    expect(component.photos().length).toBeGreaterThan(0);
    const cards = fixture.debugElement.queryAll(By.css('mat-card'));
    expect(cards.length).toBe(component.photos().length);
  });

  it('should display heart icon for favorite photos', () => {
    component.photos()[0].isFavorite = true;
    fixture.detectChanges();
    const icon = fixture.debugElement.query(By.css('mat-icon'));
    expect(icon).toBeTruthy();
  });

  it('should toggle favorite on click', () => {
    const firstPhoto = component.photos()[0];
    component.onClick(firstPhoto);
    expect(firstPhoto.isFavorite).toBeTrue();
  });
});
