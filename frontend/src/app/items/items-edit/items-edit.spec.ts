import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ItemsEditComponent } from './items-edit';

describe('ItemsEdit', () => {
  let component: ItemsEditComponent;
  let fixture: ComponentFixture<ItemsEditComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ItemsEditComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ItemsEditComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
