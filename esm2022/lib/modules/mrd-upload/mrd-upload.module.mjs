import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MrdFormFieldModule } from '../mrd-form-field/mrd-form-field.module';
import { MrdIconModule } from '../mrd-icon/mrd-icon.module';
import { MrdTooltipModule } from '../mrd-tooltip/mrd-tooltip.module';
import { MrdSButtonModule } from '../../s-modules/mrd-s-button/mrd-s-button.module';
import { MrdUploadComponent } from './components/mrd-upload/mrd-upload.component';
import * as i0 from "@angular/core";
export class MrdUploadModule {
    /** @nocollapse */ static ɵfac = function MrdUploadModule_Factory(t) { return new (t || MrdUploadModule)(); };
    /** @nocollapse */ static ɵmod = /** @pureOrBreakMyCode */ i0.ɵɵdefineNgModule({ type: MrdUploadModule });
    /** @nocollapse */ static ɵinj = /** @pureOrBreakMyCode */ i0.ɵɵdefineInjector({ imports: [CommonModule,
            MrdFormFieldModule,
            MrdIconModule,
            MrdTooltipModule,
            MrdSButtonModule] });
}
(function () { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(MrdUploadModule, [{
        type: NgModule,
        args: [{
                declarations: [MrdUploadComponent],
                imports: [
                    CommonModule,
                    MrdFormFieldModule,
                    MrdIconModule,
                    MrdTooltipModule,
                    MrdSButtonModule
                ],
                exports: [MrdUploadComponent]
            }]
    }], null, null); })();
(function () { (typeof ngJitMode === "undefined" || ngJitMode) && i0.ɵɵsetNgModuleScope(MrdUploadModule, { declarations: [MrdUploadComponent], imports: [CommonModule,
        MrdFormFieldModule,
        MrdIconModule,
        MrdTooltipModule,
        MrdSButtonModule], exports: [MrdUploadComponent] }); })();
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibXJkLXVwbG9hZC5tb2R1bGUuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi8uLi8uLi9wcm9qZWN0cy9tcmQtY29yZS11aS9zcmMvbGliL21vZHVsZXMvbXJkLXVwbG9hZC9tcmQtdXBsb2FkLm1vZHVsZS50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQSxPQUFPLEVBQUUsUUFBUSxFQUFFLE1BQU0sZUFBZSxDQUFDO0FBQ3pDLE9BQU8sRUFBRSxZQUFZLEVBQUUsTUFBTSxpQkFBaUIsQ0FBQztBQUMvQyxPQUFPLEVBQUUsa0JBQWtCLEVBQUUsTUFBTSx5Q0FBeUMsQ0FBQztBQUM3RSxPQUFPLEVBQUUsYUFBYSxFQUFFLE1BQU0sNkJBQTZCLENBQUM7QUFDNUQsT0FBTyxFQUFFLGdCQUFnQixFQUFFLE1BQU0sbUNBQW1DLENBQUM7QUFDckUsT0FBTyxFQUFFLGdCQUFnQixFQUFFLE1BQU0sa0RBQWtELENBQUM7QUFDcEYsT0FBTyxFQUFFLGtCQUFrQixFQUFFLE1BQU0sOENBQThDLENBQUM7O0FBYWxGLE1BQU0sT0FBTyxlQUFlOzRGQUFmLGVBQWU7MkZBQWYsZUFBZTsrRkFSeEIsWUFBWTtZQUNaLGtCQUFrQjtZQUNsQixhQUFhO1lBQ2IsZ0JBQWdCO1lBQ2hCLGdCQUFnQjs7dUZBSVAsZUFBZTtjQVgzQixRQUFRO2VBQUM7Z0JBQ1IsWUFBWSxFQUFFLENBQUMsa0JBQWtCLENBQUM7Z0JBQ2xDLE9BQU8sRUFBRTtvQkFDUCxZQUFZO29CQUNaLGtCQUFrQjtvQkFDbEIsYUFBYTtvQkFDYixnQkFBZ0I7b0JBQ2hCLGdCQUFnQjtpQkFDakI7Z0JBQ0QsT0FBTyxFQUFFLENBQUMsa0JBQWtCLENBQUM7YUFDOUI7O3dGQUNZLGVBQWUsbUJBVlgsa0JBQWtCLGFBRS9CLFlBQVk7UUFDWixrQkFBa0I7UUFDbEIsYUFBYTtRQUNiLGdCQUFnQjtRQUNoQixnQkFBZ0IsYUFFUixrQkFBa0IiLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgeyBOZ01vZHVsZSB9IGZyb20gJ0Bhbmd1bGFyL2NvcmUnO1xyXG5pbXBvcnQgeyBDb21tb25Nb2R1bGUgfSBmcm9tICdAYW5ndWxhci9jb21tb24nO1xyXG5pbXBvcnQgeyBNcmRGb3JtRmllbGRNb2R1bGUgfSBmcm9tICcuLi9tcmQtZm9ybS1maWVsZC9tcmQtZm9ybS1maWVsZC5tb2R1bGUnO1xyXG5pbXBvcnQgeyBNcmRJY29uTW9kdWxlIH0gZnJvbSAnLi4vbXJkLWljb24vbXJkLWljb24ubW9kdWxlJztcclxuaW1wb3J0IHsgTXJkVG9vbHRpcE1vZHVsZSB9IGZyb20gJy4uL21yZC10b29sdGlwL21yZC10b29sdGlwLm1vZHVsZSc7XHJcbmltcG9ydCB7IE1yZFNCdXR0b25Nb2R1bGUgfSBmcm9tICcuLi8uLi9zLW1vZHVsZXMvbXJkLXMtYnV0dG9uL21yZC1zLWJ1dHRvbi5tb2R1bGUnO1xyXG5pbXBvcnQgeyBNcmRVcGxvYWRDb21wb25lbnQgfSBmcm9tICcuL2NvbXBvbmVudHMvbXJkLXVwbG9hZC9tcmQtdXBsb2FkLmNvbXBvbmVudCc7XHJcblxyXG5ATmdNb2R1bGUoe1xyXG4gIGRlY2xhcmF0aW9uczogW01yZFVwbG9hZENvbXBvbmVudF0sXHJcbiAgaW1wb3J0czogW1xyXG4gICAgQ29tbW9uTW9kdWxlLFxyXG4gICAgTXJkRm9ybUZpZWxkTW9kdWxlLFxyXG4gICAgTXJkSWNvbk1vZHVsZSxcclxuICAgIE1yZFRvb2x0aXBNb2R1bGUsXHJcbiAgICBNcmRTQnV0dG9uTW9kdWxlXHJcbiAgXSxcclxuICBleHBvcnRzOiBbTXJkVXBsb2FkQ29tcG9uZW50XVxyXG59KVxyXG5leHBvcnQgY2xhc3MgTXJkVXBsb2FkTW9kdWxlIHsgfVxyXG4iXX0=