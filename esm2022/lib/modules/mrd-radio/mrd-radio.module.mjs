import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MrdRadioGroupComponent } from './components/mrd-radio-group/mrd-radio-group.component';
import { MrdRadioButtonComponent } from './components/mrd-radio-button/mrd-radio-button.component';
import * as i0 from "@angular/core";
/**
 * Dieses Modul stellt die Mrd-Radio-Buttons zur Verfügung.
 *
 * @export MrdRadioGroupComponent, MrdRadioButtonComponent
 * @class MrdRadioModule
 */
export class MrdRadioModule {
    /** @nocollapse */ static ɵfac = function MrdRadioModule_Factory(t) { return new (t || MrdRadioModule)(); };
    /** @nocollapse */ static ɵmod = /** @pureOrBreakMyCode */ i0.ɵɵdefineNgModule({ type: MrdRadioModule });
    /** @nocollapse */ static ɵinj = /** @pureOrBreakMyCode */ i0.ɵɵdefineInjector({ imports: [CommonModule] });
}
(function () { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(MrdRadioModule, [{
        type: NgModule,
        args: [{
                declarations: [MrdRadioGroupComponent, MrdRadioButtonComponent],
                imports: [CommonModule],
                exports: [MrdRadioGroupComponent, MrdRadioButtonComponent]
            }]
    }], null, null); })();
(function () { (typeof ngJitMode === "undefined" || ngJitMode) && i0.ɵɵsetNgModuleScope(MrdRadioModule, { declarations: [MrdRadioGroupComponent, MrdRadioButtonComponent], imports: [CommonModule], exports: [MrdRadioGroupComponent, MrdRadioButtonComponent] }); })();
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibXJkLXJhZGlvLm1vZHVsZS5qcyIsInNvdXJjZVJvb3QiOiIiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uLy4uLy4uL3Byb2plY3RzL21yZC1jb3JlLXVpL3NyYy9saWIvbW9kdWxlcy9tcmQtcmFkaW8vbXJkLXJhZGlvLm1vZHVsZS50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQSxPQUFPLEVBQUUsUUFBUSxFQUFFLE1BQU0sZUFBZSxDQUFDO0FBQ3pDLE9BQU8sRUFBRSxZQUFZLEVBQUUsTUFBTSxpQkFBaUIsQ0FBQztBQUMvQyxPQUFPLEVBQUUsc0JBQXNCLEVBQUUsTUFBTSx3REFBd0QsQ0FBQztBQUNoRyxPQUFPLEVBQUUsdUJBQXVCLEVBQUUsTUFBTSwwREFBMEQsQ0FBQzs7QUFFbkc7Ozs7O0dBS0c7QUFNSCxNQUFNLE9BQU8sY0FBYzsyRkFBZCxjQUFjOzJGQUFkLGNBQWM7K0ZBSGYsWUFBWTs7dUZBR1gsY0FBYztjQUwxQixRQUFRO2VBQUM7Z0JBQ1IsWUFBWSxFQUFFLENBQUMsc0JBQXNCLEVBQUUsdUJBQXVCLENBQUM7Z0JBQy9ELE9BQU8sRUFBRSxDQUFDLFlBQVksQ0FBQztnQkFDdkIsT0FBTyxFQUFFLENBQUMsc0JBQXNCLEVBQUUsdUJBQXVCLENBQUM7YUFDM0Q7O3dGQUNZLGNBQWMsbUJBSlYsc0JBQXNCLEVBQUUsdUJBQXVCLGFBQ3BELFlBQVksYUFDWixzQkFBc0IsRUFBRSx1QkFBdUIiLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgeyBOZ01vZHVsZSB9IGZyb20gJ0Bhbmd1bGFyL2NvcmUnO1xyXG5pbXBvcnQgeyBDb21tb25Nb2R1bGUgfSBmcm9tICdAYW5ndWxhci9jb21tb24nO1xyXG5pbXBvcnQgeyBNcmRSYWRpb0dyb3VwQ29tcG9uZW50IH0gZnJvbSAnLi9jb21wb25lbnRzL21yZC1yYWRpby1ncm91cC9tcmQtcmFkaW8tZ3JvdXAuY29tcG9uZW50JztcclxuaW1wb3J0IHsgTXJkUmFkaW9CdXR0b25Db21wb25lbnQgfSBmcm9tICcuL2NvbXBvbmVudHMvbXJkLXJhZGlvLWJ1dHRvbi9tcmQtcmFkaW8tYnV0dG9uLmNvbXBvbmVudCc7XHJcblxyXG4vKipcclxuICogRGllc2VzIE1vZHVsIHN0ZWxsdCBkaWUgTXJkLVJhZGlvLUJ1dHRvbnMgenVyIFZlcmbDvGd1bmcuXHJcbiAqXHJcbiAqIEBleHBvcnQgTXJkUmFkaW9Hcm91cENvbXBvbmVudCwgTXJkUmFkaW9CdXR0b25Db21wb25lbnRcclxuICogQGNsYXNzIE1yZFJhZGlvTW9kdWxlXHJcbiAqL1xyXG5ATmdNb2R1bGUoe1xyXG4gIGRlY2xhcmF0aW9uczogW01yZFJhZGlvR3JvdXBDb21wb25lbnQsIE1yZFJhZGlvQnV0dG9uQ29tcG9uZW50XSxcclxuICBpbXBvcnRzOiBbQ29tbW9uTW9kdWxlXSxcclxuICBleHBvcnRzOiBbTXJkUmFkaW9Hcm91cENvbXBvbmVudCwgTXJkUmFkaW9CdXR0b25Db21wb25lbnRdXHJcbn0pXHJcbmV4cG9ydCBjbGFzcyBNcmRSYWRpb01vZHVsZSB7IH1cclxuIl19