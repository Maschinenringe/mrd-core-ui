import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MrdListComponent } from './components/mrd-list/mrd-list.component';
import { MrdListItemComponent } from './components/mrd-list-item/mrd-list-item.component';
import { MrdListItemTemplateDirective } from './common/directive/mrd-list-item-template.directive';
import { MrdVirtualScrollModule } from '../mrd-virtual-scroll/mrd-virtual-scroll.module';
import * as i0 from "@angular/core";
export class MrdListModule {
    /** @nocollapse */ static ɵfac = function MrdListModule_Factory(t) { return new (t || MrdListModule)(); };
    /** @nocollapse */ static ɵmod = /** @pureOrBreakMyCode */ i0.ɵɵdefineNgModule({ type: MrdListModule });
    /** @nocollapse */ static ɵinj = /** @pureOrBreakMyCode */ i0.ɵɵdefineInjector({ imports: [CommonModule,
            MrdVirtualScrollModule] });
}
(function () { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(MrdListModule, [{
        type: NgModule,
        args: [{
                declarations: [
                    MrdListComponent,
                    MrdListItemComponent,
                    MrdListItemTemplateDirective
                ],
                imports: [
                    CommonModule,
                    MrdVirtualScrollModule
                ],
                exports: [
                    MrdListComponent,
                    MrdListItemComponent,
                    MrdListItemTemplateDirective
                ]
            }]
    }], null, null); })();
(function () { (typeof ngJitMode === "undefined" || ngJitMode) && i0.ɵɵsetNgModuleScope(MrdListModule, { declarations: [MrdListComponent,
        MrdListItemComponent,
        MrdListItemTemplateDirective], imports: [CommonModule,
        MrdVirtualScrollModule], exports: [MrdListComponent,
        MrdListItemComponent,
        MrdListItemTemplateDirective] }); })();
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibXJkLWxpc3QubW9kdWxlLmpzIiwic291cmNlUm9vdCI6IiIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4vLi4vLi4vcHJvamVjdHMvbXJkLWNvcmUtdWkvc3JjL2xpYi9tb2R1bGVzL21yZC1saXN0L21yZC1saXN0Lm1vZHVsZS50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQSxPQUFPLEVBQUUsUUFBUSxFQUFFLE1BQU0sZUFBZSxDQUFDO0FBQ3pDLE9BQU8sRUFBRSxZQUFZLEVBQUUsTUFBTSxpQkFBaUIsQ0FBQztBQUMvQyxPQUFPLEVBQUUsZ0JBQWdCLEVBQUUsTUFBTSwwQ0FBMEMsQ0FBQztBQUM1RSxPQUFPLEVBQUUsb0JBQW9CLEVBQUUsTUFBTSxvREFBb0QsQ0FBQztBQUMxRixPQUFPLEVBQUUsNEJBQTRCLEVBQUUsTUFBTSxxREFBcUQsQ0FBQztBQUNuRyxPQUFPLEVBQUUsc0JBQXNCLEVBQUUsTUFBTSxpREFBaUQsQ0FBQzs7QUFvQnpGLE1BQU0sT0FBTyxhQUFhOzBGQUFiLGFBQWE7MkZBQWIsYUFBYTsrRkFUdEIsWUFBWTtZQUNaLHNCQUFzQjs7dUZBUWIsYUFBYTtjQWhCekIsUUFBUTtlQUFDO2dCQUNSLFlBQVksRUFBRTtvQkFDWixnQkFBZ0I7b0JBQ2hCLG9CQUFvQjtvQkFDcEIsNEJBQTRCO2lCQUM3QjtnQkFDRCxPQUFPLEVBQUU7b0JBQ1AsWUFBWTtvQkFDWixzQkFBc0I7aUJBQ3ZCO2dCQUNELE9BQU8sRUFBRTtvQkFDUCxnQkFBZ0I7b0JBQ2hCLG9CQUFvQjtvQkFDcEIsNEJBQTRCO2lCQUM3QjthQUNGOzt3RkFDWSxhQUFhLG1CQWR0QixnQkFBZ0I7UUFDaEIsb0JBQW9CO1FBQ3BCLDRCQUE0QixhQUc1QixZQUFZO1FBQ1osc0JBQXNCLGFBR3RCLGdCQUFnQjtRQUNoQixvQkFBb0I7UUFDcEIsNEJBQTRCIiwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHsgTmdNb2R1bGUgfSBmcm9tICdAYW5ndWxhci9jb3JlJztcclxuaW1wb3J0IHsgQ29tbW9uTW9kdWxlIH0gZnJvbSAnQGFuZ3VsYXIvY29tbW9uJztcclxuaW1wb3J0IHsgTXJkTGlzdENvbXBvbmVudCB9IGZyb20gJy4vY29tcG9uZW50cy9tcmQtbGlzdC9tcmQtbGlzdC5jb21wb25lbnQnO1xyXG5pbXBvcnQgeyBNcmRMaXN0SXRlbUNvbXBvbmVudCB9IGZyb20gJy4vY29tcG9uZW50cy9tcmQtbGlzdC1pdGVtL21yZC1saXN0LWl0ZW0uY29tcG9uZW50JztcclxuaW1wb3J0IHsgTXJkTGlzdEl0ZW1UZW1wbGF0ZURpcmVjdGl2ZSB9IGZyb20gJy4vY29tbW9uL2RpcmVjdGl2ZS9tcmQtbGlzdC1pdGVtLXRlbXBsYXRlLmRpcmVjdGl2ZSc7XHJcbmltcG9ydCB7IE1yZFZpcnR1YWxTY3JvbGxNb2R1bGUgfSBmcm9tICcuLi9tcmQtdmlydHVhbC1zY3JvbGwvbXJkLXZpcnR1YWwtc2Nyb2xsLm1vZHVsZSc7XHJcblxyXG5cclxuXHJcbkBOZ01vZHVsZSh7XHJcbiAgZGVjbGFyYXRpb25zOiBbXHJcbiAgICBNcmRMaXN0Q29tcG9uZW50LFxyXG4gICAgTXJkTGlzdEl0ZW1Db21wb25lbnQsXHJcbiAgICBNcmRMaXN0SXRlbVRlbXBsYXRlRGlyZWN0aXZlXHJcbiAgXSxcclxuICBpbXBvcnRzOiBbXHJcbiAgICBDb21tb25Nb2R1bGUsXHJcbiAgICBNcmRWaXJ0dWFsU2Nyb2xsTW9kdWxlXHJcbiAgXSxcclxuICBleHBvcnRzOiBbXHJcbiAgICBNcmRMaXN0Q29tcG9uZW50LFxyXG4gICAgTXJkTGlzdEl0ZW1Db21wb25lbnQsXHJcbiAgICBNcmRMaXN0SXRlbVRlbXBsYXRlRGlyZWN0aXZlXHJcbiAgXVxyXG59KVxyXG5leHBvcnQgY2xhc3MgTXJkTGlzdE1vZHVsZSB7IH1cclxuIl19