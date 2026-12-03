import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MrdVirtualScrollComponent } from './components/mrd-virtual-scroll/mrd-virtual-scroll.component';
import { MrdVirtualScrollItemDirective } from './common/directive/mrd-virtual-scroll-item.directive';
import * as i0 from "@angular/core";
export class MrdVirtualScrollModule {
    /** @nocollapse */ static ɵfac = function MrdVirtualScrollModule_Factory(t) { return new (t || MrdVirtualScrollModule)(); };
    /** @nocollapse */ static ɵmod = /** @pureOrBreakMyCode */ i0.ɵɵdefineNgModule({ type: MrdVirtualScrollModule });
    /** @nocollapse */ static ɵinj = /** @pureOrBreakMyCode */ i0.ɵɵdefineInjector({ imports: [CommonModule] });
}
(function () { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(MrdVirtualScrollModule, [{
        type: NgModule,
        args: [{
                declarations: [
                    MrdVirtualScrollComponent,
                    MrdVirtualScrollItemDirective
                ],
                imports: [
                    CommonModule
                ],
                exports: [
                    MrdVirtualScrollComponent,
                    MrdVirtualScrollItemDirective
                ]
            }]
    }], null, null); })();
(function () { (typeof ngJitMode === "undefined" || ngJitMode) && i0.ɵɵsetNgModuleScope(MrdVirtualScrollModule, { declarations: [MrdVirtualScrollComponent,
        MrdVirtualScrollItemDirective], imports: [CommonModule], exports: [MrdVirtualScrollComponent,
        MrdVirtualScrollItemDirective] }); })();
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibXJkLXZpcnR1YWwtc2Nyb2xsLm1vZHVsZS5qcyIsInNvdXJjZVJvb3QiOiIiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uLy4uLy4uL3Byb2plY3RzL21yZC1jb3JlLXVpL3NyYy9saWIvbW9kdWxlcy9tcmQtdmlydHVhbC1zY3JvbGwvbXJkLXZpcnR1YWwtc2Nyb2xsLm1vZHVsZS50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQSxPQUFPLEVBQUUsUUFBUSxFQUFFLE1BQU0sZUFBZSxDQUFDO0FBQ3pDLE9BQU8sRUFBRSxZQUFZLEVBQUUsTUFBTSxpQkFBaUIsQ0FBQztBQUMvQyxPQUFPLEVBQUUseUJBQXlCLEVBQUUsTUFBTSw4REFBOEQsQ0FBQztBQUN6RyxPQUFPLEVBQUUsNkJBQTZCLEVBQUUsTUFBTSxzREFBc0QsQ0FBQzs7QUFpQnJHLE1BQU0sT0FBTyxzQkFBc0I7bUdBQXRCLHNCQUFzQjsyRkFBdEIsc0JBQXNCOytGQVAvQixZQUFZOzt1RkFPSCxzQkFBc0I7Y0FibEMsUUFBUTtlQUFDO2dCQUNSLFlBQVksRUFBRTtvQkFDWix5QkFBeUI7b0JBQ3pCLDZCQUE2QjtpQkFDOUI7Z0JBQ0QsT0FBTyxFQUFFO29CQUNQLFlBQVk7aUJBQ2I7Z0JBQ0QsT0FBTyxFQUFFO29CQUNQLHlCQUF5QjtvQkFDekIsNkJBQTZCO2lCQUM5QjthQUNGOzt3RkFDWSxzQkFBc0IsbUJBWC9CLHlCQUF5QjtRQUN6Qiw2QkFBNkIsYUFHN0IsWUFBWSxhQUdaLHlCQUF5QjtRQUN6Qiw2QkFBNkIiLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgeyBOZ01vZHVsZSB9IGZyb20gJ0Bhbmd1bGFyL2NvcmUnO1xyXG5pbXBvcnQgeyBDb21tb25Nb2R1bGUgfSBmcm9tICdAYW5ndWxhci9jb21tb24nO1xyXG5pbXBvcnQgeyBNcmRWaXJ0dWFsU2Nyb2xsQ29tcG9uZW50IH0gZnJvbSAnLi9jb21wb25lbnRzL21yZC12aXJ0dWFsLXNjcm9sbC9tcmQtdmlydHVhbC1zY3JvbGwuY29tcG9uZW50JztcclxuaW1wb3J0IHsgTXJkVmlydHVhbFNjcm9sbEl0ZW1EaXJlY3RpdmUgfSBmcm9tICcuL2NvbW1vbi9kaXJlY3RpdmUvbXJkLXZpcnR1YWwtc2Nyb2xsLWl0ZW0uZGlyZWN0aXZlJztcclxuXHJcblxyXG5cclxuQE5nTW9kdWxlKHtcclxuICBkZWNsYXJhdGlvbnM6IFtcclxuICAgIE1yZFZpcnR1YWxTY3JvbGxDb21wb25lbnQsXHJcbiAgICBNcmRWaXJ0dWFsU2Nyb2xsSXRlbURpcmVjdGl2ZVxyXG4gIF0sXHJcbiAgaW1wb3J0czogW1xyXG4gICAgQ29tbW9uTW9kdWxlXHJcbiAgXSxcclxuICBleHBvcnRzOiBbXHJcbiAgICBNcmRWaXJ0dWFsU2Nyb2xsQ29tcG9uZW50LFxyXG4gICAgTXJkVmlydHVhbFNjcm9sbEl0ZW1EaXJlY3RpdmVcclxuICBdXHJcbn0pXHJcbmV4cG9ydCBjbGFzcyBNcmRWaXJ0dWFsU2Nyb2xsTW9kdWxlIHsgfVxyXG4iXX0=