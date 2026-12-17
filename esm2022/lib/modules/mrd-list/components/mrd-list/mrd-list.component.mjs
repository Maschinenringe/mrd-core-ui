import { ChangeDetectionStrategy, Component, ContentChild, ElementRef, EventEmitter, Input, Output, ViewChild, booleanAttribute, numberAttribute } from '@angular/core';
import { colorAttribute } from '../../../../common/transforms/color-transform';
import { ConfigUtil } from '../../../../common/util/config.util';
import { MrdListItemTemplateDirective } from '../../common/directive/mrd-list-item-template.directive';
import { MrdVirtualScrollComponent } from '../../../mrd-virtual-scroll/components/mrd-virtual-scroll/mrd-virtual-scroll.component';
import { itemSizeAttribute } from '../../../mrd-virtual-scroll/common/transforms/item-size-transform';
import * as i0 from "@angular/core";
import * as i1 from "@angular/common";
import * as i2 from "../../../mrd-virtual-scroll/components/mrd-virtual-scroll/mrd-virtual-scroll.component";
function MrdListComponent_mrd_virtual_scroll_1_Template(rf, ctx) { if (rf & 1) {
    const _r3 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "mrd-virtual-scroll", 2);
    i0.ɵɵlistener("visibleRangeChange", function MrdListComponent_mrd_virtual_scroll_1_Template_mrd_virtual_scroll_visibleRangeChange_0_listener($event) { i0.ɵɵrestoreView(_r3); const ctx_r2 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r2.visibleRangeChange.emit($event)); })("sichtbarerBereichChange", function MrdListComponent_mrd_virtual_scroll_1_Template_mrd_virtual_scroll_sichtbarerBereichChange_0_listener($event) { i0.ɵɵrestoreView(_r3); const ctx_r4 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r4.sichtbarerBereichGeaendert($event)); });
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵproperty("items", ctx_r0.items)("itemSize", ctx_r0.itemSize)("buffer", ctx_r0.buffer)("maxHeight", ctx_r0.maxHeight)("trackBy", ctx_r0.trackBy)("itemTemplate", ctx_r0.itemTemplate == null ? null : ctx_r0.itemTemplate.templateRef);
} }
function MrdListComponent_div_2_ng_container_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementContainer(0);
} }
const _c0 = function (a0, a1) { return { $implicit: a0, index: a1 }; };
function MrdListComponent_div_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 3);
    i0.ɵɵtemplate(1, MrdListComponent_div_2_ng_container_1_Template, 1, 0, "ng-container", 4);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵstyleProp("height", ctx_r1.anheftHoehe, "px")("right", ctx_r1.scrollbarBreite, "px");
    i0.ɵɵclassProp("mrd-list-angeheftet-unten", ctx_r1.anheftPosition === "unten");
    i0.ɵɵadvance(1);
    i0.ɵɵproperty("ngTemplateOutlet", ctx_r1.itemTemplate == null ? null : ctx_r1.itemTemplate.templateRef)("ngTemplateOutletContext", i0.ɵɵpureFunction2(8, _c0, ctx_r1.angeheftet, ctx_r1.anheftIndex));
} }
const _c1 = ["*"];
/**
 * Liste aus `mrd-list-item`s. Ohne `virtualScroll` werden die Eintraege normal projiziert,
 * mit `virtualScroll` kommen sie ueber `[items]` und ein `<ng-template mrdListItem>`.
 * Farben und Trennlinie werden als CSS-Variablen an die Eintraege vererbt.
 */
export class MrdListComponent {
    cdr;
    itemTemplate;
    virtualScrollComponent;
    virtualScrollElement;
    /** Trennlinie unter jedem Eintrag */
    divider = false;
    /** Eintraege sind anklickbar: Zeiger-Cursor und Hover-Farbe */
    selectable = false;
    virtualScroll = false;
    /** Nur mit `virtualScroll` */
    set items(value) {
        this._items = value || [];
        this.anheftIndexBerechnen();
    }
    get items() {
        return this._items;
    }
    _items = [];
    /**
     * Nur mit `virtualScroll`: dieser Eintrag (z. B. die Auswahl) bleibt oben bzw. unten sichtbar, solange er herausgescrollt ist.
     * Erkannt wird er ueber `trackBy`, ohne `trackBy` ueber die Objekt-Identitaet.
     */
    set angeheftet(value) {
        this._angeheftet = value;
        this.anheftIndexBerechnen();
    }
    get angeheftet() {
        return this._angeheftet;
    }
    _angeheftet = null;
    /**
     * Zeilenhoehe in px; mit `virtualScroll` die feste Hoehe (Zahl oder `(item, index) => px` je Eintrag),
     * ohne `virtualScroll` die Mindesthoehe (nur als Zahl)
     */
    itemSize;
    /** Nur mit `virtualScroll`: zusaetzlich gerenderte Zeilen ober- und unterhalb des sichtbaren Bereichs */
    buffer = 5;
    /** Nur mit `virtualScroll`: maximale Hoehe in px, bis dahin waechst die Liste mit ihrem Inhalt */
    maxHeight;
    set trackBy(value) {
        this._trackBy = value;
        this.anheftIndexBerechnen();
    }
    get trackBy() {
        return this._trackBy;
    }
    _trackBy;
    selectedBackgroundColor;
    selectedTextColor;
    hoverColor;
    dividerColor;
    visibleRangeChange = new EventEmitter();
    config = ConfigUtil.getConfig();
    /** Wo der angeheftete Eintrag gerade eingeblendet ist; `null`, solange er in der Liste sichtbar ist */
    anheftPosition = null;
    anheftIndex = -1;
    scrollbarBreite = 0;
    sichtbarerBereich = null;
    constructor(cdr) {
        this.cdr = cdr;
    }
    get mindestZeilenhoehe() {
        return typeof this.itemSize === 'number' ? this.itemSize : this.config.list.itemSize;
    }
    get anheftHoehe() {
        const groesse = this.itemSize ?? this.config.list.itemSize;
        return typeof groesse === 'function' ? groesse(this._angeheftet, this.anheftIndex) : groesse;
    }
    sichtbarerBereichGeaendert(bereich) {
        this.sichtbarerBereich = bereich;
        this.anheftPositionBerechnen();
    }
    /** Nur mit `virtualScroll` wirksam */
    scrollToIndex(index, position = 'nearest', behavior = 'auto') {
        this.virtualScrollComponent?.scrollToIndex(index, position, behavior);
    }
    /** Nur mit `virtualScroll` wirksam */
    checkViewportSize() {
        this.virtualScrollComponent?.checkViewportSize();
    }
    anheftIndexBerechnen() {
        const gesucht = this._angeheftet;
        if (gesucht === null || gesucht === undefined) {
            this.anheftIndex = -1;
        }
        else if (this._trackBy) {
            this.anheftIndex = this._items.findIndex((item, index) => this._trackBy(index, item) === this._trackBy(index, gesucht));
        }
        else {
            this.anheftIndex = this._items.indexOf(gesucht);
        }
        this.anheftPositionBerechnen();
    }
    anheftPositionBerechnen() {
        let position = null;
        if (this.anheftIndex >= 0 && this.sichtbarerBereich && this.sichtbarerBereich.end > 0) {
            if (this.anheftIndex < this.sichtbarerBereich.start) {
                position = 'oben';
            }
            else if (this.anheftIndex >= this.sichtbarerBereich.end) {
                position = 'unten';
            }
        }
        const element = this.virtualScrollElement?.nativeElement;
        // Die Einblendung soll die Scrollbar nicht verdecken
        this.scrollbarBreite = element ? element.offsetWidth - element.clientWidth : 0;
        if (position !== this.anheftPosition) {
            this.anheftPosition = position;
            this.cdr.markForCheck();
        }
    }
    /** @nocollapse */ static ɵfac = function MrdListComponent_Factory(t) { return new (t || MrdListComponent)(i0.ɵɵdirectiveInject(i0.ChangeDetectorRef)); };
    /** @nocollapse */ static ɵcmp = /** @pureOrBreakMyCode */ i0.ɵɵdefineComponent({ type: MrdListComponent, selectors: [["mrd-list"]], contentQueries: function MrdListComponent_ContentQueries(rf, ctx, dirIndex) { if (rf & 1) {
            i0.ɵɵcontentQuery(dirIndex, MrdListItemTemplateDirective, 5);
        } if (rf & 2) {
            let _t;
            i0.ɵɵqueryRefresh(_t = i0.ɵɵloadQuery()) && (ctx.itemTemplate = _t.first);
        } }, viewQuery: function MrdListComponent_Query(rf, ctx) { if (rf & 1) {
            i0.ɵɵviewQuery(MrdVirtualScrollComponent, 5);
            i0.ɵɵviewQuery(MrdVirtualScrollComponent, 5, ElementRef);
        } if (rf & 2) {
            let _t;
            i0.ɵɵqueryRefresh(_t = i0.ɵɵloadQuery()) && (ctx.virtualScrollComponent = _t.first);
            i0.ɵɵqueryRefresh(_t = i0.ɵɵloadQuery()) && (ctx.virtualScrollElement = _t.first);
        } }, hostAttrs: ["role", "list"], hostVars: 14, hostBindings: function MrdListComponent_HostBindings(rf, ctx) { if (rf & 2) {
            i0.ɵɵstyleProp("--mrd-list-item-height", ctx.mindestZeilenhoehe + "px")("--mrd-list-selected-background", ctx.selectedBackgroundColor || ctx.config.list.selectedBackgroundColor)("--mrd-list-selected-text", ctx.selectedTextColor || ctx.config.list.selectedTextColor)("--mrd-list-hover", ctx.selectable ? ctx.hoverColor || ctx.config.list.hoverColor : "transparent")("--mrd-list-cursor", ctx.selectable ? "pointer" : "default")("--mrd-list-divider", ctx.divider ? "1px solid " + (ctx.dividerColor || ctx.config.list.dividerColor) : "none");
            i0.ɵɵclassProp("mrd-list-virtual", ctx.virtualScroll);
        } }, inputs: { divider: ["divider", "divider", booleanAttribute], selectable: ["selectable", "selectable", booleanAttribute], virtualScroll: ["virtualScroll", "virtualScroll", booleanAttribute], items: "items", angeheftet: "angeheftet", itemSize: ["itemSize", "itemSize", itemSizeAttribute], buffer: ["buffer", "buffer", numberAttribute], maxHeight: ["maxHeight", "maxHeight", numberAttribute], trackBy: "trackBy", selectedBackgroundColor: ["selectedBackgroundColor", "selectedBackgroundColor", colorAttribute], selectedTextColor: ["selectedTextColor", "selectedTextColor", colorAttribute], hoverColor: ["hoverColor", "hoverColor", colorAttribute], dividerColor: ["dividerColor", "dividerColor", colorAttribute] }, outputs: { visibleRangeChange: "visibleRangeChange" }, features: [i0.ɵɵInputTransformsFeature], ngContentSelectors: _c1, decls: 3, vars: 2, consts: [["class", "mrd-list-virtual-scroll", 3, "items", "itemSize", "buffer", "maxHeight", "trackBy", "itemTemplate", "visibleRangeChange", "sichtbarerBereichChange", 4, "ngIf"], ["class", "mrd-list-angeheftet", 3, "mrd-list-angeheftet-unten", "height", "right", 4, "ngIf"], [1, "mrd-list-virtual-scroll", 3, "items", "itemSize", "buffer", "maxHeight", "trackBy", "itemTemplate", "visibleRangeChange", "sichtbarerBereichChange"], [1, "mrd-list-angeheftet"], [4, "ngTemplateOutlet", "ngTemplateOutletContext"]], template: function MrdListComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵprojectionDef();
            i0.ɵɵprojection(0);
            i0.ɵɵtemplate(1, MrdListComponent_mrd_virtual_scroll_1_Template, 1, 6, "mrd-virtual-scroll", 0);
            i0.ɵɵtemplate(2, MrdListComponent_div_2_Template, 2, 11, "div", 1);
        } if (rf & 2) {
            i0.ɵɵadvance(1);
            i0.ɵɵproperty("ngIf", ctx.virtualScroll);
            i0.ɵɵadvance(1);
            i0.ɵɵproperty("ngIf", ctx.virtualScroll && ctx.anheftPosition);
        } }, dependencies: [i1.NgIf, i1.NgTemplateOutlet, i2.MrdVirtualScrollComponent], styles: ["[_nghost-%COMP%]{display:block}.mrd-list-virtual[_nghost-%COMP%]{display:flex;flex-direction:column;position:relative;min-height:0}.mrd-list-virtual[_nghost-%COMP%]   .mrd-list-virtual-scroll[_ngcontent-%COMP%]{flex:1 1 auto;min-height:0}.mrd-list-angeheftet[_ngcontent-%COMP%]{position:absolute;top:0;left:0;z-index:1;overflow:hidden;background-color:#fff;box-shadow:0 2px 4px #0003}.mrd-list-angeheftet.mrd-list-angeheftet-unten[_ngcontent-%COMP%]{top:auto;bottom:0;box-shadow:0 -2px 4px #0003}"], changeDetection: 0 });
}
(function () { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(MrdListComponent, [{
        type: Component,
        args: [{ selector: 'mrd-list', host: {
                    'role': 'list',
                    '[class.mrd-list-virtual]': 'virtualScroll',
                    '[style.--mrd-list-item-height]': "mindestZeilenhoehe + 'px'",
                    '[style.--mrd-list-selected-background]': 'selectedBackgroundColor || config.list.selectedBackgroundColor',
                    '[style.--mrd-list-selected-text]': 'selectedTextColor || config.list.selectedTextColor',
                    '[style.--mrd-list-hover]': "selectable ? (hoverColor || config.list.hoverColor) : 'transparent'",
                    '[style.--mrd-list-cursor]': "selectable ? 'pointer' : 'default'",
                    '[style.--mrd-list-divider]': "divider ? '1px solid ' + (dividerColor || config.list.dividerColor) : 'none'"
                }, changeDetection: ChangeDetectionStrategy.OnPush, template: "<ng-content></ng-content>\r\n<mrd-virtual-scroll *ngIf=\"virtualScroll\"\r\n  class=\"mrd-list-virtual-scroll\"\r\n  [items]=\"items\"\r\n  [itemSize]=\"itemSize\"\r\n  [buffer]=\"buffer\"\r\n  [maxHeight]=\"maxHeight\"\r\n  [trackBy]=\"trackBy\"\r\n  [itemTemplate]=\"itemTemplate?.templateRef\"\r\n  (visibleRangeChange)=\"visibleRangeChange.emit($event)\"\r\n  (sichtbarerBereichChange)=\"sichtbarerBereichGeaendert($event)\">\r\n</mrd-virtual-scroll>\r\n<div *ngIf=\"virtualScroll && anheftPosition\"\r\n  class=\"mrd-list-angeheftet\"\r\n  [class.mrd-list-angeheftet-unten]=\"anheftPosition === 'unten'\"\r\n  [style.height.px]=\"anheftHoehe\"\r\n  [style.right.px]=\"scrollbarBreite\">\r\n  <ng-container *ngTemplateOutlet=\"itemTemplate?.templateRef; context: {$implicit: angeheftet, index: anheftIndex}\"></ng-container>\r\n</div>\r\n", styles: [":host{display:block}:host(.mrd-list-virtual){display:flex;flex-direction:column;position:relative;min-height:0}:host(.mrd-list-virtual) .mrd-list-virtual-scroll{flex:1 1 auto;min-height:0}.mrd-list-angeheftet{position:absolute;top:0;left:0;z-index:1;overflow:hidden;background-color:#fff;box-shadow:0 2px 4px #0003}.mrd-list-angeheftet.mrd-list-angeheftet-unten{top:auto;bottom:0;box-shadow:0 -2px 4px #0003}\n"] }]
    }], function () { return [{ type: i0.ChangeDetectorRef }]; }, { itemTemplate: [{
            type: ContentChild,
            args: [MrdListItemTemplateDirective]
        }], virtualScrollComponent: [{
            type: ViewChild,
            args: [MrdVirtualScrollComponent]
        }], virtualScrollElement: [{
            type: ViewChild,
            args: [MrdVirtualScrollComponent, { read: ElementRef }]
        }], divider: [{
            type: Input,
            args: [{ transform: booleanAttribute }]
        }], selectable: [{
            type: Input,
            args: [{ transform: booleanAttribute }]
        }], virtualScroll: [{
            type: Input,
            args: [{ transform: booleanAttribute }]
        }], items: [{
            type: Input
        }], angeheftet: [{
            type: Input
        }], itemSize: [{
            type: Input,
            args: [{ transform: itemSizeAttribute }]
        }], buffer: [{
            type: Input,
            args: [{ transform: numberAttribute }]
        }], maxHeight: [{
            type: Input,
            args: [{ transform: numberAttribute }]
        }], trackBy: [{
            type: Input
        }], selectedBackgroundColor: [{
            type: Input,
            args: [{ transform: colorAttribute }]
        }], selectedTextColor: [{
            type: Input,
            args: [{ transform: colorAttribute }]
        }], hoverColor: [{
            type: Input,
            args: [{ transform: colorAttribute }]
        }], dividerColor: [{
            type: Input,
            args: [{ transform: colorAttribute }]
        }], visibleRangeChange: [{
            type: Output
        }] }); })();
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibXJkLWxpc3QuY29tcG9uZW50LmpzIiwic291cmNlUm9vdCI6IiIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vcHJvamVjdHMvbXJkLWNvcmUtdWkvc3JjL2xpYi9tb2R1bGVzL21yZC1saXN0L2NvbXBvbmVudHMvbXJkLWxpc3QvbXJkLWxpc3QuY29tcG9uZW50LnRzIiwiLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vcHJvamVjdHMvbXJkLWNvcmUtdWkvc3JjL2xpYi9tb2R1bGVzL21yZC1saXN0L2NvbXBvbmVudHMvbXJkLWxpc3QvbXJkLWxpc3QuY29tcG9uZW50Lmh0bWwiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUEsT0FBTyxFQUFFLHVCQUF1QixFQUFxQixTQUFTLEVBQUUsWUFBWSxFQUFFLFVBQVUsRUFBRSxZQUFZLEVBQUUsS0FBSyxFQUFFLE1BQU0sRUFBbUIsU0FBUyxFQUFFLGdCQUFnQixFQUFFLGVBQWUsRUFBRSxNQUFNLGVBQWUsQ0FBQztBQUM1TSxPQUFPLEVBQUUsY0FBYyxFQUFFLE1BQU0sK0NBQStDLENBQUM7QUFFL0UsT0FBTyxFQUFFLFVBQVUsRUFBRSxNQUFNLHFDQUFxQyxDQUFDO0FBQ2pFLE9BQU8sRUFBRSw0QkFBNEIsRUFBRSxNQUFNLHlEQUF5RCxDQUFDO0FBQ3ZHLE9BQU8sRUFBRSx5QkFBeUIsRUFBRSxNQUFNLHdGQUF3RixDQUFDO0FBRW5JLE9BQU8sRUFBRSxpQkFBaUIsRUFBRSxNQUFNLG1FQUFtRSxDQUFDOzs7Ozs7SUNOdEcsNkNBU2lFO0lBRC9ELHdOQUFzQixlQUFBLHNDQUErQixDQUFBLElBQUMscU5BQzNCLGVBQUEseUNBQWtDLENBQUEsSUFEUDtJQUV4RCxpQkFBcUI7OztJQVJuQixvQ0FBZSw2QkFBQSx5QkFBQSwrQkFBQSwyQkFBQSxzRkFBQTs7O0lBY2Ysd0JBQWlJOzs7O0lBTG5JLDhCQUlxQztJQUNuQyx5RkFBaUk7SUFDbkksaUJBQU07OztJQUhKLGtEQUErQix1Q0FBQTtJQUQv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bnRlbnQiOlsiaW1wb3J0IHsgQ2hhbmdlRGV0ZWN0aW9uU3RyYXRlZ3ksIENoYW5nZURldGVjdG9yUmVmLCBDb21wb25lbnQsIENvbnRlbnRDaGlsZCwgRWxlbWVudFJlZiwgRXZlbnRFbWl0dGVyLCBJbnB1dCwgT3V0cHV0LCBUcmFja0J5RnVuY3Rpb24sIFZpZXdDaGlsZCwgYm9vbGVhbkF0dHJpYnV0ZSwgbnVtYmVyQXR0cmlidXRlIH0gZnJvbSAnQGFuZ3VsYXIvY29yZSc7XHJcbmltcG9ydCB7IGNvbG9yQXR0cmlidXRlIH0gZnJvbSAnLi4vLi4vLi4vLi4vY29tbW9uL3RyYW5zZm9ybXMvY29sb3ItdHJhbnNmb3JtJztcclxuaW1wb3J0IHsgTXJkQ29uZmlnTW9kZWwgfSBmcm9tICcuLi8uLi8uLi8uLi9jb21tb24vbW9kZWwvY29uZmlnLm1vZGVsJztcclxuaW1wb3J0IHsgQ29uZmlnVXRpbCB9IGZyb20gJy4uLy4uLy4uLy4uL2NvbW1vbi91dGlsL2NvbmZpZy51dGlsJztcclxuaW1wb3J0IHsgTXJkTGlzdEl0ZW1UZW1wbGF0ZURpcmVjdGl2ZSB9IGZyb20gJy4uLy4uL2NvbW1vbi9kaXJlY3RpdmUvbXJkLWxpc3QtaXRlbS10ZW1wbGF0ZS5kaXJlY3RpdmUnO1xyXG5pbXBvcnQgeyBNcmRWaXJ0dWFsU2Nyb2xsQ29tcG9uZW50IH0gZnJvbSAnLi4vLi4vLi4vbXJkLXZpcnR1YWwtc2Nyb2xsL2NvbXBvbmVudHMvbXJkLXZpcnR1YWwtc2Nyb2xsL21yZC12aXJ0dWFsLXNjcm9sbC5jb21wb25lbnQnO1xyXG5pbXBvcnQgeyBNcmRWaXJ0dWFsU2Nyb2xsSXRlbVNpemUsIE1yZFZpcnR1YWxTY3JvbGxQb3NpdGlvbiwgTXJkVmlydHVhbFNjcm9sbFJhbmdlIH0gZnJvbSAnLi4vLi4vLi4vbXJkLXZpcnR1YWwtc2Nyb2xsL2NvbW1vbi9tb2RlbC9tcmQtdmlydHVhbC1zY3JvbGwubW9kZWwnO1xyXG5pbXBvcnQgeyBpdGVtU2l6ZUF0dHJpYnV0ZSB9IGZyb20gJy4uLy4uLy4uL21yZC12aXJ0dWFsLXNjcm9sbC9jb21tb24vdHJhbnNmb3Jtcy9pdGVtLXNpemUtdHJhbnNmb3JtJztcclxuXHJcbi8qKlxyXG4gKiBMaXN0ZSBhdXMgYG1yZC1saXN0LWl0ZW1gcy4gT2huZSBgdmlydHVhbFNjcm9sbGAgd2VyZGVuIGRpZSBFaW50cmFlZ2Ugbm9ybWFsIHByb2ppemllcnQsXHJcbiAqIG1pdCBgdmlydHVhbFNjcm9sbGAga29tbWVuIHNpZSB1ZWJlciBgW2l0ZW1zXWAgdW5kIGVpbiBgPG5nLXRlbXBsYXRlIG1yZExpc3RJdGVtPmAuXHJcbiAqIEZhcmJlbiB1bmQgVHJlbm5saW5pZSB3ZXJkZW4gYWxzIENTUy1WYXJpYWJsZW4gYW4gZGllIEVpbnRyYWVnZSB2ZXJlcmJ0LlxyXG4gKi9cclxuQENvbXBvbmVudCh7XHJcbiAgc2VsZWN0b3I6ICdtcmQtbGlzdCcsXHJcbiAgdGVtcGxhdGVVcmw6ICcuL21yZC1saXN0LmNvbXBvbmVudC5odG1sJyxcclxuICBzdHlsZVVybHM6IFsnLi9tcmQtbGlzdC5jb21wb25lbnQuc2NzcyddLFxyXG4gIGhvc3Q6IHtcclxuICAgICdyb2xlJzogJ2xpc3QnLFxyXG4gICAgJ1tjbGFzcy5tcmQtbGlzdC12aXJ0dWFsXSc6ICd2aXJ0dWFsU2Nyb2xsJyxcclxuICAgICdbc3R5bGUuLS1tcmQtbGlzdC1pdGVtLWhlaWdodF0nOiBcIm1pbmRlc3RaZWlsZW5ob2VoZSArICdweCdcIixcclxuICAgICdbc3R5bGUuLS1tcmQtbGlzdC1zZWxlY3RlZC1iYWNrZ3JvdW5kXSc6ICdzZWxlY3RlZEJhY2tncm91bmRDb2xvciB8fCBjb25maWcubGlzdC5zZWxlY3RlZEJhY2tncm91bmRDb2xvcicsXHJcbiAgICAnW3N0eWxlLi0tbXJkLWxpc3Qtc2VsZWN0ZWQtdGV4dF0nOiAnc2VsZWN0ZWRUZXh0Q29sb3IgfHwgY29uZmlnLmxpc3Quc2VsZWN0ZWRUZXh0Q29sb3InLFxyXG4gICAgJ1tzdHlsZS4tLW1yZC1saXN0LWhvdmVyXSc6IFwic2VsZWN0YWJsZSA/IChob3ZlckNvbG9yIHx8IGNvbmZpZy5saXN0LmhvdmVyQ29sb3IpIDogJ3RyYW5zcGFyZW50J1wiLFxyXG4gICAgJ1tzdHlsZS4tLW1yZC1saXN0LWN1cnNvcl0nOiBcInNlbGVjdGFibGUgPyAncG9pbnRlcicgOiAnZGVmYXVsdCdcIixcclxuICAgICdbc3R5bGUuLS1tcmQtbGlzdC1kaXZpZGVyXSc6IFwiZGl2aWRlciA/ICcxcHggc29saWQgJyArIChkaXZpZGVyQ29sb3IgfHwgY29uZmlnLmxpc3QuZGl2aWRlckNvbG9yKSA6ICdub25lJ1wiXHJcbiAgfSxcclxuICBjaGFuZ2VEZXRlY3Rpb246IENoYW5nZURldGVjdGlvblN0cmF0ZWd5Lk9uUHVzaFxyXG59KVxyXG5leHBvcnQgY2xhc3MgTXJkTGlzdENvbXBvbmVudDxUID0gYW55PiB7XHJcblxyXG4gIEBDb250ZW50Q2hpbGQoTXJkTGlzdEl0ZW1UZW1wbGF0ZURpcmVjdGl2ZSkgcHVibGljIGl0ZW1UZW1wbGF0ZTogTXJkTGlzdEl0ZW1UZW1wbGF0ZURpcmVjdGl2ZTxUPjtcclxuXHJcbiAgQFZpZXdDaGlsZChNcmRWaXJ0dWFsU2Nyb2xsQ29tcG9uZW50KSBwcml2YXRlIHZpcnR1YWxTY3JvbGxDb21wb25lbnQ6IE1yZFZpcnR1YWxTY3JvbGxDb21wb25lbnQ8VD47XHJcblxyXG4gIEBWaWV3Q2hpbGQoTXJkVmlydHVhbFNjcm9sbENvbXBvbmVudCwge3JlYWQ6IEVsZW1lbnRSZWZ9KSBwcml2YXRlIHZpcnR1YWxTY3JvbGxFbGVtZW50OiBFbGVtZW50UmVmPEhUTUxFbGVtZW50PjtcclxuXHJcbiAgLyoqIFRyZW5ubGluaWUgdW50ZXIgamVkZW0gRWludHJhZyAqL1xyXG4gIEBJbnB1dCh7dHJhbnNmb3JtOiBib29sZWFuQXR0cmlidXRlfSkgcHVibGljIGRpdmlkZXI6IGJvb2xlYW4gPSBmYWxzZTtcclxuXHJcbiAgLyoqIEVpbnRyYWVnZSBzaW5kIGFua2xpY2tiYXI6IFplaWdlci1DdXJzb3IgdW5kIEhvdmVyLUZhcmJlICovXHJcbiAgQElucHV0KHt0cmFuc2Zvcm06IGJvb2xlYW5BdHRyaWJ1dGV9KSBwdWJsaWMgc2VsZWN0YWJsZTogYm9vbGVhbiA9IGZhbHNlO1xyXG5cclxuICBASW5wdXQoe3RyYW5zZm9ybTogYm9vbGVhbkF0dHJpYnV0ZX0pIHB1YmxpYyB2aXJ0dWFsU2Nyb2xsOiBib29sZWFuID0gZmFsc2U7XHJcblxyXG4gIC8qKiBOdXIgbWl0IGB2aXJ0dWFsU2Nyb2xsYCAqL1xyXG4gIEBJbnB1dCgpIHB1YmxpYyBzZXQgaXRlbXModmFsdWU6IFRbXSkge1xyXG4gICAgdGhpcy5faXRlbXMgPSB2YWx1ZSB8fCBbXTtcclxuICAgIHRoaXMuYW5oZWZ0SW5kZXhCZXJlY2huZW4oKTtcclxuICB9XHJcbiAgcHVibGljIGdldCBpdGVtcygpOiBUW10ge1xyXG4gICAgcmV0dXJuIHRoaXMuX2l0ZW1zO1xyXG4gIH1cclxuICBwcml2YXRlIF9pdGVtczogVFtdID0gW107XHJcblxyXG4gIC8qKlxyXG4gICAqIE51ciBtaXQgYHZpcnR1YWxTY3JvbGxgOiBkaWVzZXIgRWludHJhZyAoei4gQi4gZGllIEF1c3dhaGwpIGJsZWlidCBvYmVuIGJ6dy4gdW50ZW4gc2ljaHRiYXIsIHNvbGFuZ2UgZXIgaGVyYXVzZ2VzY3JvbGx0IGlzdC5cclxuICAgKiBFcmthbm50IHdpcmQgZXIgdWViZXIgYHRyYWNrQnlgLCBvaG5lIGB0cmFja0J5YCB1ZWJlciBkaWUgT2JqZWt0LUlkZW50aXRhZXQuXHJcbiAgICovXHJcbiAgQElucHV0KCkgcHVibGljIHNldCBhbmdlaGVmdGV0KHZhbHVlOiBUKSB7XHJcbiAgICB0aGlzLl9hbmdlaGVmdGV0ID0gdmFsdWU7XHJcbiAgICB0aGlzLmFuaGVmdEluZGV4QmVyZWNobmVuKCk7XHJcbiAgfVxyXG4gIHB1YmxpYyBnZXQgYW5nZWhlZnRldCgpOiBUIHtcclxuICAgIHJldHVybiB0aGlzLl9hbmdlaGVmdGV0O1xyXG4gIH1cclxuICBwcml2YXRlIF9hbmdlaGVmdGV0OiBUID0gbnVsbDtcclxuXHJcbiAgLyoqXHJcbiAgICogWmVpbGVuaG9laGUgaW4gcHg7IG1pdCBgdmlydHVhbFNjcm9sbGAgZGllIGZlc3RlIEhvZWhlIChaYWhsIG9kZXIgYChpdGVtLCBpbmRleCkgPT4gcHhgIGplIEVpbnRyYWcpLFxyXG4gICAqIG9obmUgYHZpcnR1YWxTY3JvbGxgIGRpZSBNaW5kZXN0aG9laGUgKG51ciBhbHMgWmFobClcclxuICAgKi9cclxuICBASW5wdXQoe3RyYW5zZm9ybTogaXRlbVNpemVBdHRyaWJ1dGV9KSBwdWJsaWMgaXRlbVNpemU6IE1yZFZpcnR1YWxTY3JvbGxJdGVtU2l6ZTxUPjtcclxuXHJcbiAgLyoqIE51ciBtaXQgYHZpcnR1YWxTY3JvbGxgOiB6dXNhZXR6bGljaCBnZXJlbmRlcnRlIFplaWxlbiBvYmVyLSB1bmQgdW50ZXJoYWxiIGRlcyBzaWNodGJhcmVuIEJlcmVpY2hzICovXHJcbiAgQElucHV0KHt0cmFuc2Zvcm06IG51bWJlckF0dHJpYnV0ZX0pIHB1YmxpYyBidWZmZXI6IG51bWJlciA9IDU7XHJcblxyXG4gIC8qKiBOdXIgbWl0IGB2aXJ0dWFsU2Nyb2xsYDogbWF4aW1hbGUgSG9laGUgaW4gcHgsIGJpcyBkYWhpbiB3YWVjaHN0IGRpZSBMaXN0ZSBtaXQgaWhyZW0gSW5oYWx0ICovXHJcbiAgQElucHV0KHt0cmFuc2Zvcm06IG51bWJlckF0dHJpYnV0ZX0pIHB1YmxpYyBtYXhIZWlnaHQ6IG51bWJlcjtcclxuXHJcbiAgQElucHV0KCkgcHVibGljIHNldCB0cmFja0J5KHZhbHVlOiBUcmFja0J5RnVuY3Rpb248VD4pIHtcclxuICAgIHRoaXMuX3RyYWNrQnkgPSB2YWx1ZTtcclxuICAgIHRoaXMuYW5oZWZ0SW5kZXhCZXJlY2huZW4oKTtcclxuICB9XHJcbiAgcHVibGljIGdldCB0cmFja0J5KCk6IFRyYWNrQnlGdW5jdGlvbjxUPiB7XHJcbiAgICByZXR1cm4gdGhpcy5fdHJhY2tCeTtcclxuICB9XHJcbiAgcHJpdmF0ZSBfdHJhY2tCeTogVHJhY2tCeUZ1bmN0aW9uPFQ+O1xyXG5cclxuICBASW5wdXQoe3RyYW5zZm9ybTogY29sb3JBdHRyaWJ1dGV9KSBwdWJsaWMgc2VsZWN0ZWRCYWNrZ3JvdW5kQ29sb3I6IHN0cmluZztcclxuXHJcbiAgQElucHV0KHt0cmFuc2Zvcm06IGNvbG9yQXR0cmlidXRlfSkgcHVibGljIHNlbGVjdGVkVGV4dENvbG9yOiBzdHJpbmc7XHJcblxyXG4gIEBJbnB1dCh7dHJhbnNmb3JtOiBjb2xvckF0dHJpYnV0ZX0pIHB1YmxpYyBob3ZlckNvbG9yOiBzdHJpbmc7XHJcblxyXG4gIEBJbnB1dCh7dHJhbnNmb3JtOiBjb2xvckF0dHJpYnV0ZX0pIHB1YmxpYyBkaXZpZGVyQ29sb3I6IHN0cmluZztcclxuXHJcbiAgQE91dHB1dCgpIHB1YmxpYyB2aXNpYmxlUmFuZ2VDaGFuZ2U6IEV2ZW50RW1pdHRlcjxNcmRWaXJ0dWFsU2Nyb2xsUmFuZ2U+ID0gbmV3IEV2ZW50RW1pdHRlcjxNcmRWaXJ0dWFsU2Nyb2xsUmFuZ2U+KCk7XHJcblxyXG4gIHB1YmxpYyByZWFkb25seSBjb25maWc6IE1yZENvbmZpZ01vZGVsID0gQ29uZmlnVXRpbC5nZXRDb25maWcoKTtcclxuXHJcbiAgLyoqIFdvIGRlciBhbmdlaGVmdGV0ZSBFaW50cmFnIGdlcmFkZSBlaW5nZWJsZW5kZXQgaXN0OyBgbnVsbGAsIHNvbGFuZ2UgZXIgaW4gZGVyIExpc3RlIHNpY2h0YmFyIGlzdCAqL1xyXG4gIHB1YmxpYyBhbmhlZnRQb3NpdGlvbjogJ29iZW4nIHwgJ3VudGVuJyB8IG51bGwgPSBudWxsO1xyXG4gIHB1YmxpYyBhbmhlZnRJbmRleDogbnVtYmVyID0gLTE7XHJcbiAgcHVibGljIHNjcm9sbGJhckJyZWl0ZTogbnVtYmVyID0gMDtcclxuXHJcbiAgcHJpdmF0ZSBzaWNodGJhcmVyQmVyZWljaDogTXJkVmlydHVhbFNjcm9sbFJhbmdlID0gbnVsbDtcclxuXHJcbiAgY29uc3RydWN0b3IoXHJcbiAgICBwcml2YXRlIGNkcjogQ2hhbmdlRGV0ZWN0b3JSZWZcclxuICApIHt9XHJcblxyXG4gIHB1YmxpYyBnZXQgbWluZGVzdFplaWxlbmhvZWhlKCk6IG51bWJlciB7XHJcbiAgICByZXR1cm4gdHlwZW9mIHRoaXMuaXRlbVNpemUgPT09ICdudW1iZXInID8gdGhpcy5pdGVtU2l6ZSA6IHRoaXMuY29uZmlnLmxpc3QuaXRlbVNpemU7XHJcbiAgfVxyXG5cclxuICBwdWJsaWMgZ2V0IGFuaGVmdEhvZWhlKCk6IG51bWJlciB7XHJcbiAgICBjb25zdCBncm9lc3NlID0gdGhpcy5pdGVtU2l6ZSA/PyB0aGlzLmNvbmZpZy5saXN0Lml0ZW1TaXplO1xyXG4gICAgcmV0dXJuIHR5cGVvZiBncm9lc3NlID09PSAnZnVuY3Rpb24nID8gZ3JvZXNzZSh0aGlzLl9hbmdlaGVmdGV0LCB0aGlzLmFuaGVmdEluZGV4KSA6IGdyb2Vzc2U7XHJcbiAgfVxyXG5cclxuICBwdWJsaWMgc2ljaHRiYXJlckJlcmVpY2hHZWFlbmRlcnQoYmVyZWljaDogTXJkVmlydHVhbFNjcm9sbFJhbmdlKTogdm9pZCB7XHJcbiAgICB0aGlzLnNpY2h0YmFyZXJCZXJlaWNoID0gYmVyZWljaDtcclxuICAgIHRoaXMuYW5oZWZ0UG9zaXRpb25CZXJlY2huZW4oKTtcclxuICB9XHJcblxyXG4gIC8qKiBOdXIgbWl0IGB2aXJ0dWFsU2Nyb2xsYCB3aXJrc2FtICovXHJcbiAgcHVibGljIHNjcm9sbFRvSW5kZXgoaW5kZXg6IG51bWJlciwgcG9zaXRpb246IE1yZFZpcnR1YWxTY3JvbGxQb3NpdGlvbiA9ICduZWFyZXN0JywgYmVoYXZpb3I6IFNjcm9sbEJlaGF2aW9yID0gJ2F1dG8nKTogdm9pZCB7XHJcbiAgICB0aGlzLnZpcnR1YWxTY3JvbGxDb21wb25lbnQ/LnNjcm9sbFRvSW5kZXgoaW5kZXgsIHBvc2l0aW9uLCBiZWhhdmlvcik7XHJcbiAgfVxyXG5cclxuICAvKiogTnVyIG1pdCBgdmlydHVhbFNjcm9sbGAgd2lya3NhbSAqL1xyXG4gIHB1YmxpYyBjaGVja1ZpZXdwb3J0U2l6ZSgpOiB2b2lkIHtcclxuICAgIHRoaXMudmlydHVhbFNjcm9sbENvbXBvbmVudD8uY2hlY2tWaWV3cG9ydFNpemUoKTtcclxuICB9XHJcblxyXG4gIHByaXZhdGUgYW5oZWZ0SW5kZXhCZXJlY2huZW4oKTogdm9pZCB7XHJcbiAgICBjb25zdCBnZXN1Y2h0ID0gdGhpcy5fYW5nZWhlZnRldDtcclxuICAgIGlmIChnZXN1Y2h0ID09PSBudWxsIHx8IGdlc3VjaHQgPT09IHVuZGVmaW5lZCkge1xyXG4gICAgICB0aGlzLmFuaGVmdEluZGV4ID0gLTE7XHJcbiAgICB9IGVsc2UgaWYgKHRoaXMuX3RyYWNrQnkpIHtcclxuICAgICAgdGhpcy5hbmhlZnRJbmRleCA9IHRoaXMuX2l0ZW1zLmZpbmRJbmRleCgoaXRlbTogVCwgaW5kZXg6IG51bWJlcikgPT4gdGhpcy5fdHJhY2tCeShpbmRleCwgaXRlbSkgPT09IHRoaXMuX3RyYWNrQnkoaW5kZXgsIGdlc3VjaHQpKTtcclxuICAgIH0gZWxzZSB7XHJcbiAgICAgIHRoaXMuYW5oZWZ0SW5kZXggPSB0aGlzLl9pdGVtcy5pbmRleE9mKGdlc3VjaHQpO1xyXG4gICAgfVxyXG4gICAgdGhpcy5hbmhlZnRQb3NpdGlvbkJlcmVjaG5lbigpO1xyXG4gIH1cclxuXHJcbiAgcHJpdmF0ZSBhbmhlZnRQb3NpdGlvbkJlcmVjaG5lbigpOiB2b2lkIHtcclxuICAgIGxldCBwb3NpdGlvbjogJ29iZW4nIHwgJ3VudGVuJyB8IG51bGwgPSBudWxsO1xyXG4gICAgaWYgKHRoaXMuYW5oZWZ0SW5kZXggPj0gMCAmJiB0aGlzLnNpY2h0YmFyZXJCZXJlaWNoICYmIHRoaXMuc2ljaHRiYXJlckJlcmVpY2guZW5kID4gMCkge1xyXG4gICAgICBpZiAodGhpcy5hbmhlZnRJbmRleCA8IHRoaXMuc2ljaHRiYXJlckJlcmVpY2guc3RhcnQpIHtcclxuICAgICAgICBwb3NpdGlvbiA9ICdvYmVuJztcclxuICAgICAgfSBlbHNlIGlmICh0aGlzLmFuaGVmdEluZGV4ID49IHRoaXMuc2ljaHRiYXJlckJlcmVpY2guZW5kKSB7XHJcbiAgICAgICAgcG9zaXRpb24gPSAndW50ZW4nO1xyXG4gICAgICB9XHJcbiAgICB9XHJcbiAgICBjb25zdCBlbGVtZW50ID0gdGhpcy52aXJ0dWFsU2Nyb2xsRWxlbWVudD8ubmF0aXZlRWxlbWVudDtcclxuICAgIC8vIERpZSBFaW5ibGVuZHVuZyBzb2xsIGRpZSBTY3JvbGxiYXIgbmljaHQgdmVyZGVja2VuXHJcbiAgICB0aGlzLnNjcm9sbGJhckJyZWl0ZSA9IGVsZW1lbnQgPyBlbGVtZW50Lm9mZnNldFdpZHRoIC0gZWxlbWVudC5jbGllbnRXaWR0aCA6IDA7XHJcbiAgICBpZiAocG9zaXRpb24gIT09IHRoaXMuYW5oZWZ0UG9zaXRpb24pIHtcclxuICAgICAgdGhpcy5hbmhlZnRQb3NpdGlvbiA9IHBvc2l0aW9uO1xyXG4gICAgICB0aGlzLmNkci5tYXJrRm9yQ2hlY2soKTtcclxuICAgIH1cclxuICB9XHJcbn1cclxuIiwiPG5nLWNvbnRlbnQ+PC9uZy1jb250ZW50PlxyXG48bXJkLXZpcnR1YWwtc2Nyb2xsICpuZ0lmPVwidmlydHVhbFNjcm9sbFwiXHJcbiAgY2xhc3M9XCJtcmQtbGlzdC12aXJ0dWFsLXNjcm9sbFwiXHJcbiAgW2l0ZW1zXT1cIml0ZW1zXCJcclxuICBbaXRlbVNpemVdPVwiaXRlbVNpemVcIlxyXG4gIFtidWZmZXJdPVwiYnVmZmVyXCJcclxuICBbbWF4SGVpZ2h0XT1cIm1heEhlaWdodFwiXHJcbiAgW3RyYWNrQnldPVwidHJhY2tCeVwiXHJcbiAgW2l0ZW1UZW1wbGF0ZV09XCJpdGVtVGVtcGxhdGU/LnRlbXBsYXRlUmVmXCJcclxuICAodmlzaWJsZVJhbmdlQ2hhbmdlKT1cInZpc2libGVSYW5nZUNoYW5nZS5lbWl0KCRldmVudClcIlxyXG4gIChzaWNodGJhcmVyQmVyZWljaENoYW5nZSk9XCJzaWNodGJhcmVyQmVyZWljaEdlYWVuZGVydCgkZXZlbnQpXCI+XHJcbjwvbXJkLXZpcnR1YWwtc2Nyb2xsPlxyXG48ZGl2ICpuZ0lmPVwidmlydHVhbFNjcm9sbCAmJiBhbmhlZnRQb3NpdGlvblwiXHJcbiAgY2xhc3M9XCJtcmQtbGlzdC1hbmdlaGVmdGV0XCJcclxuICBbY2xhc3MubXJkLWxpc3QtYW5nZWhlZnRldC11bnRlbl09XCJhbmhlZnRQb3NpdGlvbiA9PT0gJ3VudGVuJ1wiXHJcbiAgW3N0eWxlLmhlaWdodC5weF09XCJhbmhlZnRIb2VoZVwiXHJcbiAgW3N0eWxlLnJpZ2h0LnB4XT1cInNjcm9sbGJhckJyZWl0ZVwiPlxyXG4gIDxuZy1jb250YWluZXIgKm5nVGVtcGxhdGVPdXRsZXQ9XCJpdGVtVGVtcGxhdGU/LnRlbXBsYXRlUmVmOyBjb250ZXh0OiB7JGltcGxpY2l0OiBhbmdlaGVmdGV0LCBpbmRleDogYW5oZWZ0SW5kZXh9XCI+PC9uZy1jb250YWluZXI+XHJcbjwvZGl2PlxyXG4iXX0=