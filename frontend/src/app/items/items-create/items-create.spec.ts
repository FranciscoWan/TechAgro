import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ItemsCreateComponent } from './items-create';

describe('ItemsCreate', () => {
  let component: ItemsCreateComponent;
  let fixture: ComponentFixture<ItemsCreateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ItemsCreateComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ItemsCreateComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
