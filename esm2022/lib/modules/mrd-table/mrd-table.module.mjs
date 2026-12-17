import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CdkTableModule } from '@angular/cdk/table';
import { MrdTableComponent } from './components/mrd-table/mrd-table.component';
import { MrdFooterRowComponent, MrdHeaderRowComponent, MrdRowComponent } from './components/mrd-row/mrd-row.component';
import { MrdCellDefDirective, MrdCellDirective, MrdColumnDefDirective, MrdFooterCellDefDirective, MrdFooterCellDirective, MrdHeaderCellDefDirective, MrdHeaderCellDirective } from './common/directive/mrd-cell.directive';
import { MrdFooterRowDefDirective, MrdHeaderRowDefDirective, MrdNoDataRowDirective, MrdRowDefDirective } from './common/directive/mrd-row-def.directive';
import { MrdTableVirtualScrollDirective } from './common/directive/mrd-table-virtual-scroll.directive';
import * as i0 from "@angular/core";
const DEKLARATIONEN = [
    MrdTableComponent,
    MrdHeaderRowComponent,
    MrdRowComponent,
    MrdFooterRowComponent,
    MrdColumnDefDirective,
    MrdHeaderCellDefDirective,
    MrdCellDefDirective,
    MrdFooterCellDefDirective,
    MrdHeaderCellDirective,
    MrdCellDirective,
    MrdFooterCellDirective,
    MrdHeaderRowDefDirective,
    MrdRowDefDirective,
    MrdFooterRowDefDirective,
    MrdNoDataRowDirective,
    MrdTableVirtualScrollDirective
];
/** Tabelle auf Basis der CDK-Tabelle; sortiert wird mit dem MrdSortModule */
export class MrdTableModule {
    /** @nocollapse */ static ɵfac = function MrdTableModule_Factory(t) { return new (t || MrdTableModule)(); };
    /** @nocollapse */ static ɵmod = /** @pureOrBreakMyCode */ i0.ɵɵdefineNgModule({ type: MrdTableModule });
    /** @nocollapse */ static ɵinj = /** @pureOrBreakMyCode */ i0.ɵɵdefineInjector({ imports: [CommonModule,
            CdkTableModule] });
}
(function () { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(MrdTableModule, [{
        type: NgModule,
        args: [{
                declarations: DEKLARATIONEN,
                imports: [
                    CommonModule,
                    CdkTableModule
                ],
                exports: DEKLARATIONEN
            }]
    }], null, null); })();
(function () { (typeof ngJitMode === "undefined" || ngJitMode) && i0.ɵɵsetNgModuleScope(MrdTableModule, { declarations: [MrdTableComponent,
        MrdHeaderRowComponent,
        MrdRowComponent,
        MrdFooterRowComponent,
        MrdColumnDefDirective,
        MrdHeaderCellDefDirective,
        MrdCellDefDirective,
        MrdFooterCellDefDirective,
        MrdHeaderCellDirective,
        MrdCellDirective,
        MrdFooterCellDirective,
        MrdHeaderRowDefDirective,
        MrdRowDefDirective,
        MrdFooterRowDefDirective,
        MrdNoDataRowDirective,
        MrdTableVirtualScrollDirective], imports: [CommonModule,
        CdkTableModule], exports: [MrdTableComponent,
        MrdHeaderRowComponent,
        MrdRowComponent,
        MrdFooterRowComponent,
        MrdColumnDefDirective,
        MrdHeaderCellDefDirective,
        MrdCellDefDirective,
        MrdFooterCellDefDirective,
        MrdHeaderCellDirective,
        MrdCellDirective,
        MrdFooterCellDirective,
        MrdHeaderRowDefDirective,
        MrdRowDefDirective,
        MrdFooterRowDefDirective,
        MrdNoDataRowDirective,
        MrdTableVirtualScrollDirective] }); })();
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibXJkLXRhYmxlLm1vZHVsZS5qcyIsInNvdXJjZVJvb3QiOiIiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uLy4uLy4uL3Byb2plY3RzL21yZC1jb3JlLXVpL3NyYy9saWIvbW9kdWxlcy9tcmQtdGFibGUvbXJkLXRhYmxlLm1vZHVsZS50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQSxPQUFPLEVBQUUsUUFBUSxFQUFFLE1BQU0sZUFBZSxDQUFDO0FBQ3pDLE9BQU8sRUFBRSxZQUFZLEVBQUUsTUFBTSxpQkFBaUIsQ0FBQztBQUMvQyxPQUFPLEVBQUUsY0FBYyxFQUFFLE1BQU0sb0JBQW9CLENBQUM7QUFDcEQsT0FBTyxFQUFFLGlCQUFpQixFQUFFLE1BQU0sNENBQTRDLENBQUM7QUFDL0UsT0FBTyxFQUFFLHFCQUFxQixFQUFFLHFCQUFxQixFQUFFLGVBQWUsRUFBRSxNQUFNLHdDQUF3QyxDQUFDO0FBQ3ZILE9BQU8sRUFBRSxtQkFBbUIsRUFBRSxnQkFBZ0IsRUFBRSxxQkFBcUIsRUFBRSx5QkFBeUIsRUFBRSxzQkFBc0IsRUFBRSx5QkFBeUIsRUFBRSxzQkFBc0IsRUFBRSxNQUFNLHVDQUF1QyxDQUFDO0FBQzNOLE9BQU8sRUFBRSx3QkFBd0IsRUFBRSx3QkFBd0IsRUFBRSxxQkFBcUIsRUFBRSxrQkFBa0IsRUFBRSxNQUFNLDBDQUEwQyxDQUFDO0FBQ3pKLE9BQU8sRUFBRSw4QkFBOEIsRUFBRSxNQUFNLHVEQUF1RCxDQUFDOztBQUV2RyxNQUFNLGFBQWEsR0FBRztJQUNwQixpQkFBaUI7SUFDakIscUJBQXFCO0lBQ3JCLGVBQWU7SUFDZixxQkFBcUI7SUFDckIscUJBQXFCO0lBQ3JCLHlCQUF5QjtJQUN6QixtQkFBbUI7SUFDbkIseUJBQXlCO0lBQ3pCLHNCQUFzQjtJQUN0QixnQkFBZ0I7SUFDaEIsc0JBQXNCO0lBQ3RCLHdCQUF3QjtJQUN4QixrQkFBa0I7SUFDbEIsd0JBQXdCO0lBQ3hCLHFCQUFxQjtJQUNyQiw4QkFBOEI7Q0FDL0IsQ0FBQztBQUVGLDZFQUE2RTtBQVM3RSxNQUFNLE9BQU8sY0FBYzsyRkFBZCxjQUFjOzJGQUFkLGNBQWM7K0ZBTHZCLFlBQVk7WUFDWixjQUFjOzt1RkFJTCxjQUFjO2NBUjFCLFFBQVE7ZUFBQztnQkFDUixZQUFZLEVBQUUsYUFBYTtnQkFDM0IsT0FBTyxFQUFFO29CQUNQLFlBQVk7b0JBQ1osY0FBYztpQkFDZjtnQkFDRCxPQUFPLEVBQUUsYUFBYTthQUN2Qjs7d0ZBQ1ksY0FBYyxtQkEzQnpCLGlCQUFpQjtRQUNqQixxQkFBcUI7UUFDckIsZUFBZTtRQUNmLHFCQUFxQjtRQUNyQixxQkFBcUI7UUFDckIseUJBQXlCO1FBQ3pCLG1CQUFtQjtRQUNuQix5QkFBeUI7UUFDekIsc0JBQXNCO1FBQ3RCLGdCQUFnQjtRQUNoQixzQkFBc0I7UUFDdEIsd0JBQXdCO1FBQ3hCLGtCQUFrQjtRQUNsQix3QkFBd0I7UUFDeEIscUJBQXFCO1FBQ3JCLDhCQUE4QixhQU81QixZQUFZO1FBQ1osY0FBYyxhQXZCaEIsaUJBQWlCO1FBQ2pCLHFCQUFxQjtRQUNyQixlQUFlO1FBQ2YscUJBQXFCO1FBQ3JCLHFCQUFxQjtRQUNyQix5QkFBeUI7UUFDekIsbUJBQW1CO1FBQ25CLHlCQUF5QjtRQUN6QixzQkFBc0I7UUFDdEIsZ0JBQWdCO1FBQ2hCLHNCQUFzQjtRQUN0Qix3QkFBd0I7UUFDeEIsa0JBQWtCO1FBQ2xCLHdCQUF3QjtRQUN4QixxQkFBcUI7UUFDckIsOEJBQThCIiwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHsgTmdNb2R1bGUgfSBmcm9tICdAYW5ndWxhci9jb3JlJztcclxuaW1wb3J0IHsgQ29tbW9uTW9kdWxlIH0gZnJvbSAnQGFuZ3VsYXIvY29tbW9uJztcclxuaW1wb3J0IHsgQ2RrVGFibGVNb2R1bGUgfSBmcm9tICdAYW5ndWxhci9jZGsvdGFibGUnO1xyXG5pbXBvcnQgeyBNcmRUYWJsZUNvbXBvbmVudCB9IGZyb20gJy4vY29tcG9uZW50cy9tcmQtdGFibGUvbXJkLXRhYmxlLmNvbXBvbmVudCc7XHJcbmltcG9ydCB7IE1yZEZvb3RlclJvd0NvbXBvbmVudCwgTXJkSGVhZGVyUm93Q29tcG9uZW50LCBNcmRSb3dDb21wb25lbnQgfSBmcm9tICcuL2NvbXBvbmVudHMvbXJkLXJvdy9tcmQtcm93LmNvbXBvbmVudCc7XHJcbmltcG9ydCB7IE1yZENlbGxEZWZEaXJlY3RpdmUsIE1yZENlbGxEaXJlY3RpdmUsIE1yZENvbHVtbkRlZkRpcmVjdGl2ZSwgTXJkRm9vdGVyQ2VsbERlZkRpcmVjdGl2ZSwgTXJkRm9vdGVyQ2VsbERpcmVjdGl2ZSwgTXJkSGVhZGVyQ2VsbERlZkRpcmVjdGl2ZSwgTXJkSGVhZGVyQ2VsbERpcmVjdGl2ZSB9IGZyb20gJy4vY29tbW9uL2RpcmVjdGl2ZS9tcmQtY2VsbC5kaXJlY3RpdmUnO1xyXG5pbXBvcnQgeyBNcmRGb290ZXJSb3dEZWZEaXJlY3RpdmUsIE1yZEhlYWRlclJvd0RlZkRpcmVjdGl2ZSwgTXJkTm9EYXRhUm93RGlyZWN0aXZlLCBNcmRSb3dEZWZEaXJlY3RpdmUgfSBmcm9tICcuL2NvbW1vbi9kaXJlY3RpdmUvbXJkLXJvdy1kZWYuZGlyZWN0aXZlJztcclxuaW1wb3J0IHsgTXJkVGFibGVWaXJ0dWFsU2Nyb2xsRGlyZWN0aXZlIH0gZnJvbSAnLi9jb21tb24vZGlyZWN0aXZlL21yZC10YWJsZS12aXJ0dWFsLXNjcm9sbC5kaXJlY3RpdmUnO1xyXG5cclxuY29uc3QgREVLTEFSQVRJT05FTiA9IFtcclxuICBNcmRUYWJsZUNvbXBvbmVudCxcclxuICBNcmRIZWFkZXJSb3dDb21wb25lbnQsXHJcbiAgTXJkUm93Q29tcG9uZW50LFxyXG4gIE1yZEZvb3RlclJvd0NvbXBvbmVudCxcclxuICBNcmRDb2x1bW5EZWZEaXJlY3RpdmUsXHJcbiAgTXJkSGVhZGVyQ2VsbERlZkRpcmVjdGl2ZSxcclxuICBNcmRDZWxsRGVmRGlyZWN0aXZlLFxyXG4gIE1yZEZvb3RlckNlbGxEZWZEaXJlY3RpdmUsXHJcbiAgTXJkSGVhZGVyQ2VsbERpcmVjdGl2ZSxcclxuICBNcmRDZWxsRGlyZWN0aXZlLFxyXG4gIE1yZEZvb3RlckNlbGxEaXJlY3RpdmUsXHJcbiAgTXJkSGVhZGVyUm93RGVmRGlyZWN0aXZlLFxyXG4gIE1yZFJvd0RlZkRpcmVjdGl2ZSxcclxuICBNcmRGb290ZXJSb3dEZWZEaXJlY3RpdmUsXHJcbiAgTXJkTm9EYXRhUm93RGlyZWN0aXZlLFxyXG4gIE1yZFRhYmxlVmlydHVhbFNjcm9sbERpcmVjdGl2ZVxyXG5dO1xyXG5cclxuLyoqIFRhYmVsbGUgYXVmIEJhc2lzIGRlciBDREstVGFiZWxsZTsgc29ydGllcnQgd2lyZCBtaXQgZGVtIE1yZFNvcnRNb2R1bGUgKi9cclxuQE5nTW9kdWxlKHtcclxuICBkZWNsYXJhdGlvbnM6IERFS0xBUkFUSU9ORU4sXHJcbiAgaW1wb3J0czogW1xyXG4gICAgQ29tbW9uTW9kdWxlLFxyXG4gICAgQ2RrVGFibGVNb2R1bGVcclxuICBdLFxyXG4gIGV4cG9ydHM6IERFS0xBUkFUSU9ORU5cclxufSlcclxuZXhwb3J0IGNsYXNzIE1yZFRhYmxlTW9kdWxlIHsgfVxyXG4iXX0=