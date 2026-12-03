import { ChangeDetectionStrategy, Component, Inject, Input, Optional, booleanAttribute } from '@angular/core';
import { MRD_MENU } from '../../common/model/mrd-menu.model';
import * as i0 from "@angular/core";
import * as i1 from "@angular/common";
import * as i2 from "../../../mrd-icon/components/mrd-icon.component";
const _c0 = ["mrd-menu-item", ""];
function MrdMenuItemComponent_mrd_icon_0_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "mrd-icon", 2);
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵproperty("icon", ctx_r0.icon)("svgIcon", ctx_r0.svgIcon);
} }
const _c1 = ["*"];
/**
 * Eintrag in einem `mrd-menu`, am besten auf einem `button`. Ein Klick schliesst das Menue.
 * Das Icon steht vor dem Text: `icon` fuer Symbole der IconFactory, `svgIcon` fuer registrierte Icons.
 */
export class MrdMenuItemComponent {
    elementRef;
    menu;
    icon;
    svgIcon;
    disabled = false;
    istButton;
    constructor(elementRef, menu) {
        this.elementRef = elementRef;
        this.menu = menu;
        this.istButton = elementRef.nativeElement.tagName === 'BUTTON';
    }
    geklickt() {
        if (!this.disabled) {
            this.menu?.eintragGewaehlt();
        }
    }
    fokussieren() {
        this.elementRef.nativeElement.focus();
    }
    hatFokus() {
        return document.activeElement === this.elementRef.nativeElement;
    }
    /** @nocollapse */ static ɵfac = function MrdMenuItemComponent_Factory(t) { return new (t || MrdMenuItemComponent)(i0.ɵɵdirectiveInject(i0.ElementRef), i0.ɵɵdirectiveInject(MRD_MENU, 8)); };
    /** @nocollapse */ static ɵcmp = /** @pureOrBreakMyCode */ i0.ɵɵdefineComponent({ type: MrdMenuItemComponent, selectors: [["", "mrd-menu-item", ""]], hostAttrs: ["role", "menuitem", "tabindex", "-1", 1, "mrd-menu-item"], hostVars: 4, hostBindings: function MrdMenuItemComponent_HostBindings(rf, ctx) { if (rf & 1) {
            i0.ɵɵlistener("click", function MrdMenuItemComponent_click_HostBindingHandler() { return ctx.geklickt(); });
        } if (rf & 2) {
            i0.ɵɵattribute("aria-disabled", ctx.disabled)("disabled", ctx.disabled && ctx.istButton ? "" : null);
            i0.ɵɵclassProp("mrd-menu-item-disabled", ctx.disabled);
        } }, inputs: { icon: "icon", svgIcon: "svgIcon", disabled: ["disabled", "disabled", booleanAttribute] }, features: [i0.ɵɵInputTransformsFeature], attrs: _c0, ngContentSelectors: _c1, decls: 3, vars: 1, consts: [["class", "mrd-menu-item-icon", "size", "20", 3, "icon", "svgIcon", 4, "ngIf"], [1, "mrd-menu-item-text"], ["size", "20", 1, "mrd-menu-item-icon", 3, "icon", "svgIcon"]], template: function MrdMenuItemComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵprojectionDef();
            i0.ɵɵtemplate(0, MrdMenuItemComponent_mrd_icon_0_Template, 1, 2, "mrd-icon", 0);
            i0.ɵɵelementStart(1, "span", 1);
            i0.ɵɵprojection(2);
            i0.ɵɵelementEnd();
        } if (rf & 2) {
            i0.ɵɵproperty("ngIf", ctx.icon || ctx.svgIcon);
        } }, dependencies: [i1.NgIf, i2.MrdIconComponent], styles: ["[_nghost-%COMP%]{display:flex;flex-direction:row;align-items:center;gap:12px;width:100%;min-height:44px;padding:0 16px;border:none;background:transparent;color:#293d4f;font:inherit;text-align:left;white-space:nowrap;cursor:pointer;outline:none}[_nghost-%COMP%]:hover, [_nghost-%COMP%]:focus-visible, [_nghost-%COMP%]:focus{background-color:#ebeff3}.mrd-menu-item-disabled[_nghost-%COMP%]{color:#949ea7;cursor:default;pointer-events:none;background:transparent}.mrd-menu-item-icon[_ngcontent-%COMP%]{flex:0 0 auto}.mrd-menu-item-text[_ngcontent-%COMP%]{flex:1 1 auto;overflow:hidden;text-overflow:ellipsis}"], changeDetection: 0 });
}
(function () { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(MrdMenuItemComponent, [{
        type: Component,
        args: [{ selector: '[mrd-menu-item]', host: {
                    'class': 'mrd-menu-item',
                    'role': 'menuitem',
                    'tabindex': '-1',
                    '[class.mrd-menu-item-disabled]': 'disabled',
                    '[attr.aria-disabled]': 'disabled',
                    // Bei einem button verhindert erst das native Attribut, dass (click) des Nutzers ausloest
                    '[attr.disabled]': 'disabled && istButton ? "" : null',
                    '(click)': 'geklickt()'
                }, changeDetection: ChangeDetectionStrategy.OnPush, template: "<mrd-icon *ngIf=\"icon || svgIcon\" class=\"mrd-menu-item-icon\" [icon]=\"icon\" [svgIcon]=\"svgIcon\" size=\"20\"></mrd-icon>\r\n<span class=\"mrd-menu-item-text\"><ng-content></ng-content></span>\r\n", styles: [":host{display:flex;flex-direction:row;align-items:center;gap:12px;width:100%;min-height:44px;padding:0 16px;border:none;background:transparent;color:#293d4f;font:inherit;text-align:left;white-space:nowrap;cursor:pointer;outline:none}:host:hover,:host:focus-visible,:host:focus{background-color:#ebeff3}:host.mrd-menu-item-disabled{color:#949ea7;cursor:default;pointer-events:none;background:transparent}.mrd-menu-item-icon{flex:0 0 auto}.mrd-menu-item-text{flex:1 1 auto;overflow:hidden;text-overflow:ellipsis}\n"] }]
    }], function () { return [{ type: i0.ElementRef }, { type: undefined, decorators: [{
                type: Optional
            }, {
                type: Inject,
                args: [MRD_MENU]
            }] }]; }, { icon: [{
            type: Input
        }], svgIcon: [{
            type: Input
        }], disabled: [{
            type: Input,
            args: [{ transform: booleanAttribute }]
        }] }); })();
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibXJkLW1lbnUtaXRlbS5jb21wb25lbnQuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9wcm9qZWN0cy9tcmQtY29yZS11aS9zcmMvbGliL21vZHVsZXMvbXJkLW1lbnUvY29tcG9uZW50cy9tcmQtbWVudS1pdGVtL21yZC1tZW51LWl0ZW0uY29tcG9uZW50LnRzIiwiLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vcHJvamVjdHMvbXJkLWNvcmUtdWkvc3JjL2xpYi9tb2R1bGVzL21yZC1tZW51L2NvbXBvbmVudHMvbXJkLW1lbnUtaXRlbS9tcmQtbWVudS1pdGVtLmNvbXBvbmVudC5odG1sIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBLE9BQU8sRUFBRSx1QkFBdUIsRUFBRSxTQUFTLEVBQWMsTUFBTSxFQUFFLEtBQUssRUFBRSxRQUFRLEVBQUUsZ0JBQWdCLEVBQUUsTUFBTSxlQUFlLENBQUM7QUFFMUgsT0FBTyxFQUFFLFFBQVEsRUFBcUIsTUFBTSxtQ0FBbUMsQ0FBQzs7Ozs7O0lDRmhGLDhCQUFvSDs7O0lBQXZELGtDQUFhLDJCQUFBOzs7QURJMUU7OztHQUdHO0FBaUJILE1BQU0sT0FBTyxvQkFBb0I7SUFXckI7SUFDOEI7SUFWeEIsSUFBSSxDQUFnQjtJQUVwQixPQUFPLENBQVM7SUFFYSxRQUFRLEdBQVksS0FBSyxDQUFDO0lBRXZELFNBQVMsQ0FBVTtJQUVuQyxZQUNVLFVBQW1DLEVBQ0wsSUFBdUI7UUFEckQsZUFBVSxHQUFWLFVBQVUsQ0FBeUI7UUFDTCxTQUFJLEdBQUosSUFBSSxDQUFtQjtRQUU3RCxJQUFJLENBQUMsU0FBUyxHQUFHLFVBQVUsQ0FBQyxhQUFhLENBQUMsT0FBTyxLQUFLLFFBQVEsQ0FBQztJQUNqRSxDQUFDO0lBRU0sUUFBUTtRQUNiLElBQUksQ0FBQyxJQUFJLENBQUMsUUFBUSxFQUFFO1lBQ2xCLElBQUksQ0FBQyxJQUFJLEVBQUUsZUFBZSxFQUFFLENBQUM7U0FDOUI7SUFDSCxDQUFDO0lBRU0sV0FBVztRQUNoQixJQUFJLENBQUMsVUFBVSxDQUFDLGFBQWEsQ0FBQyxLQUFLLEVBQUUsQ0FBQztJQUN4QyxDQUFDO0lBRU0sUUFBUTtRQUNiLE9BQU8sUUFBUSxDQUFDLGFBQWEsS0FBSyxJQUFJLENBQUMsVUFBVSxDQUFDLGFBQWEsQ0FBQztJQUNsRSxDQUFDO2lHQTdCVSxvQkFBb0IsNERBWVQsUUFBUTs0RkFabkIsb0JBQW9CO3FHQUFwQixjQUFVOzs7OzRGQU1GLGdCQUFnQjs7WUM5QnJDLCtFQUFvSDtZQUNwSCwrQkFBaUM7WUFBQSxrQkFBeUI7WUFBQSxpQkFBTzs7WUFEdEQsOENBQXFCOzs7dUZEd0JuQixvQkFBb0I7Y0FoQmhDLFNBQVM7MkJBQ0UsaUJBQWlCLFFBR3JCO29CQUNKLE9BQU8sRUFBRSxlQUFlO29CQUN4QixNQUFNLEVBQUUsVUFBVTtvQkFDbEIsVUFBVSxFQUFFLElBQUk7b0JBQ2hCLGdDQUFnQyxFQUFFLFVBQVU7b0JBQzVDLHNCQUFzQixFQUFFLFVBQVU7b0JBQ2xDLDBGQUEwRjtvQkFDMUYsaUJBQWlCLEVBQUUsbUNBQW1DO29CQUN0RCxTQUFTLEVBQUUsWUFBWTtpQkFDeEIsbUJBQ2dCLHVCQUF1QixDQUFDLE1BQU07O3NCQWM1QyxRQUFROztzQkFBSSxNQUFNO3VCQUFDLFFBQVE7d0JBVmQsSUFBSTtrQkFBbkIsS0FBSztZQUVVLE9BQU87a0JBQXRCLEtBQUs7WUFFdUMsUUFBUTtrQkFBcEQsS0FBSzttQkFBQyxFQUFDLFNBQVMsRUFBRSxnQkFBZ0IsRUFBQyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7IENoYW5nZURldGVjdGlvblN0cmF0ZWd5LCBDb21wb25lbnQsIEVsZW1lbnRSZWYsIEluamVjdCwgSW5wdXQsIE9wdGlvbmFsLCBib29sZWFuQXR0cmlidXRlIH0gZnJvbSAnQGFuZ3VsYXIvY29yZSc7XHJcbmltcG9ydCB7IE1yZEljb25TeW1ib2wgfSBmcm9tICcuLi8uLi8uLi8uLi9jb21tb24vc2VydmljZS9tcmQtaWNvbi1zeW1ib2wtcmVnaXN0cnkuc2VydmljZSc7XHJcbmltcG9ydCB7IE1SRF9NRU5VLCBNcmRNZW51RWx0ZXJudGVpbCB9IGZyb20gJy4uLy4uL2NvbW1vbi9tb2RlbC9tcmQtbWVudS5tb2RlbCc7XHJcblxyXG4vKipcclxuICogRWludHJhZyBpbiBlaW5lbSBgbXJkLW1lbnVgLCBhbSBiZXN0ZW4gYXVmIGVpbmVtIGBidXR0b25gLiBFaW4gS2xpY2sgc2NobGllc3N0IGRhcyBNZW51ZS5cclxuICogRGFzIEljb24gc3RlaHQgdm9yIGRlbSBUZXh0OiBgaWNvbmAgZnVlciBTeW1ib2xlIGRlciBJY29uRmFjdG9yeSwgYHN2Z0ljb25gIGZ1ZXIgcmVnaXN0cmllcnRlIEljb25zLlxyXG4gKi9cclxuQENvbXBvbmVudCh7XHJcbiAgc2VsZWN0b3I6ICdbbXJkLW1lbnUtaXRlbV0nLFxyXG4gIHRlbXBsYXRlVXJsOiAnLi9tcmQtbWVudS1pdGVtLmNvbXBvbmVudC5odG1sJyxcclxuICBzdHlsZVVybHM6IFsnLi9tcmQtbWVudS1pdGVtLmNvbXBvbmVudC5zY3NzJ10sXHJcbiAgaG9zdDoge1xyXG4gICAgJ2NsYXNzJzogJ21yZC1tZW51LWl0ZW0nLFxyXG4gICAgJ3JvbGUnOiAnbWVudWl0ZW0nLFxyXG4gICAgJ3RhYmluZGV4JzogJy0xJyxcclxuICAgICdbY2xhc3MubXJkLW1lbnUtaXRlbS1kaXNhYmxlZF0nOiAnZGlzYWJsZWQnLFxyXG4gICAgJ1thdHRyLmFyaWEtZGlzYWJsZWRdJzogJ2Rpc2FibGVkJyxcclxuICAgIC8vIEJlaSBlaW5lbSBidXR0b24gdmVyaGluZGVydCBlcnN0IGRhcyBuYXRpdmUgQXR0cmlidXQsIGRhc3MgKGNsaWNrKSBkZXMgTnV0emVycyBhdXNsb2VzdFxyXG4gICAgJ1thdHRyLmRpc2FibGVkXSc6ICdkaXNhYmxlZCAmJiBpc3RCdXR0b24gPyBcIlwiIDogbnVsbCcsXHJcbiAgICAnKGNsaWNrKSc6ICdnZWtsaWNrdCgpJ1xyXG4gIH0sXHJcbiAgY2hhbmdlRGV0ZWN0aW9uOiBDaGFuZ2VEZXRlY3Rpb25TdHJhdGVneS5PblB1c2hcclxufSlcclxuZXhwb3J0IGNsYXNzIE1yZE1lbnVJdGVtQ29tcG9uZW50IHtcclxuXHJcbiAgQElucHV0KCkgcHVibGljIGljb246IE1yZEljb25TeW1ib2w7XHJcblxyXG4gIEBJbnB1dCgpIHB1YmxpYyBzdmdJY29uOiBzdHJpbmc7XHJcblxyXG4gIEBJbnB1dCh7dHJhbnNmb3JtOiBib29sZWFuQXR0cmlidXRlfSkgcHVibGljIGRpc2FibGVkOiBib29sZWFuID0gZmFsc2U7XHJcblxyXG4gIHB1YmxpYyByZWFkb25seSBpc3RCdXR0b246IGJvb2xlYW47XHJcblxyXG4gIGNvbnN0cnVjdG9yKFxyXG4gICAgcHJpdmF0ZSBlbGVtZW50UmVmOiBFbGVtZW50UmVmPEhUTUxFbGVtZW50PixcclxuICAgIEBPcHRpb25hbCgpIEBJbmplY3QoTVJEX01FTlUpIHByaXZhdGUgbWVudTogTXJkTWVudUVsdGVybnRlaWxcclxuICApIHtcclxuICAgIHRoaXMuaXN0QnV0dG9uID0gZWxlbWVudFJlZi5uYXRpdmVFbGVtZW50LnRhZ05hbWUgPT09ICdCVVRUT04nO1xyXG4gIH1cclxuXHJcbiAgcHVibGljIGdla2xpY2t0KCk6IHZvaWQge1xyXG4gICAgaWYgKCF0aGlzLmRpc2FibGVkKSB7XHJcbiAgICAgIHRoaXMubWVudT8uZWludHJhZ0dld2FlaGx0KCk7XHJcbiAgICB9XHJcbiAgfVxyXG5cclxuICBwdWJsaWMgZm9rdXNzaWVyZW4oKTogdm9pZCB7XHJcbiAgICB0aGlzLmVsZW1lbnRSZWYubmF0aXZlRWxlbWVudC5mb2N1cygpO1xyXG4gIH1cclxuXHJcbiAgcHVibGljIGhhdEZva3VzKCk6IGJvb2xlYW4ge1xyXG4gICAgcmV0dXJuIGRvY3VtZW50LmFjdGl2ZUVsZW1lbnQgPT09IHRoaXMuZWxlbWVudFJlZi5uYXRpdmVFbGVtZW50O1xyXG4gIH1cclxufVxyXG4iLCI8bXJkLWljb24gKm5nSWY9XCJpY29uIHx8IHN2Z0ljb25cIiBjbGFzcz1cIm1yZC1tZW51LWl0ZW0taWNvblwiIFtpY29uXT1cImljb25cIiBbc3ZnSWNvbl09XCJzdmdJY29uXCIgc2l6ZT1cIjIwXCI+PC9tcmQtaWNvbj5cclxuPHNwYW4gY2xhc3M9XCJtcmQtbWVudS1pdGVtLXRleHRcIj48bmctY29udGVudD48L25nLWNvbnRlbnQ+PC9zcGFuPlxyXG4iXX0=