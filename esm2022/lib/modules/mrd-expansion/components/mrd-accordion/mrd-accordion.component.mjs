import { ChangeDetectionStrategy, Component, Input, booleanAttribute } from '@angular/core';
import { MRD_ACCORDION } from '../../common/model/mrd-accordion.model';
import * as i0 from "@angular/core";
const _c0 = ["*"];
/**
 * Fasst mehrere `mrd-expansion-panel` zusammen. Ohne `multi` ist immer hoechstens ein Panel geoeffnet.
 */
export class MrdAccordionComponent {
    /** Mehrere Panels duerfen gleichzeitig geoeffnet sein */
    multi = false;
    panels = new Set();
    registrieren(panel) {
        this.panels.add(panel);
    }
    abmelden(panel) {
        this.panels.delete(panel);
    }
    panelGeoeffnet(panel) {
        if (!this.multi) {
            this.panels.forEach((p) => p !== panel && p.close());
        }
    }
    /** Nur mit `multi`, sonst bliebe ohnehin nur das letzte Panel offen */
    openAll() {
        if (this.multi) {
            this.panels.forEach((p) => p.open());
        }
    }
    closeAll() {
        this.panels.forEach((p) => p.close());
    }
    /** @nocollapse */ static ɵfac = function MrdAccordionComponent_Factory(t) { return new (t || MrdAccordionComponent)(); };
    /** @nocollapse */ static ɵcmp = /** @pureOrBreakMyCode */ i0.ɵɵdefineComponent({ type: MrdAccordionComponent, selectors: [["mrd-accordion"]], inputs: { multi: ["multi", "multi", booleanAttribute] }, features: [i0.ɵɵProvidersFeature([{ provide: MRD_ACCORDION, useExisting: MrdAccordionComponent }]), i0.ɵɵInputTransformsFeature], ngContentSelectors: _c0, decls: 1, vars: 0, template: function MrdAccordionComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵprojectionDef();
            i0.ɵɵprojection(0);
        } }, styles: ["[_nghost-%COMP%]{display:block}"], changeDetection: 0 });
}
(function () { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(MrdAccordionComponent, [{
        type: Component,
        args: [{ selector: 'mrd-accordion', providers: [{ provide: MRD_ACCORDION, useExisting: MrdAccordionComponent }], changeDetection: ChangeDetectionStrategy.OnPush, template: "<ng-content></ng-content>\r\n", styles: [":host{display:block}\n"] }]
    }], null, { multi: [{
            type: Input,
            args: [{ transform: booleanAttribute }]
        }] }); })();
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibXJkLWFjY29yZGlvbi5jb21wb25lbnQuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9wcm9qZWN0cy9tcmQtY29yZS11aS9zcmMvbGliL21vZHVsZXMvbXJkLWV4cGFuc2lvbi9jb21wb25lbnRzL21yZC1hY2NvcmRpb24vbXJkLWFjY29yZGlvbi5jb21wb25lbnQudHMiLCIuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9wcm9qZWN0cy9tcmQtY29yZS11aS9zcmMvbGliL21vZHVsZXMvbXJkLWV4cGFuc2lvbi9jb21wb25lbnRzL21yZC1hY2NvcmRpb24vbXJkLWFjY29yZGlvbi5jb21wb25lbnQuaHRtbCJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQSxPQUFPLEVBQUUsdUJBQXVCLEVBQUUsU0FBUyxFQUFFLEtBQUssRUFBRSxnQkFBZ0IsRUFBRSxNQUFNLGVBQWUsQ0FBQztBQUM1RixPQUFPLEVBQUUsYUFBYSxFQUF1QyxNQUFNLHdDQUF3QyxDQUFDOzs7QUFFNUc7O0dBRUc7QUFRSCxNQUFNLE9BQU8scUJBQXFCO0lBRWhDLHlEQUF5RDtJQUNaLEtBQUssR0FBWSxLQUFLLENBQUM7SUFFbkQsTUFBTSxHQUEyQixJQUFJLEdBQUcsRUFBcUIsQ0FBQztJQUV4RSxZQUFZLENBQUMsS0FBd0I7UUFDMUMsSUFBSSxDQUFDLE1BQU0sQ0FBQyxHQUFHLENBQUMsS0FBSyxDQUFDLENBQUM7SUFDekIsQ0FBQztJQUVNLFFBQVEsQ0FBQyxLQUF3QjtRQUN0QyxJQUFJLENBQUMsTUFBTSxDQUFDLE1BQU0sQ0FBQyxLQUFLLENBQUMsQ0FBQztJQUM1QixDQUFDO0lBRU0sY0FBYyxDQUFDLEtBQXdCO1FBQzVDLElBQUksQ0FBQyxJQUFJLENBQUMsS0FBSyxFQUFFO1lBQ2YsSUFBSSxDQUFDLE1BQU0sQ0FBQyxPQUFPLENBQUMsQ0FBQyxDQUFvQixFQUFFLEVBQUUsQ0FBQyxDQUFDLEtBQUssS0FBSyxJQUFJLENBQUMsQ0FBQyxLQUFLLEVBQUUsQ0FBQyxDQUFDO1NBQ3pFO0lBQ0gsQ0FBQztJQUVELHVFQUF1RTtJQUNoRSxPQUFPO1FBQ1osSUFBSSxJQUFJLENBQUMsS0FBSyxFQUFFO1lBQ2QsSUFBSSxDQUFDLE1BQU0sQ0FBQyxPQUFPLENBQUMsQ0FBQyxDQUFvQixFQUFFLEVBQUUsQ0FBQyxDQUFDLENBQUMsSUFBSSxFQUFFLENBQUMsQ0FBQztTQUN6RDtJQUNILENBQUM7SUFFTSxRQUFRO1FBQ2IsSUFBSSxDQUFDLE1BQU0sQ0FBQyxPQUFPLENBQUMsQ0FBQyxDQUFvQixFQUFFLEVBQUUsQ0FBQyxDQUFDLENBQUMsS0FBSyxFQUFFLENBQUMsQ0FBQztJQUMzRCxDQUFDO2tHQTlCVSxxQkFBcUI7NEZBQXJCLHFCQUFxQixzRUFHYixnQkFBZ0Isc0NBTnhCLENBQUMsRUFBRSxPQUFPLEVBQUUsYUFBYSxFQUFFLFdBQVcsRUFBRSxxQkFBcUIsRUFBRSxDQUFDOztZQ1Y3RSxrQkFBeUI7Ozt1RkRhWixxQkFBcUI7Y0FQakMsU0FBUzsyQkFDRSxlQUFlLGFBR2QsQ0FBQyxFQUFFLE9BQU8sRUFBRSxhQUFhLEVBQUUsV0FBVyx1QkFBdUIsRUFBRSxDQUFDLG1CQUMxRCx1QkFBdUIsQ0FBQyxNQUFNO2dCQUtGLEtBQUs7a0JBQWpELEtBQUs7bUJBQUMsRUFBQyxTQUFTLEVBQUUsZ0JBQWdCLEVBQUMiLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgeyBDaGFuZ2VEZXRlY3Rpb25TdHJhdGVneSwgQ29tcG9uZW50LCBJbnB1dCwgYm9vbGVhbkF0dHJpYnV0ZSB9IGZyb20gJ0Bhbmd1bGFyL2NvcmUnO1xyXG5pbXBvcnQgeyBNUkRfQUNDT1JESU9OLCBNcmRBY2NvcmRpb25CYXNlLCBNcmRBY2NvcmRpb25QYW5lbCB9IGZyb20gJy4uLy4uL2NvbW1vbi9tb2RlbC9tcmQtYWNjb3JkaW9uLm1vZGVsJztcclxuXHJcbi8qKlxyXG4gKiBGYXNzdCBtZWhyZXJlIGBtcmQtZXhwYW5zaW9uLXBhbmVsYCB6dXNhbW1lbi4gT2huZSBgbXVsdGlgIGlzdCBpbW1lciBob2VjaHN0ZW5zIGVpbiBQYW5lbCBnZW9lZmZuZXQuXHJcbiAqL1xyXG5AQ29tcG9uZW50KHtcclxuICBzZWxlY3RvcjogJ21yZC1hY2NvcmRpb24nLFxyXG4gIHRlbXBsYXRlVXJsOiAnLi9tcmQtYWNjb3JkaW9uLmNvbXBvbmVudC5odG1sJyxcclxuICBzdHlsZVVybHM6IFsnLi9tcmQtYWNjb3JkaW9uLmNvbXBvbmVudC5zY3NzJ10sXHJcbiAgcHJvdmlkZXJzOiBbeyBwcm92aWRlOiBNUkRfQUNDT1JESU9OLCB1c2VFeGlzdGluZzogTXJkQWNjb3JkaW9uQ29tcG9uZW50IH1dLFxyXG4gIGNoYW5nZURldGVjdGlvbjogQ2hhbmdlRGV0ZWN0aW9uU3RyYXRlZ3kuT25QdXNoXHJcbn0pXHJcbmV4cG9ydCBjbGFzcyBNcmRBY2NvcmRpb25Db21wb25lbnQgaW1wbGVtZW50cyBNcmRBY2NvcmRpb25CYXNlIHtcclxuXHJcbiAgLyoqIE1laHJlcmUgUGFuZWxzIGR1ZXJmZW4gZ2xlaWNoemVpdGlnIGdlb2VmZm5ldCBzZWluICovXHJcbiAgQElucHV0KHt0cmFuc2Zvcm06IGJvb2xlYW5BdHRyaWJ1dGV9KSBwdWJsaWMgbXVsdGk6IGJvb2xlYW4gPSBmYWxzZTtcclxuXHJcbiAgcHJpdmF0ZSByZWFkb25seSBwYW5lbHM6IFNldDxNcmRBY2NvcmRpb25QYW5lbD4gPSBuZXcgU2V0PE1yZEFjY29yZGlvblBhbmVsPigpO1xyXG5cclxuICBwdWJsaWMgcmVnaXN0cmllcmVuKHBhbmVsOiBNcmRBY2NvcmRpb25QYW5lbCk6IHZvaWQge1xyXG4gICAgdGhpcy5wYW5lbHMuYWRkKHBhbmVsKTtcclxuICB9XHJcblxyXG4gIHB1YmxpYyBhYm1lbGRlbihwYW5lbDogTXJkQWNjb3JkaW9uUGFuZWwpOiB2b2lkIHtcclxuICAgIHRoaXMucGFuZWxzLmRlbGV0ZShwYW5lbCk7XHJcbiAgfVxyXG5cclxuICBwdWJsaWMgcGFuZWxHZW9lZmZuZXQocGFuZWw6IE1yZEFjY29yZGlvblBhbmVsKTogdm9pZCB7XHJcbiAgICBpZiAoIXRoaXMubXVsdGkpIHtcclxuICAgICAgdGhpcy5wYW5lbHMuZm9yRWFjaCgocDogTXJkQWNjb3JkaW9uUGFuZWwpID0+IHAgIT09IHBhbmVsICYmIHAuY2xvc2UoKSk7XHJcbiAgICB9XHJcbiAgfVxyXG5cclxuICAvKiogTnVyIG1pdCBgbXVsdGlgLCBzb25zdCBibGllYmUgb2huZWhpbiBudXIgZGFzIGxldHp0ZSBQYW5lbCBvZmZlbiAqL1xyXG4gIHB1YmxpYyBvcGVuQWxsKCk6IHZvaWQge1xyXG4gICAgaWYgKHRoaXMubXVsdGkpIHtcclxuICAgICAgdGhpcy5wYW5lbHMuZm9yRWFjaCgocDogTXJkQWNjb3JkaW9uUGFuZWwpID0+IHAub3BlbigpKTtcclxuICAgIH1cclxuICB9XHJcblxyXG4gIHB1YmxpYyBjbG9zZUFsbCgpOiB2b2lkIHtcclxuICAgIHRoaXMucGFuZWxzLmZvckVhY2goKHA6IE1yZEFjY29yZGlvblBhbmVsKSA9PiBwLmNsb3NlKCkpO1xyXG4gIH1cclxufVxyXG4iLCI8bmctY29udGVudD48L25nLWNvbnRlbnQ+XHJcbiJdfQ==