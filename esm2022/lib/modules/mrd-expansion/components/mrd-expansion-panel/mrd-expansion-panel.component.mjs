import { ChangeDetectionStrategy, Component, ContentChild, EventEmitter, Inject, Input, Optional, Output, booleanAttribute } from '@angular/core';
import { Subject } from 'rxjs';
import { colorAttribute } from '../../../../common/transforms/color-transform';
import { sizeAttribute } from '../../../../common/transforms/size-transform';
import { ConfigUtil } from '../../../../common/util/config.util';
import { MRD_ACCORDION } from '../../common/model/mrd-accordion.model';
import { MrdExpansionPanelContentDirective } from '../../common/directive/mrd-expansion-panel-content.directive';
import * as i0 from "@angular/core";
import * as i1 from "@angular/common";
function MrdExpansionPanelComponent_ng_container_4_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementContainer(0, 3);
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵproperty("ngTemplateOutlet", ctx_r0.lazyInhalt.templateRef);
} }
const _c0 = [[["mrd-expansion-panel-header"]], "*"];
const _c1 = ["mrd-expansion-panel-header", "*"];
let naechsteId = 0;
/**
 * Aufklappbarer Bereich mit `mrd-expansion-panel-header` als Kopf. Einzeln nutzbar oder innerhalb von `mrd-accordion`.
 * Inhalt als `ng-content` (sofort erzeugt) oder als `<ng-template mrdExpansionPanelContent>` (erst beim ersten Aufklappen).
 */
export class MrdExpansionPanelComponent {
    cdr;
    accordion;
    set expanded(value) {
        this.geoeffnetSetzen(value, false);
    }
    get expanded() {
        return this._expanded;
    }
    _expanded = false;
    set disabled(value) {
        this._disabled = value;
        this.zustandGeaendert.next();
    }
    get disabled() {
        return this._disabled;
    }
    _disabled = false;
    hideToggle = false;
    togglePosition = 'after';
    headerHeight;
    headerPadding;
    headerBackground;
    headerColor;
    background;
    /** Nur bei Bedienung ueber den Kopf oder open()/close()/toggle(), nicht beim Setzen von `expanded` */
    expandedChange = new EventEmitter();
    opened = new EventEmitter();
    closed = new EventEmitter();
    lazyInhalt;
    /** Informiert den Kopf (OnPush) ueber Aenderungen */
    zustandGeaendert = new Subject();
    config = ConfigUtil.getConfig();
    id = `mrd-expansion-panel-${naechsteId++}`;
    /** Lazy-Inhalt bleibt nach dem ersten Aufklappen erhalten, damit Zustand (z. B. Formulare) nicht verloren geht */
    inhaltErzeugt = false;
    constructor(cdr, accordion) {
        this.cdr = cdr;
        this.accordion = accordion;
        this.accordion?.registrieren(this);
    }
    ngOnDestroy() {
        this.accordion?.abmelden(this);
        this.zustandGeaendert.complete();
    }
    open() {
        this.geoeffnetSetzen(true, true);
    }
    close() {
        this.geoeffnetSetzen(false, true);
    }
    toggle() {
        this.geoeffnetSetzen(!this._expanded, true);
    }
    get headerId() {
        return `${this.id}-kopf`;
    }
    get inhaltId() {
        return `${this.id}-inhalt`;
    }
    geoeffnetSetzen(geoeffnet, ausgeben) {
        geoeffnet = !!geoeffnet;
        if (geoeffnet === this._expanded) {
            return;
        }
        this._expanded = geoeffnet;
        if (geoeffnet) {
            this.inhaltErzeugt = true;
            this.accordion?.panelGeoeffnet(this);
        }
        if (ausgeben) {
            this.expandedChange.emit(geoeffnet);
        }
        // opened/closed auch beim Setzen per Input, damit z. B. Nachladen beim Oeffnen in jedem Fall greift
        if (geoeffnet) {
            this.opened.emit();
        }
        else {
            this.closed.emit();
        }
        this.zustandGeaendert.next();
        this.cdr.markForCheck();
    }
    /** @nocollapse */ static ɵfac = function MrdExpansionPanelComponent_Factory(t) { return new (t || MrdExpansionPanelComponent)(i0.ɵɵdirectiveInject(i0.ChangeDetectorRef), i0.ɵɵdirectiveInject(MRD_ACCORDION, 8)); };
    /** @nocollapse */ static ɵcmp = /** @pureOrBreakMyCode */ i0.ɵɵdefineComponent({ type: MrdExpansionPanelComponent, selectors: [["mrd-expansion-panel"]], contentQueries: function MrdExpansionPanelComponent_ContentQueries(rf, ctx, dirIndex) { if (rf & 1) {
            i0.ɵɵcontentQuery(dirIndex, MrdExpansionPanelContentDirective, 5);
        } if (rf & 2) {
            let _t;
            i0.ɵɵqueryRefresh(_t = i0.ɵɵloadQuery()) && (ctx.lazyInhalt = _t.first);
        } }, hostVars: 16, hostBindings: function MrdExpansionPanelComponent_HostBindings(rf, ctx) { if (rf & 2) {
            i0.ɵɵstyleProp("--mrd-expansion-panel-header-height", ctx.headerHeight || ctx.config.expansionPanel.headerHeight)("--mrd-expansion-panel-header-padding", ctx.headerPadding || ctx.config.expansionPanel.headerPadding)("--mrd-expansion-panel-header-background", ctx.headerBackground || ctx.config.expansionPanel.headerBackground)("--mrd-expansion-panel-header-color", ctx.headerColor || ctx.config.expansionPanel.headerColor)("--mrd-expansion-panel-background", ctx.background || ctx.config.expansionPanel.background)("--mrd-expansion-panel-dauer", ctx.config.expansionPanel.animationDuration);
            i0.ɵɵclassProp("mrd-expansion-panel-offen", ctx.expanded)("mrd-expansion-panel-disabled", ctx.disabled);
        } }, inputs: { expanded: ["expanded", "expanded", booleanAttribute], disabled: ["disabled", "disabled", booleanAttribute], hideToggle: ["hideToggle", "hideToggle", booleanAttribute], togglePosition: "togglePosition", headerHeight: ["headerHeight", "headerHeight", sizeAttribute], headerPadding: "headerPadding", headerBackground: ["headerBackground", "headerBackground", colorAttribute], headerColor: ["headerColor", "headerColor", colorAttribute], background: ["background", "background", colorAttribute] }, outputs: { expandedChange: "expandedChange", opened: "opened", closed: "closed" }, features: [i0.ɵɵInputTransformsFeature], ngContentSelectors: _c1, decls: 5, vars: 3, consts: [["role", "region", 1, "mrd-expansion-panel-koerper"], [1, "mrd-expansion-panel-inhalt"], [3, "ngTemplateOutlet", 4, "ngIf"], [3, "ngTemplateOutlet"]], template: function MrdExpansionPanelComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵprojectionDef(_c0);
            i0.ɵɵprojection(0);
            i0.ɵɵelementStart(1, "div", 0)(2, "div", 1);
            i0.ɵɵprojection(3, 1);
            i0.ɵɵtemplate(4, MrdExpansionPanelComponent_ng_container_4_Template, 1, 1, "ng-container", 2);
            i0.ɵɵelementEnd()();
        } if (rf & 2) {
            i0.ɵɵadvance(1);
            i0.ɵɵattribute("id", ctx.inhaltId)("aria-labelledby", ctx.headerId);
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("ngIf", ctx.lazyInhalt && ctx.inhaltErzeugt);
        } }, dependencies: [i1.NgIf, i1.NgTemplateOutlet], styles: ["[_nghost-%COMP%]{display:block;background:var(--mrd-expansion-panel-background)}.mrd-expansion-panel-koerper[_ngcontent-%COMP%]{display:grid;grid-template-rows:0fr;visibility:hidden;transition:grid-template-rows var(--mrd-expansion-panel-dauer) ease,visibility 0s linear var(--mrd-expansion-panel-dauer)}.mrd-expansion-panel-offen[_nghost-%COMP%]   .mrd-expansion-panel-koerper[_ngcontent-%COMP%]{grid-template-rows:1fr;visibility:visible;transition:grid-template-rows var(--mrd-expansion-panel-dauer) ease,visibility 0s}.mrd-expansion-panel-inhalt[_ngcontent-%COMP%]{min-height:0;overflow:hidden}"], changeDetection: 0 });
}
(function () { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(MrdExpansionPanelComponent, [{
        type: Component,
        args: [{ selector: 'mrd-expansion-panel', host: {
                    '[class.mrd-expansion-panel-offen]': 'expanded',
                    '[class.mrd-expansion-panel-disabled]': 'disabled',
                    '[style.--mrd-expansion-panel-header-height]': 'headerHeight || config.expansionPanel.headerHeight',
                    '[style.--mrd-expansion-panel-header-padding]': 'headerPadding || config.expansionPanel.headerPadding',
                    '[style.--mrd-expansion-panel-header-background]': 'headerBackground || config.expansionPanel.headerBackground',
                    '[style.--mrd-expansion-panel-header-color]': 'headerColor || config.expansionPanel.headerColor',
                    '[style.--mrd-expansion-panel-background]': 'background || config.expansionPanel.background',
                    '[style.--mrd-expansion-panel-dauer]': 'config.expansionPanel.animationDuration'
                }, changeDetection: ChangeDetectionStrategy.OnPush, template: "<ng-content select=\"mrd-expansion-panel-header\"></ng-content>\r\n<div class=\"mrd-expansion-panel-koerper\" role=\"region\" [attr.id]=\"inhaltId\" [attr.aria-labelledby]=\"headerId\">\r\n  <div class=\"mrd-expansion-panel-inhalt\">\r\n    <ng-content></ng-content>\r\n    <ng-container *ngIf=\"lazyInhalt && inhaltErzeugt\" [ngTemplateOutlet]=\"lazyInhalt.templateRef\"></ng-container>\r\n  </div>\r\n</div>\r\n", styles: [":host{display:block;background:var(--mrd-expansion-panel-background)}.mrd-expansion-panel-koerper{display:grid;grid-template-rows:0fr;visibility:hidden;transition:grid-template-rows var(--mrd-expansion-panel-dauer) ease,visibility 0s linear var(--mrd-expansion-panel-dauer)}:host(.mrd-expansion-panel-offen) .mrd-expansion-panel-koerper{grid-template-rows:1fr;visibility:visible;transition:grid-template-rows var(--mrd-expansion-panel-dauer) ease,visibility 0s}.mrd-expansion-panel-inhalt{min-height:0;overflow:hidden}\n"] }]
    }], function () { return [{ type: i0.ChangeDetectorRef }, { type: undefined, decorators: [{
                type: Optional
            }, {
                type: Inject,
                args: [MRD_ACCORDION]
            }] }]; }, { expanded: [{
            type: Input,
            args: [{ transform: booleanAttribute }]
        }], disabled: [{
            type: Input,
            args: [{ transform: booleanAttribute }]
        }], hideToggle: [{
            type: Input,
            args: [{ transform: booleanAttribute }]
        }], togglePosition: [{
            type: Input
        }], headerHeight: [{
            type: Input,
            args: [{ transform: sizeAttribute }]
        }], headerPadding: [{
            type: Input
        }], headerBackground: [{
            type: Input,
            args: [{ transform: colorAttribute }]
        }], headerColor: [{
            type: Input,
            args: [{ transform: colorAttribute }]
        }], background: [{
            type: Input,
            args: [{ transform: colorAttribute }]
        }], expandedChange: [{
            type: Output
        }], opened: [{
            type: Output
        }], closed: [{
            type: Output
        }], lazyInhalt: [{
            type: ContentChild,
            args: [MrdExpansionPanelContentDirective]
        }] }); })();
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibXJkLWV4cGFuc2lvbi1wYW5lbC5jb21wb25lbnQuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9wcm9qZWN0cy9tcmQtY29yZS11aS9zcmMvbGliL21vZHVsZXMvbXJkLWV4cGFuc2lvbi9jb21wb25lbnRzL21yZC1leHBhbnNpb24tcGFuZWwvbXJkLWV4cGFuc2lvbi1wYW5lbC5jb21wb25lbnQudHMiLCIuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9wcm9qZWN0cy9tcmQtY29yZS11aS9zcmMvbGliL21vZHVsZXMvbXJkLWV4cGFuc2lvbi9jb21wb25lbnRzL21yZC1leHBhbnNpb24tcGFuZWwvbXJkLWV4cGFuc2lvbi1wYW5lbC5jb21wb25lbnQuaHRtbCJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQSxPQUFPLEVBQUUsdUJBQXVCLEVBQXFCLFNBQVMsRUFBRSxZQUFZLEVBQUUsWUFBWSxFQUFFLE1BQU0sRUFBRSxLQUFLLEVBQWEsUUFBUSxFQUFFLE1BQU0sRUFBRSxnQkFBZ0IsRUFBRSxNQUFNLGVBQWUsQ0FBQztBQUNoTCxPQUFPLEVBQUUsT0FBTyxFQUFFLE1BQU0sTUFBTSxDQUFDO0FBQy9CLE9BQU8sRUFBRSxjQUFjLEVBQUUsTUFBTSwrQ0FBK0MsQ0FBQztBQUMvRSxPQUFPLEVBQUUsYUFBYSxFQUFFLE1BQU0sOENBQThDLENBQUM7QUFFN0UsT0FBTyxFQUFFLFVBQVUsRUFBRSxNQUFNLHFDQUFxQyxDQUFDO0FBQ2pFLE9BQU8sRUFBRSxhQUFhLEVBQW1FLE1BQU0sd0NBQXdDLENBQUM7QUFDeEksT0FBTyxFQUFFLGlDQUFpQyxFQUFFLE1BQU0sOERBQThELENBQUM7Ozs7SUNIN0csMkJBQTZHOzs7SUFBM0QsZ0VBQTJDOzs7O0FES2pHLElBQUksVUFBVSxHQUFXLENBQUMsQ0FBQztBQUUzQjs7O0dBR0c7QUFpQkgsTUFBTSxPQUFPLDBCQUEwQjtJQXFEM0I7SUFDbUM7SUFwRDdDLElBQWlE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RSxnQkFBZ0IsRUFBQztZQVNTLFVBQVU7a0JBQXRELEtBQUs7bUJBQUMsRUFBQyxTQUFTLEVBQUUsZ0JBQWdCLEVBQUM7WUFFcEIsY0FBYztrQkFBN0IsS0FBSztZQUVvQyxZQUFZO2tCQUFyRCxLQUFLO21CQUFDLEVBQUMsU0FBUyxFQUFFLGFBQWEsRUFBQztZQUVqQixhQUFhO2tCQUE1QixLQUFLO1lBRXFDLGdCQUFnQjtrQkFBMUQsS0FBSzttQkFBQyxFQUFDLFNBQVMsRUFBRSxjQUFjLEVBQUM7WUFFUyxXQUFXO2tCQUFyRCxLQUFLO21CQUFDLEVBQUMsU0FBUyxFQUFFLGNBQWMsRUFBQztZQUVTLFVBQVU7a0JBQXBELEtBQUs7bUJBQUMsRUFBQyxTQUFTLEVBQUUsY0FBYyxFQUFDO1lBR2pCLGNBQWM7a0JBQTlCLE1BQU07WUFFVSxNQUFNO2tCQUF0QixNQUFNO1lBRVUsTUFBTTtrQkFBdEIsTUFBTTtZQUVpRCxVQUFVO2tCQUFqRSxZQUFZO21CQUFDLGlDQUFpQyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7IENoYW5nZURldGVjdGlvblN0cmF0ZWd5LCBDaGFuZ2VEZXRlY3RvclJlZiwgQ29tcG9uZW50LCBDb250ZW50Q2hpbGQsIEV2ZW50RW1pdHRlciwgSW5qZWN0LCBJbnB1dCwgT25EZXN0cm95LCBPcHRpb25hbCwgT3V0cHV0LCBib29sZWFuQXR0cmlidXRlIH0gZnJvbSAnQGFuZ3VsYXIvY29yZSc7XHJcbmltcG9ydCB7IFN1YmplY3QgfSBmcm9tICdyeGpzJztcclxuaW1wb3J0IHsgY29sb3JBdHRyaWJ1dGUgfSBmcm9tICcuLi8uLi8uLi8uLi9jb21tb24vdHJhbnNmb3Jtcy9jb2xvci10cmFuc2Zvcm0nO1xyXG5pbXBvcnQgeyBzaXplQXR0cmlidXRlIH0gZnJvbSAnLi4vLi4vLi4vLi4vY29tbW9uL3RyYW5zZm9ybXMvc2l6ZS10cmFuc2Zvcm0nO1xyXG5pbXBvcnQgeyBNcmRDb25maWdNb2RlbCB9IGZyb20gJy4uLy4uLy4uLy4uL2NvbW1vbi9tb2RlbC9jb25maWcubW9kZWwnO1xyXG5pbXBvcnQgeyBDb25maWdVdGlsIH0gZnJvbSAnLi4vLi4vLi4vLi4vY29tbW9uL3V0aWwvY29uZmlnLnV0aWwnO1xyXG5pbXBvcnQgeyBNUkRfQUNDT1JESU9OLCBNcmRBY2NvcmRpb25CYXNlLCBNcmRBY2NvcmRpb25QYW5lbCwgTXJkRXhwYW5zaW9uVG9nZ2xlUG9zaXRpb24gfSBmcm9tICcuLi8uLi9jb21tb24vbW9kZWwvbXJkLWFjY29yZGlvbi5tb2RlbCc7XHJcbmltcG9ydCB7IE1yZEV4cGFuc2lvblBhbmVsQ29udGVudERpcmVjdGl2ZSB9IGZyb20gJy4uLy4uL2NvbW1vbi9kaXJlY3RpdmUvbXJkLWV4cGFuc2lvbi1wYW5lbC1jb250ZW50LmRpcmVjdGl2ZSc7XHJcblxyXG5sZXQgbmFlY2hzdGVJZDogbnVtYmVyID0gMDtcclxuXHJcbi8qKlxyXG4gKiBBdWZrbGFwcGJhcmVyIEJlcmVpY2ggbWl0IGBtcmQtZXhwYW5zaW9uLXBhbmVsLWhlYWRlcmAgYWxzIEtvcGYuIEVpbnplbG4gbnV0emJhciBvZGVyIGlubmVyaGFsYiB2b24gYG1yZC1hY2NvcmRpb25gLlxyXG4gKiBJbmhhbHQgYWxzIGBuZy1jb250ZW50YCAoc29mb3J0IGVyemV1Z3QpIG9kZXIgYWxzIGA8bmctdGVtcGxhdGUgbXJkRXhwYW5zaW9uUGFuZWxDb250ZW50PmAgKGVyc3QgYmVpbSBlcnN0ZW4gQXVma2xhcHBlbikuXHJcbiAqL1xyXG5AQ29tcG9uZW50KHtcclxuICBzZWxlY3RvcjogJ21yZC1leHBhbnNpb24tcGFuZWwnLFxyXG4gIHRlbXBsYXRlVXJsOiAnLi9tcmQtZXhwYW5zaW9uLXBhbmVsLmNvbXBvbmVudC5odG1sJyxcclxuICBzdHlsZVVybHM6IFsnLi9tcmQtZXhwYW5zaW9uLXBhbmVsLmNvbXBvbmVudC5zY3NzJ10sXHJcbiAgaG9zdDoge1xyXG4gICAgJ1tjbGFzcy5tcmQtZXhwYW5zaW9uLXBhbmVsLW9mZmVuXSc6ICdleHBhbmRlZCcsXHJcbiAgICAnW2NsYXNzLm1yZC1leHBhbnNpb24tcGFuZWwtZGlzYWJsZWRdJzogJ2Rpc2FibGVkJyxcclxuICAgICdbc3R5bGUuLS1tcmQtZXhwYW5zaW9uLXBhbmVsLWhlYWRlci1oZWlnaHRdJzogJ2hlYWRlckhlaWdodCB8fCBjb25maWcuZXhwYW5zaW9uUGFuZWwuaGVhZGVySGVpZ2h0JyxcclxuICAgICdbc3R5bGUuLS1tcmQtZXhwYW5zaW9uLXBhbmVsLWhlYWRlci1wYWRkaW5nXSc6ICdoZWFkZXJQYWRkaW5nIHx8IGNvbmZpZy5leHBhbnNpb25QYW5lbC5oZWFkZXJQYWRkaW5nJyxcclxuICAgICdbc3R5bGUuLS1tcmQtZXhwYW5zaW9uLXBhbmVsLWhlYWRlci1iYWNrZ3JvdW5kXSc6ICdoZWFkZXJCYWNrZ3JvdW5kIHx8IGNvbmZpZy5leHBhbnNpb25QYW5lbC5oZWFkZXJCYWNrZ3JvdW5kJyxcclxuICAgICdbc3R5bGUuLS1tcmQtZXhwYW5zaW9uLXBhbmVsLWhlYWRlci1jb2xvcl0nOiAnaGVhZGVyQ29sb3IgfHwgY29uZmlnLmV4cGFuc2lvblBhbmVsLmhlYWRlckNvbG9yJyxcclxuICAgICdbc3R5bGUuLS1tcmQtZXhwYW5zaW9uLXBhbmVsLWJhY2tncm91bmRdJzogJ2JhY2tncm91bmQgfHwgY29uZmlnLmV4cGFuc2lvblBhbmVsLmJhY2tncm91bmQnLFxyXG4gICAgJ1tzdHlsZS4tLW1yZC1leHBhbnNpb24tcGFuZWwtZGF1ZXJdJzogJ2NvbmZpZy5leHBhbnNpb25QYW5lbC5hbmltYXRpb25EdXJhdGlvbidcclxuICB9LFxyXG4gIGNoYW5nZURldGVjdGlvbjogQ2hhbmdlRGV0ZWN0aW9uU3RyYXRlZ3kuT25QdXNoXHJcbn0pXHJcbmV4cG9ydCBjbGFzcyBNcmRFeHBhbnNpb25QYW5lbENvbXBvbmVudCBpbXBsZW1lbnRzIE1yZEFjY29yZGlvblBhbmVsLCBPbkRlc3Ryb3kge1xyXG5cclxuICBASW5wdXQoe3RyYW5zZm9ybTogYm9vbGVhbkF0dHJpYnV0ZX0pIHB1YmxpYyBzZXQgZXhwYW5kZWQodmFsdWU6IGJvb2xlYW4pIHtcclxuICAgIHRoaXMuZ2VvZWZmbmV0U2V0emVuKHZhbHVlLCBmYWxzZSk7XHJcbiAgfVxyXG4gIHB1YmxpYyBnZXQgZXhwYW5kZWQoKTogYm9vbGVhbiB7XHJcbiAgICByZXR1cm4gdGhpcy5fZXhwYW5kZWQ7XHJcbiAgfVxyXG4gIHByaXZhdGUgX2V4cGFuZGVkOiBib29sZWFuID0gZmFsc2U7XHJcblxyXG4gIEBJbnB1dCh7dHJhbnNmb3JtOiBib29sZWFuQXR0cmlidXRlfSkgcHVibGljIHNldCBkaXNhYmxlZCh2YWx1ZTogYm9vbGVhbikge1xyXG4gICAgdGhpcy5fZGlzYWJsZWQgPSB2YWx1ZTtcclxuICAgIHRoaXMuenVzdGFuZEdlYWVuZGVydC5uZXh0KCk7XHJcbiAgfVxyXG4gIHB1YmxpYyBnZXQgZGlzYWJsZWQoKTogYm9vbGVhbiB7XHJcbiAgICByZXR1cm4gdGhpcy5fZGlzYWJsZWQ7XHJcbiAgfVxyXG4gIHByaXZhdGUgX2Rpc2FibGVkOiBib29sZWFuID0gZmFsc2U7XHJcblxyXG4gIEBJbnB1dCh7dHJhbnNmb3JtOiBib29sZWFuQXR0cmlidXRlfSkgcHVibGljIGhpZGVUb2dnbGU6IGJvb2xlYW4gPSBmYWxzZTtcclxuXHJcbiAgQElucHV0KCkgcHVibGljIHRvZ2dsZVBvc2l0aW9uOiBNcmRFeHBhbnNpb25Ub2dnbGVQb3NpdGlvbiA9ICdhZnRlcic7XHJcblxyXG4gIEBJbnB1dCh7dHJhbnNmb3JtOiBzaXplQXR0cmlidXRlfSkgcHVibGljIGhlYWRlckhlaWdodDogc3RyaW5nO1xyXG5cclxuICBASW5wdXQoKSBwdWJsaWMgaGVhZGVyUGFkZGluZzogc3RyaW5nO1xyXG5cclxuICBASW5wdXQoe3RyYW5zZm9ybTogY29sb3JBdHRyaWJ1dGV9KSBwdWJsaWMgaGVhZGVyQmFja2dyb3VuZDogc3RyaW5nO1xyXG5cclxuICBASW5wdXQoe3RyYW5zZm9ybTogY29sb3JBdHRyaWJ1dGV9KSBwdWJsaWMgaGVhZGVyQ29sb3I6IHN0cmluZztcclxuXHJcbiAgQElucHV0KHt0cmFuc2Zvcm06IGNvbG9yQXR0cmlidXRlfSkgcHVibGljIGJhY2tncm91bmQ6IHN0cmluZztcclxuXHJcbiAgLyoqIE51ciBiZWkgQmVkaWVudW5nIHVlYmVyIGRlbiBLb3BmIG9kZXIgb3BlbigpL2Nsb3NlKCkvdG9nZ2xlKCksIG5pY2h0IGJlaW0gU2V0emVuIHZvbiBgZXhwYW5kZWRgICovXHJcbiAgQE91dHB1dCgpIHB1YmxpYyBleHBhbmRlZENoYW5nZTogRXZlbnRFbWl0dGVyPGJvb2xlYW4+ID0gbmV3IEV2ZW50RW1pdHRlcjxib29sZWFuPigpO1xyXG5cclxuICBAT3V0cHV0KCkgcHVibGljIG9wZW5lZDogRXZlbnRFbWl0dGVyPHZvaWQ+ID0gbmV3IEV2ZW50RW1pdHRlcjx2b2lkPigpO1xyXG5cclxuICBAT3V0cHV0KCkgcHVibGljIGNsb3NlZDogRXZlbnRFbWl0dGVyPHZvaWQ+ID0gbmV3IEV2ZW50RW1pdHRlcjx2b2lkPigpO1xyXG5cclxuICBAQ29udGVudENoaWxkKE1yZEV4cGFuc2lvblBhbmVsQ29udGVudERpcmVjdGl2ZSkgcHVibGljIGxhenlJbmhhbHQ6IE1yZEV4cGFuc2lvblBhbmVsQ29udGVudERpcmVjdGl2ZTtcclxuXHJcbiAgLyoqIEluZm9ybWllcnQgZGVuIEtvcGYgKE9uUHVzaCkgdWViZXIgQWVuZGVydW5nZW4gKi9cclxuICBwdWJsaWMgcmVhZG9ubHkgenVzdGFuZEdlYWVuZGVydDogU3ViamVjdDx2b2lkPiA9IG5ldyBTdWJqZWN0PHZvaWQ+KCk7XHJcblxyXG4gIHB1YmxpYyByZWFkb25seSBjb25maWc6IE1yZENvbmZpZ01vZGVsID0gQ29uZmlnVXRpbC5nZXRDb25maWcoKTtcclxuXHJcbiAgcHVibGljIHJlYWRvbmx5IGlkOiBzdHJpbmcgPSBgbXJkLWV4cGFuc2lvbi1wYW5lbC0ke25hZWNoc3RlSWQrK31gO1xyXG5cclxuICAvKiogTGF6eS1JbmhhbHQgYmxlaWJ0IG5hY2ggZGVtIGVyc3RlbiBBdWZrbGFwcGVuIGVyaGFsdGVuLCBkYW1pdCBadXN0YW5kICh6LiBCLiBGb3JtdWxhcmUpIG5pY2h0IHZlcmxvcmVuIGdlaHQgKi9cclxuICBwdWJsaWMgaW5oYWx0RXJ6ZXVndDogYm9vbGVhbiA9IGZhbHNlO1xyXG5cclxuICBjb25zdHJ1Y3RvcihcclxuICAgIHByaXZhdGUgY2RyOiBDaGFuZ2VEZXRlY3RvclJlZixcclxuICAgIEBPcHRpb25hbCgpIEBJbmplY3QoTVJEX0FDQ09SRElPTikgcHJpdmF0ZSBhY2NvcmRpb246IE1yZEFjY29yZGlvbkJhc2VcclxuICApIHtcclxuICAgIHRoaXMuYWNjb3JkaW9uPy5yZWdpc3RyaWVyZW4odGhpcyk7XHJcbiAgfVxyXG5cclxuICBuZ09uRGVzdHJveSgpOiB2b2lkIHtcclxuICAgIHRoaXMuYWNjb3JkaW9uPy5hYm1lbGRlbih0aGlzKTtcclxuICAgIHRoaXMuenVzdGFuZEdlYWVuZGVydC5jb21wbGV0ZSgpO1xyXG4gIH1cclxuXHJcbiAgcHVibGljIG9wZW4oKTogdm9pZCB7XHJcbiAgICB0aGlzLmdlb2VmZm5ldFNldHplbih0cnVlLCB0cnVlKTtcclxuICB9XHJcblxyXG4gIHB1YmxpYyBjbG9zZSgpOiB2b2lkIHtcclxuICAgIHRoaXMuZ2VvZWZmbmV0U2V0emVuKGZhbHNlLCB0cnVlKTtcclxuICB9XHJcblxyXG4gIHB1YmxpYyB0b2dnbGUoKTogdm9pZCB7XHJcbiAgICB0aGlzLmdlb2VmZm5ldFNldHplbighdGhpcy5fZXhwYW5kZWQsIHRydWUpO1xyXG4gIH1cclxuXHJcbiAgcHVibGljIGdldCBoZWFkZXJJZCgpOiBzdHJpbmcge1xyXG4gICAgcmV0dXJuIGAke3RoaXMuaWR9LWtvcGZgO1xyXG4gIH1cclxuXHJcbiAgcHVibGljIGdldCBpbmhhbHRJZCgpOiBzdHJpbmcge1xyXG4gICAgcmV0dXJuIGAke3RoaXMuaWR9LWluaGFsdGA7XHJcbiAgfVxyXG5cclxuICBwcml2YXRlIGdlb2VmZm5ldFNldHplbihnZW9lZmZuZXQ6IGJvb2xlYW4sIGF1c2dlYmVuOiBib29sZWFuKTogdm9pZCB7XHJcbiAgICBnZW9lZmZuZXQgPSAhIWdlb2VmZm5ldDtcclxuICAgIGlmIChnZW9lZmZuZXQgPT09IHRoaXMuX2V4cGFuZGVkKSB7XHJcbiAgICAgIHJldHVybjtcclxuICAgIH1cclxuICAgIHRoaXMuX2V4cGFuZGVkID0gZ2VvZWZmbmV0O1xyXG4gICAgaWYgKGdlb2VmZm5ldCkge1xyXG4gICAgICB0aGlzLmluaGFsdEVyemV1Z3QgPSB0cnVlO1xyXG4gICAgICB0aGlzLmFjY29yZGlvbj8ucGFuZWxHZW9lZmZuZXQodGhpcyk7XHJcbiAgICB9XHJcbiAgICBpZiAoYXVzZ2ViZW4pIHtcclxuICAgICAgdGhpcy5leHBhbmRlZENoYW5nZS5lbWl0KGdlb2VmZm5ldCk7XHJcbiAgICB9XHJcbiAgICAvLyBvcGVuZWQvY2xvc2VkIGF1Y2ggYmVpbSBTZXR6ZW4gcGVyIElucHV0LCBkYW1pdCB6LiBCLiBOYWNobGFkZW4gYmVpbSBPZWZmbmVuIGluIGplZGVtIEZhbGwgZ3JlaWZ0XHJcbiAgICBpZiAoZ2VvZWZmbmV0KSB7XHJcbiAgICAgIHRoaXMub3BlbmVkLmVtaXQoKTtcclxuICAgIH0gZWxzZSB7XHJcbiAgICAgIHRoaXMuY2xvc2VkLmVtaXQoKTtcclxuICAgIH1cclxuICAgIHRoaXMuenVzdGFuZEdlYWVuZGVydC5uZXh0KCk7XHJcbiAgICB0aGlzLmNkci5tYXJrRm9yQ2hlY2soKTtcclxuICB9XHJcbn1cclxuIiwiPG5nLWNvbnRlbnQgc2VsZWN0PVwibXJkLWV4cGFuc2lvbi1wYW5lbC1oZWFkZXJcIj48L25nLWNvbnRlbnQ+XHJcbjxkaXYgY2xhc3M9XCJtcmQtZXhwYW5zaW9uLXBhbmVsLWtvZXJwZXJcIiByb2xlPVwicmVnaW9uXCIgW2F0dHIuaWRdPVwiaW5oYWx0SWRcIiBbYXR0ci5hcmlhLWxhYmVsbGVkYnldPVwiaGVhZGVySWRcIj5cclxuICA8ZGl2IGNsYXNzPVwibXJkLWV4cGFuc2lvbi1wYW5lbC1pbmhhbHRcIj5cclxuICAgIDxuZy1jb250ZW50PjwvbmctY29udGVudD5cclxuICAgIDxuZy1jb250YWluZXIgKm5nSWY9XCJsYXp5SW5oYWx0ICYmIGluaGFsdEVyemV1Z3RcIiBbbmdUZW1wbGF0ZU91dGxldF09XCJsYXp5SW5oYWx0LnRlbXBsYXRlUmVmXCI+PC9uZy1jb250YWluZXI+XHJcbiAgPC9kaXY+XHJcbjwvZGl2PlxyXG4iXX0=