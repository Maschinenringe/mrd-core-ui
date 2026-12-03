import { ChangeDetectionStrategy, Component, ContentChild, EventEmitter, Input, Output, numberAttribute } from '@angular/core';
import { MrdVirtualScrollItemDirective } from '../../common/directive/mrd-virtual-scroll-item.directive';
import { itemSizeAttribute } from '../../common/transforms/item-size-transform';
import { ConfigUtil } from '../../../../common/util/config.util';
import * as i0 from "@angular/core";
import * as i1 from "@angular/common";
function MrdVirtualScrollComponent_div_2_ng_container_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementContainer(0);
} }
const _c0 = function (a0, a1) { return { $implicit: a0, index: a1 }; };
function MrdVirtualScrollComponent_div_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 3);
    i0.ɵɵtemplate(1, MrdVirtualScrollComponent_div_2_ng_container_1_Template, 1, 0, "ng-container", 4);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const eintrag_r1 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵstyleProp("height", eintrag_r1.hoehe, "px");
    i0.ɵɵadvance(1);
    i0.ɵɵproperty("ngTemplateOutlet", ctx_r0.template)("ngTemplateOutletContext", i0.ɵɵpureFunction2(4, _c0, eintrag_r1.item, eintrag_r1.index));
} }
/**
 * Rendert von einer langen Liste nur die sichtbaren Zeilen (plus Puffer).
 * Voraussetzungen: die Hoehe jeder Zeile ist vorab bekannt (`itemSize` als Zahl oder Funktion je Eintrag)
 * und das Element selbst hat eine feste Hoehe (z. B. ueber `height` oder `flex: 1`) oder `maxHeight` ist gesetzt.
 */
export class MrdVirtualScrollComponent {
    elementRef;
    cdr;
    ngZone;
    contentItem;
    /** Alternativ zum Content-Template, z. B. wenn eine umschliessende Komponente das Template durchreicht */
    itemTemplate;
    set items(value) {
        this._items = value || [];
        this.offsetsBerechnen();
        this.bereichBerechnen(true, false);
    }
    get items() {
        return this._items;
    }
    _items = [];
    /**
     * Zeilenhoehe in px fuer alle Eintraege oder `(item, index) => px` je Eintrag.
     * Aendert sich das Ergebnis der Funktion fuer vorhandene Items, danach `checkViewportSize()` aufrufen.
     */
    set itemSize(value) {
        this._itemSize = value ?? ConfigUtil.getConfig().list.itemSize;
        this.offsetsBerechnen();
        this.bereichBerechnen(true, false);
    }
    get itemSize() {
        return this._itemSize;
    }
    _itemSize = ConfigUtil.getConfig().list.itemSize;
    /**
     * Nur bei `itemSize` als Funktion: offsets[i] ist die Oberkante von Eintrag i, offsets[anzahl] die Gesamthoehe.
     * Bei fester Hoehe wird gerechnet statt gespeichert.
     */
    offsets = null;
    /** Anzahl zusaetzlich gerenderter Zeilen ober- und unterhalb des sichtbaren Bereichs */
    buffer = 5;
    trackBy;
    /** Hoehe in px, bis zu der das Element mit seinem Inhalt waechst; ohne Angabe bestimmt der Aufrufer die Hoehe */
    maxHeight;
    visibleRangeChange = new EventEmitter();
    /**
     * Tatsaechlich sichtbare Zeilen ohne Puffer (auch angeschnittene), z. B. um eine ausgewaehlte Zeile anzuheften,
     * sobald sie herausgescrollt ist. `visibleRangeChange` meldet dagegen den gerenderten Bereich inklusive Puffer.
     */
    sichtbarerBereichChange = new EventEmitter();
    sichtbareEintraege = [];
    versatz = 0;
    gesamtHoehe = 0;
    bereich = { start: 0, end: 0 };
    sichtbarerBereich = { start: 0, end: 0 };
    initialisiert = false;
    animationFrame = null;
    resizeObserver;
    scrollListener = () => this.bereichPlanen();
    eintragTrackBy = (_, eintrag) => {
        return this.trackBy ? this.trackBy(eintrag.index, eintrag.item) : eintrag.item;
    };
    constructor(elementRef, cdr, ngZone) {
        this.elementRef = elementRef;
        this.cdr = cdr;
        this.ngZone = ngZone;
    }
    ngAfterViewInit() {
        const element = this.elementRef.nativeElement;
        // Scroll- und Resize-Ereignisse ausserhalb der Zone, damit nicht jedes Scroll-Frame eine globale Change Detection ausloest
        this.ngZone.runOutsideAngular(() => {
            element.addEventListener('scroll', this.scrollListener, { passive: true });
            if (typeof ResizeObserver !== 'undefined') {
                this.resizeObserver = new ResizeObserver(() => this.bereichPlanen());
                this.resizeObserver.observe(element);
            }
        });
        this.initialisiert = true;
        this.bereichBerechnen(true, true);
    }
    ngOnDestroy() {
        this.elementRef.nativeElement.removeEventListener('scroll', this.scrollListener);
        this.resizeObserver?.disconnect();
        if (this.animationFrame !== null) {
            cancelAnimationFrame(this.animationFrame);
        }
    }
    get template() {
        return this.itemTemplate || this.contentItem?.templateRef;
    }
    get automatischeHoehe() {
        return this.maxHeight > 0 ? Math.min(this.gesamtHoehe, this.maxHeight) : null;
    }
    get renderedRange() {
        return { ...this.bereich };
    }
    /** Scrollt so, dass der Eintrag mit dem Index sichtbar ist. */
    scrollToIndex(index, position = 'nearest', behavior = 'auto') {
        if (index < 0 || index >= this._items.length) {
            return;
        }
        const element = this.elementRef.nativeElement;
        const hoehe = element.clientHeight;
        const oben = this.oberkante(index);
        const zeilenhoehe = this.hoeheVon(index);
        const unten = oben + zeilenhoehe;
        let ziel = element.scrollTop;
        switch (position) {
            case 'start':
                ziel = oben;
                break;
            case 'end':
                ziel = unten - hoehe;
                break;
            case 'center':
                ziel = oben - (hoehe - zeilenhoehe) / 2;
                break;
            default:
                if (oben < element.scrollTop) {
                    ziel = oben;
                }
                else if (unten > element.scrollTop + hoehe) {
                    ziel = unten - hoehe;
                }
        }
        ziel = Math.max(0, Math.min(ziel, this.gesamtHoehe - hoehe));
        element.scrollTo({ top: ziel, behavior });
    }
    /**
     * Neu berechnen, wenn sich die Groesse von aussen geaendert hat, ohne dass der ResizeObserver es bemerkt,
     * oder wenn `itemSize` als Funktion fuer vorhandene Items andere Hoehen liefert.
     */
    checkViewportSize() {
        this.offsetsBerechnen();
        this.bereichBerechnen(true, true);
    }
    offsetsBerechnen() {
        const groesse = this._itemSize;
        if (typeof groesse !== 'function') {
            this.offsets = null;
            return;
        }
        const anzahl = this._items.length;
        const offsets = new Float64Array(anzahl + 1);
        for (let i = 0; i < anzahl; i++) {
            offsets[i + 1] = offsets[i] + Math.max(0, groesse(this._items[i], i) || 0);
        }
        this.offsets = offsets;
    }
    oberkante(index) {
        return this.offsets ? this.offsets[index] : index * this._itemSize;
    }
    hoeheVon(index) {
        return this.offsets ? this.offsets[index + 1] - this.offsets[index] : this._itemSize;
    }
    /** Index des Eintrags, der die Position y (px ab Listenanfang) enthaelt */
    indexBei(y) {
        const anzahl = this._items.length;
        if (anzahl === 0) {
            return 0;
        }
        if (!this.offsets) {
            return Math.min(anzahl - 1, Math.floor(y / this._itemSize));
        }
        // Binaersuche nach dem letzten Eintrag mit Oberkante <= y
        let links = 0;
        let rechts = anzahl - 1;
        while (links < rechts) {
            const mitte = (links + rechts + 1) >> 1;
            if (this.offsets[mitte] <= y) {
                links = mitte;
            }
            else {
                rechts = mitte - 1;
            }
        }
        return links;
    }
    bereichPlanen() {
        if (this.animationFrame !== null) {
            return;
        }
        this.animationFrame = requestAnimationFrame(() => {
            this.animationFrame = null;
            this.bereichBerechnen(false, true);
        });
    }
    sichtbarenBereichSetzen(bereich) {
        if (bereich.start === this.sichtbarerBereich.start && bereich.end === this.sichtbarerBereich.end) {
            return;
        }
        this.sichtbarerBereich = bereich;
        Promise.resolve().then(() => this.ngZone.run(() => this.sichtbarerBereichChange.emit({ ...bereich })));
    }
    /**
     * @param erzwingen Auch neu aufbauen, wenn sich der Bereich nicht geaendert hat (z. B. neue Items)
     * @param rendern Sofort rendern; im Input-Setter nicht noetig, weil die Change Detection ohnehin folgt
     */
    bereichBerechnen(erzwingen, rendern) {
        const anzahl = this._items.length;
        this.gesamtHoehe = this.oberkante(anzahl);
        let start = 0;
        let ende = Math.min(anzahl, this.buffer * 2);
        if (this.initialisiert && anzahl > 0) {
            const element = this.elementRef.nativeElement;
            const hoehe = element.clientHeight;
            // scrollTop ist nach dem Verkleinern der Liste bis zum naechsten Layout noch der alte Wert
            const scrollTop = Math.max(0, Math.min(element.scrollTop, this.gesamtHoehe - hoehe));
            const erster = this.indexBei(scrollTop);
            const letzter = this.indexBei(scrollTop + hoehe);
            start = Math.max(0, erster - this.buffer);
            ende = Math.min(anzahl, letzter + 1 + this.buffer);
            // Die Zeile ab der Unterkante (scrollTop + hoehe) ist nicht mehr sichtbar, deshalb ein Pixel davor
            this.sichtbarenBereichSetzen({ start: erster, end: this.indexBei(Math.max(scrollTop, scrollTop + hoehe - 1)) + 1 });
        }
        else if (this.initialisiert) {
            this.sichtbarenBereichSetzen({ start: 0, end: 0 });
        }
        if (!erzwingen && start === this.bereich.start && ende === this.bereich.end) {
            return;
        }
        const bereichGeaendert = start !== this.bereich.start || ende !== this.bereich.end;
        this.bereich = { start, end: ende };
        this.versatz = this.oberkante(start);
        this.sichtbareEintraege = this._items.slice(start, ende).map((item, i) => ({ item, index: start + i, hoehe: this.hoeheVon(start + i) }));
        if (rendern) {
            // In der Zone rendern, damit Event-Listener im Zeilen-Template eine Change Detection ausloesen
            this.ngZone.run(() => this.cdr.detectChanges());
        }
        else {
            this.cdr.markForCheck();
        }
        if (bereichGeaendert) {
            // Asynchron, damit der Aufrufer seinen Zustand nicht waehrend einer laufenden Change Detection aendert
            const bereich = this.renderedRange;
            Promise.resolve().then(() => this.ngZone.run(() => this.visibleRangeChange.emit(bereich)));
        }
    }
    /** @nocollapse */ static ɵfac = function MrdVirtualScrollComponent_Factory(t) { return new (t || MrdVirtualScrollComponent)(i0.ɵɵdirectiveInject(i0.ElementRef), i0.ɵɵdirectiveInject(i0.ChangeDetectorRef), i0.ɵɵdirectiveInject(i0.NgZone)); };
    /** @nocollapse */ static ɵcmp = /** @pureOrBreakMyCode */ i0.ɵɵdefineComponent({ type: MrdVirtualScrollComponent, selectors: [["mrd-virtual-scroll"]], contentQueries: function MrdVirtualScrollComponent_ContentQueries(rf, ctx, dirIndex) { if (rf & 1) {
            i0.ɵɵcontentQuery(dirIndex, MrdVirtualScrollItemDirective, 5);
        } if (rf & 2) {
            let _t;
            i0.ɵɵqueryRefresh(_t = i0.ɵɵloadQuery()) && (ctx.contentItem = _t.first);
        } }, hostVars: 2, hostBindings: function MrdVirtualScrollComponent_HostBindings(rf, ctx) { if (rf & 2) {
            i0.ɵɵstyleProp("height", ctx.automatischeHoehe, "px");
        } }, inputs: { itemTemplate: "itemTemplate", items: "items", itemSize: ["itemSize", "itemSize", itemSizeAttribute], buffer: ["buffer", "buffer", numberAttribute], trackBy: "trackBy", maxHeight: ["maxHeight", "maxHeight", numberAttribute] }, outputs: { visibleRangeChange: "visibleRangeChange", sichtbarerBereichChange: "sichtbarerBereichChange" }, features: [i0.ɵɵInputTransformsFeature], decls: 3, vars: 6, consts: [[1, "mrd-virtual-scroll-platzhalter"], [1, "mrd-virtual-scroll-inhalt"], ["class", "mrd-virtual-scroll-zeile", 3, "height", 4, "ngFor", "ngForOf", "ngForTrackBy"], [1, "mrd-virtual-scroll-zeile"], [4, "ngTemplateOutlet", "ngTemplateOutletContext"]], template: function MrdVirtualScrollComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelement(0, "div", 0);
            i0.ɵɵelementStart(1, "div", 1);
            i0.ɵɵtemplate(2, MrdVirtualScrollComponent_div_2_Template, 2, 7, "div", 2);
            i0.ɵɵelementEnd();
        } if (rf & 2) {
            i0.ɵɵstyleProp("height", ctx.gesamtHoehe, "px");
            i0.ɵɵadvance(1);
            i0.ɵɵstyleProp("transform", "translateY(" + ctx.versatz + "px)");
            i0.ɵɵadvance(1);
            i0.ɵɵproperty("ngForOf", ctx.sichtbareEintraege)("ngForTrackBy", ctx.eintragTrackBy);
        } }, dependencies: [i1.NgForOf, i1.NgTemplateOutlet], styles: ["[_nghost-%COMP%]{display:block;position:relative;overflow-x:hidden;overflow-y:auto;-webkit-overflow-scrolling:touch}.mrd-virtual-scroll-platzhalter[_ngcontent-%COMP%]{position:absolute;top:0;left:0;width:1px;visibility:hidden;pointer-events:none}.mrd-virtual-scroll-inhalt[_ngcontent-%COMP%]{position:absolute;top:0;left:0;width:100%;will-change:transform}.mrd-virtual-scroll-zeile[_ngcontent-%COMP%]{box-sizing:border-box;overflow:hidden}"], changeDetection: 0 });
}
(function () { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(MrdVirtualScrollComponent, [{
        type: Component,
        args: [{ selector: 'mrd-virtual-scroll', host: {
                    '[style.height.px]': 'automatischeHoehe'
                }, changeDetection: ChangeDetectionStrategy.OnPush, template: "<div class=\"mrd-virtual-scroll-platzhalter\" [style.height.px]=\"gesamtHoehe\"></div>\r\n<div class=\"mrd-virtual-scroll-inhalt\" [style.transform]=\"'translateY(' + versatz + 'px)'\">\r\n  <div class=\"mrd-virtual-scroll-zeile\" *ngFor=\"let eintrag of sichtbareEintraege; trackBy: eintragTrackBy\" [style.height.px]=\"eintrag.hoehe\">\r\n    <ng-container *ngTemplateOutlet=\"template; context: {$implicit: eintrag.item, index: eintrag.index}\"></ng-container>\r\n  </div>\r\n</div>\r\n", styles: [":host{display:block;position:relative;overflow-x:hidden;overflow-y:auto;-webkit-overflow-scrolling:touch}.mrd-virtual-scroll-platzhalter{position:absolute;top:0;left:0;width:1px;visibility:hidden;pointer-events:none}.mrd-virtual-scroll-inhalt{position:absolute;top:0;left:0;width:100%;will-change:transform}.mrd-virtual-scroll-zeile{box-sizing:border-box;overflow:hidden}\n"] }]
    }], function () { return [{ type: i0.ElementRef }, { type: i0.ChangeDetectorRef }, { type: i0.NgZone }]; }, { contentItem: [{
            type: ContentChild,
            args: [MrdVirtualScrollItemDirective]
        }], itemTemplate: [{
            type: Input
        }], items: [{
            type: Input
        }], itemSize: [{
            type: Input,
            args: [{ transform: itemSizeAttribute }]
        }], buffer: [{
            type: Input,
            args: [{ transform: numberAttribute }]
        }], trackBy: [{
            type: Input
        }], maxHeight: [{
            type: Input,
            args: [{ transform: numberAttribute }]
        }], visibleRangeChange: [{
            type: Output
        }], sichtbarerBereichChange: [{
            type: Output
        }] }); })();
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibXJkLXZpcnR1YWwtc2Nyb2xsLmNvbXBvbmVudC5qcyIsInNvdXJjZVJvb3QiOiIiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uL3Byb2plY3RzL21yZC1jb3JlLXVpL3NyYy9saWIvbW9kdWxlcy9tcmQtdmlydHVhbC1zY3JvbGwvY29tcG9uZW50cy9tcmQtdmlydHVhbC1zY3JvbGwvbXJkLXZpcnR1YWwtc2Nyb2xsLmNvbXBvbmVudC50cyIsIi4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uL3Byb2plY3RzL21yZC1jb3JlLXVpL3NyYy9saWIvbW9kdWxlcy9tcmQtdmlydHVhbC1zY3JvbGwvY29tcG9uZW50cy9tcmQtdmlydHVhbC1zY3JvbGwvbXJkLXZpcnR1YWwtc2Nyb2xsLmNvbXBvbmVudC5odG1sIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBLE9BQU8sRUFBaUIsdUJBQXVCLEVBQXFCLFNBQVMsRUFBRSxZQUFZLEVBQWMsWUFBWSxFQUFFLEtBQUssRUFBcUIsTUFBTSxFQUFnQyxlQUFlLEVBQUUsTUFBTSxlQUFlLENBQUM7QUFDOU4sT0FBTyxFQUFFLDZCQUE2QixFQUFFLE1BQU0sMERBQTBELENBQUM7QUFFekcsT0FBTyxFQUFFLGlCQUFpQixFQUFFLE1BQU0sNkNBQTZDLENBQUM7QUFDaEYsT0FBTyxFQUFFLFVBQVUsRUFBRSxNQUFNLHFDQUFxQyxDQUFDOzs7O0lDRDdELHdCQUFvSDs7OztJQUR0SCw4QkFBNEk7SUFDMUksa0dBQW9IO0lBQ3RILGlCQUFNOzs7O0lBRm9HLGdEQUFpQztJQUMxSCxlQUE0QjtJQUE1QixrREFBNEIsMEZBQUE7O0FEUy9DOzs7O0dBSUc7QUFVSCxNQUFNLE9BQU8seUJBQXlCO0lBcUUxQjtJQUNBO0lBQ0E7SUFyRTJDLFdBQVcsQ0FBbUM7SUFFbkcsMEdBQTBHO0lBQzFGLFlBQVksQ0FBOEM7SUFFMUUsSUFBb0IsS0FBSyxDQUFDLEtBQVU7UUFDbEMsSUFBSSxDQUFDLE1BQU0sR0FBRyxLQUFLLElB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QUVNO1lBQ1IsaUJBQU07O1lBTHNDLCtDQUErQjtZQUNwQyxlQUFtRDtZQUFuRCxnRUFBbUQ7WUFDOUIsZUFBdUI7WUFBdkIsZ0RBQXVCLG9DQUFBOzs7dUZEd0J0RSx5QkFBeUI7Y0FUckMsU0FBUzsyQkFDRSxvQkFBb0IsUUFHeEI7b0JBQ0osbUJBQW1CLEVBQUUsbUJBQW1CO2lCQUN6QyxtQkFDZ0IsdUJBQXVCLENBQUMsTUFBTTtrSEFJTSxXQUFXO2tCQUEvRCxZQUFZO21CQUFDLDZCQUE2QjtZQUczQixZQUFZO2tCQUEzQixLQUFLO1lBRWMsS0FBSztrQkFBeEIsS0FBSztZQWM0QyxRQUFRO2tCQUF6RCxLQUFLO21CQUFDLEVBQUMsU0FBUyxFQUFFLGlCQUFpQixFQUFDO1lBaUJPLE1BQU07a0JBQWpELEtBQUs7bUJBQUMsRUFBQyxTQUFTLEVBQUUsZUFBZSxFQUFDO1lBRW5CLE9BQU87a0JBQXRCLEtBQUs7WUFHc0MsU0FBUztrQkFBcEQsS0FBSzttQkFBQyxFQUFDLFNBQVMsRUFBRSxlQUFlLEVBQUM7WUFFbEIsa0JBQWtCO2tCQUFsQyxNQUFNO1lBTVUsdUJBQXVCO2tCQUF2QyxNQUFNIiwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHsgQWZ0ZXJWaWV3SW5pdCwgQ2hhbmdlRGV0ZWN0aW9uU3RyYXRlZ3ksIENoYW5nZURldGVjdG9yUmVmLCBDb21wb25lbnQsIENvbnRlbnRDaGlsZCwgRWxlbWVudFJlZiwgRXZlbnRFbWl0dGVyLCBJbnB1dCwgTmdab25lLCBPbkRlc3Ryb3ksIE91dHB1dCwgVGVtcGxhdGVSZWYsIFRyYWNrQnlGdW5jdGlvbiwgbnVtYmVyQXR0cmlidXRlIH0gZnJvbSAnQGFuZ3VsYXIvY29yZSc7XHJcbmltcG9ydCB7IE1yZFZpcnR1YWxTY3JvbGxJdGVtRGlyZWN0aXZlIH0gZnJvbSAnLi4vLi4vY29tbW9uL2RpcmVjdGl2ZS9tcmQtdmlydHVhbC1zY3JvbGwtaXRlbS5kaXJlY3RpdmUnO1xyXG5pbXBvcnQgeyBNcmRWaXJ0dWFsU2Nyb2xsSXRlbUNvbnRleHQsIE1yZFZpcnR1YWxTY3JvbGxJdGVtU2l6ZSwgTXJkVmlydHVhbFNjcm9sbFBvc2l0aW9uLCBNcmRWaXJ0dWFsU2Nyb2xsUmFuZ2UgfSBmcm9tICcuLi8uLi9jb21tb24vbW9kZWwvbXJkLXZpcnR1YWwtc2Nyb2xsLm1vZGVsJztcclxuaW1wb3J0IHsgaXRlbVNpemVBdHRyaWJ1dGUgfSBmcm9tICcuLi8uLi9jb21tb24vdHJhbnNmb3Jtcy9pdGVtLXNpemUtdHJhbnNmb3JtJztcclxuaW1wb3J0IHsgQ29uZmlnVXRpbCB9IGZyb20gJy4uLy4uLy4uLy4uL2NvbW1vbi91dGlsL2NvbmZpZy51dGlsJztcclxuXHJcbmludGVyZmFjZSBNcmRWaXJ0dWFsU2Nyb2xsRWludHJhZzxUPiB7XHJcbiAgaXRlbTogVDtcclxuICBpbmRleDogbnVtYmVyO1xyXG4gIGhvZWhlOiBudW1iZXI7XHJcbn1cclxuXHJcbi8qKlxyXG4gKiBSZW5kZXJ0IHZvbiBlaW5lciBsYW5nZW4gTGlzdGUgbnVyIGRpZSBzaWNodGJhcmVuIFplaWxlbiAocGx1cyBQdWZmZXIpLlxyXG4gKiBWb3JhdXNzZXR6dW5nZW46IGRpZSBIb2VoZSBqZWRlciBaZWlsZSBpc3Qgdm9yYWIgYmVrYW5udCAoYGl0ZW1TaXplYCBhbHMgWmFobCBvZGVyIEZ1bmt0aW9uIGplIEVpbnRyYWcpXHJcbiAqIHVuZCBkYXMgRWxlbWVudCBzZWxic3QgaGF0IGVpbmUgZmVzdGUgSG9laGUgKHouIEIuIHVlYmVyIGBoZWlnaHRgIG9kZXIgYGZsZXg6IDFgKSBvZGVyIGBtYXhIZWlnaHRgIGlzdCBnZXNldHp0LlxyXG4gKi9cclxuQENvbXBvbmVudCh7XHJcbiAgc2VsZWN0b3I6ICdtcmQtdmlydHVhbC1zY3JvbGwnLFxyXG4gIHRlbXBsYXRlVXJsOiAnLi9tcmQtdmlydHVhbC1zY3JvbGwuY29tcG9uZW50Lmh0bWwnLFxyXG4gIHN0eWxlVXJsczogWycuL21yZC12aXJ0dWFsLXNjcm9sbC5jb21wb25lbnQuc2NzcyddLFxyXG4gIGhvc3Q6IHtcclxuICAgICdbc3R5bGUuaGVpZ2h0LnB4XSc6ICdhdXRvbWF0aXNjaGVIb2VoZSdcclxuICB9LFxyXG4gIGNoYW5nZURldGVjdGlvbjogQ2hhbmdlRGV0ZWN0aW9uU3RyYXRlZ3kuT25QdXNoXHJcbn0pXHJcbmV4cG9ydCBjbGFzcyBNcmRWaXJ0dWFsU2Nyb2xsQ29tcG9uZW50PFQgPSBhbnk+IGltcGxlbWVudHMgQWZ0ZXJWaWV3SW5pdCwgT25EZXN0cm95IHtcclxuXHJcbiAgQENvbnRlbnRDaGlsZChNcmRWaXJ0dWFsU2Nyb2xsSXRlbURpcmVjdGl2ZSkgcHJpdmF0ZSBjb250ZW50SXRlbTogTXJkVmlydHVhbFNjcm9sbEl0ZW1EaXJlY3RpdmU8VD47XHJcblxyXG4gIC8qKiBBbHRlcm5hdGl2IHp1bSBDb250ZW50LVRlbXBsYXRlLCB6LiBCLiB3ZW5uIGVpbmUgdW1zY2hsaWVzc2VuZGUgS29tcG9uZW50ZSBkYXMgVGVtcGxhdGUgZHVyY2hyZWljaHQgKi9cclxuICBASW5wdXQoKSBwdWJsaWMgaXRlbVRlbXBsYXRlOiBUZW1wbGF0ZVJlZjxNcmRWaXJ0dWFsU2Nyb2xsSXRlbUNvbnRleHQ8VD4+O1xyXG5cclxuICBASW5wdXQoKSBwdWJsaWMgc2V0IGl0ZW1zKHZhbHVlOiBUW10pIHtcclxuICAgIHRoaXMuX2l0ZW1zID0gdmFsdWUgfHwgW107XHJcbiAgICB0aGlzLm9mZnNldHNCZXJlY2huZW4oKTtcclxuICAgIHRoaXMuYmVyZWljaEJlcmVjaG5lbih0cnVlLCBmYWxzZSk7XHJcbiAgfVxyXG4gIHB1YmxpYyBnZXQgaXRlbXMoKTogVFtdIHtcclxuICAgIHJldHVybiB0aGlzLl9pdGVtcztcclxuICB9XHJcbiAgcHJpdmF0ZSBfaXRlbXM6IFRbXSA9IFtdO1xyXG5cclxuICAvKipcclxuICAgKiBaZWlsZW5ob2VoZSBpbiBweCBmdWVyIGFsbGUgRWludHJhZWdlIG9kZXIgYChpdGVtLCBpbmRleCkgPT4gcHhgIGplIEVpbnRyYWcuXHJcbiAgICogQWVuZGVydCBzaWNoIGRhcyBFcmdlYm5pcyBkZXIgRnVua3Rpb24gZnVlciB2b3JoYW5kZW5lIEl0ZW1zLCBkYW5hY2ggYGNoZWNrVmlld3BvcnRTaXplKClgIGF1ZnJ1ZmVuLlxyXG4gICAqL1xyXG4gIEBJbnB1dCh7dHJhbnNmb3JtOiBpdGVtU2l6ZUF0dHJpYnV0ZX0pIHB1YmxpYyBzZXQgaXRlbVNpemUodmFsdWU6IE1yZFZpcnR1YWxTY3JvbGxJdGVtU2l6ZTxUPikge1xyXG4gICAgdGhpcy5faXRlbVNpemUgPSB2YWx1ZSA/PyBDb25maWdVdGlsLmdldENvbmZpZygpLmxpc3QuaXRlbVNpemU7XHJcbiAgICB0aGlzLm9mZnNldHNCZXJlY2huZW4oKTtcclxuICAgIHRoaXMuYmVyZWljaEJlcmVjaG5lbih0cnVlLCBmYWxzZSk7XHJcbiAgfVxyXG4gIHB1YmxpYyBnZXQgaXRlbVNpemUoKTogTXJkVmlydHVhbFNjcm9sbEl0ZW1TaXplPFQ+IHtcclxuICAgIHJldHVybiB0aGlzLl9pdGVtU2l6ZTtcclxuICB9XHJcbiAgcHJpdmF0ZSBfaXRlbVNpemU6IE1yZFZpcnR1YWxTY3JvbGxJdGVtU2l6ZTxUPiA9IENvbmZpZ1V0aWwuZ2V0Q29uZmlnKCkubGlzdC5pdGVtU2l6ZTtcclxuXHJcbiAgLyoqXHJcbiAgICogTnVyIGJlaSBgaXRlbVNpemVgIGFscyBGdW5rdGlvbjogb2Zmc2V0c1tpXSBpc3QgZGllIE9iZXJrYW50ZSB2b24gRWludHJhZyBpLCBvZmZzZXRzW2FuemFobF0gZGllIEdlc2FtdGhvZWhlLlxyXG4gICAqIEJlaSBmZXN0ZXIgSG9laGUgd2lyZCBnZXJlY2huZXQgc3RhdHQgZ2VzcGVpY2hlcnQuXHJcbiAgICovXHJcbiAgcHJpdmF0ZSBvZmZzZXRzOiBGbG9hdDY0QXJyYXkgPSBudWxsO1xyXG5cclxuICAvKiogQW56YWhsIHp1c2FldHpsaWNoIGdlcmVuZGVydGVyIFplaWxlbiBvYmVyLSB1bmQgdW50ZXJoYWxiIGRlcyBzaWNodGJhcmVuIEJlcmVpY2hzICovXHJcbiAgQElucHV0KHt0cmFuc2Zvcm06IG51bWJlckF0dHJpYnV0ZX0pIHB1YmxpYyBidWZmZXI6IG51bWJlciA9IDU7XHJcblxyXG4gIEBJbnB1dCgpIHB1YmxpYyB0cmFja0J5OiBUcmFja0J5RnVuY3Rpb248VD47XHJcblxyXG4gIC8qKiBIb2VoZSBpbiBweCwgYmlzIHp1IGRlciBkYXMgRWxlbWVudCBtaXQgc2VpbmVtIEluaGFsdCB3YWVjaHN0OyBvaG5lIEFuZ2FiZSBiZXN0aW1tdCBkZXIgQXVmcnVmZXIgZGllIEhvZWhlICovXHJcbiAgQElucHV0KHt0cmFuc2Zvcm06IG51bWJlckF0dHJpYnV0ZX0pIHB1YmxpYyBtYXhIZWlnaHQ6IG51bWJlcjtcclxuXHJcbiAgQE91dHB1dCgpIHB1YmxpYyB2aXNpYmxlUmFuZ2VDaGFuZ2U6IEV2ZW50RW1pdHRlcjxNcmRWaXJ0dWFsU2Nyb2xsUmFuZ2U+ID0gbmV3IEV2ZW50RW1pdHRlcjxNcmRWaXJ0dWFsU2Nyb2xsUmFuZ2U+KCk7XHJcblxyXG4gIC8qKlxyXG4gICAqIFRhdHNhZWNobGljaCBzaWNodGJhcmUgWmVpbGVuIG9obmUgUHVmZmVyIChhdWNoIGFuZ2VzY2huaXR0ZW5lKSwgei4gQi4gdW0gZWluZSBhdXNnZXdhZWhsdGUgWmVpbGUgYW56dWhlZnRlbixcclxuICAgKiBzb2JhbGQgc2llIGhlcmF1c2dlc2Nyb2xsdCBpc3QuIGB2aXNpYmxlUmFuZ2VDaGFuZ2VgIG1lbGRldCBkYWdlZ2VuIGRlbiBnZXJlbmRlcnRlbiBCZXJlaWNoIGlua2x1c2l2ZSBQdWZmZXIuXHJcbiAgICovXHJcbiAgQE91dHB1dCgpIHB1YmxpYyBzaWNodGJhcmVyQmVyZWljaENoYW5nZTogRXZlbnRFbWl0dGVyPE1yZFZpcnR1YWxTY3JvbGxSYW5nZT4gPSBuZXcgRXZlbnRFbWl0dGVyPE1yZFZpcnR1YWxTY3JvbGxSYW5nZT4oKTtcclxuXHJcbiAgcHVibGljIHNpY2h0YmFyZUVpbnRyYWVnZTogTXJkVmlydHVhbFNjcm9sbEVpbnRyYWc8VD5bXSA9IFtdO1xyXG4gIHB1YmxpYyB2ZXJzYXR6OiBudW1iZXIgPSAwO1xyXG4gIHB1YmxpYyBnZXNhbXRIb2VoZTogbnVtYmVyID0gMDtcclxuXHJcbiAgcHJpdmF0ZSBiZXJlaWNoOiBNcmRWaXJ0dWFsU2Nyb2xsUmFuZ2UgPSB7c3RhcnQ6IDAsIGVuZDogMH07XHJcbiAgcHJpdmF0ZSBzaWNodGJhcmVyQmVyZWljaDogTXJkVmlydHVhbFNjcm9sbFJhbmdlID0ge3N0YXJ0OiAwLCBlbmQ6IDB9O1xyXG4gIHByaXZhdGUgaW5pdGlhbGlzaWVydDogYm9vbGVhbiA9IGZhbHNlO1xyXG4gIHByaXZhdGUgYW5pbWF0aW9uRnJhbWU6IG51bWJlciA9IG51bGw7XHJcbiAgcHJpdmF0ZSByZXNpemVPYnNlcnZlcjogUmVzaXplT2JzZXJ2ZXI7XHJcbiAgcHJpdmF0ZSByZWFkb25seSBzY3JvbGxMaXN0ZW5lciA9ICgpOiB2b2lkID0+IHRoaXMuYmVyZWljaFBsYW5lbigpO1xyXG5cclxuICBwdWJsaWMgcmVhZG9ubHkgZWludHJhZ1RyYWNrQnk6IFRyYWNrQnlGdW5jdGlvbjxNcmRWaXJ0dWFsU2Nyb2xsRWludHJhZzxUPj4gPSAoXzogbnVtYmVyLCBlaW50cmFnOiBNcmRWaXJ0dWFsU2Nyb2xsRWludHJhZzxUPikgPT4ge1xyXG4gICAgcmV0dXJuIHRoaXMudHJhY2tCeSA/IHRoaXMudHJhY2tCeShlaW50cmFnLmluZGV4LCBlaW50cmFnLml0ZW0pIDogZWludHJhZy5pdGVtO1xyXG4gIH07XHJcblxyXG4gIGNvbnN0cnVjdG9yKFxyXG4gICAgcHJpdmF0ZSBlbGVtZW50UmVmOiBFbGVtZW50UmVmPEhUTUxFbGVtZW50PixcclxuICAgIHByaXZhdGUgY2RyOiBDaGFuZ2VEZXRlY3RvclJlZixcclxuICAgIHByaXZhdGUgbmdab25lOiBOZ1pvbmVcclxuICApIHt9XHJcblxyXG4gIG5nQWZ0ZXJWaWV3SW5pdCgpOiB2b2lkIHtcclxuICAgIGNvbnN0IGVsZW1lbnQgPSB0aGlzLmVsZW1lbnRSZWYubmF0aXZlRWxlbWVudDtcclxuICAgIC8vIFNjcm9sbC0gdW5kIFJlc2l6ZS1FcmVpZ25pc3NlIGF1c3NlcmhhbGIgZGVyIFpvbmUsIGRhbWl0IG5pY2h0IGplZGVzIFNjcm9sbC1GcmFtZSBlaW5lIGdsb2JhbGUgQ2hhbmdlIERldGVjdGlvbiBhdXNsb2VzdFxyXG4gICAgdGhpcy5uZ1pvbmUucnVuT3V0c2lkZUFuZ3VsYXIoKCkgPT4ge1xyXG4gICAgICBlbGVtZW50LmFkZEV2ZW50TGlzdGVuZXIoJ3Njcm9sbCcsIHRoaXMuc2Nyb2xsTGlzdGVuZXIsIHtwYXNzaXZlOiB0cnVlfSk7XHJcbiAgICAgIGlmICh0eXBlb2YgUmVzaXplT2JzZXJ2ZXIgIT09ICd1bmRlZmluZWQnKSB7XHJcbiAgICAgICAgdGhpcy5yZXNpemVPYnNlcnZlciA9IG5ldyBSZXNpemVPYnNlcnZlcigoKSA9PiB0aGlzLmJlcmVpY2hQbGFuZW4oKSk7XHJcbiAgICAgICAgdGhpcy5yZXNpemVPYnNlcnZlci5vYnNlcnZlKGVsZW1lbnQpO1xyXG4gICAgICB9XHJcbiAgICB9KTtcclxuICAgIHRoaXMuaW5pdGlhbGlzaWVydCA9IHRydWU7XHJcbiAgICB0aGlzLmJlcmVpY2hCZXJlY2huZW4odHJ1ZSwgdHJ1ZSk7XHJcbiAgfVxyXG5cclxuICBuZ09uRGVzdHJveSgpOiB2b2lkIHtcclxuICAgIHRoaXMuZWxlbWVudFJlZi5uYXRpdmVFbGVtZW50LnJlbW92ZUV2ZW50TGlzdGVuZXIoJ3Njcm9sbCcsIHRoaXMuc2Nyb2xsTGlzdGVuZXIpO1xyXG4gICAgdGhpcy5yZXNpemVPYnNlcnZlcj8uZGlzY29ubmVjdCgpO1xyXG4gICAgaWYgKHRoaXMuYW5pbWF0aW9uRnJhbWUgIT09IG51bGwpIHtcclxuICAgICAgY2FuY2VsQW5pbWF0aW9uRnJhbWUodGhpcy5hbmltYXRpb25GcmFtZSk7XHJcbiAgICB9XHJcbiAgfVxyXG5cclxuICBwdWJsaWMgZ2V0IHRlbXBsYXRlKCk6IFRlbXBsYXRlUmVmPE1yZFZpcnR1YWxTY3JvbGxJdGVtQ29udGV4dDxUPj4ge1xyXG4gICAgcmV0dXJuIHRoaXMuaXRlbVRlbXBsYXRlIHx8IHRoaXMuY29udGVudEl0ZW0/LnRlbXBsYXRlUmVmO1xyXG4gIH1cclxuXHJcbiAgcHVibGljIGdldCBhdXRvbWF0aXNjaGVIb2VoZSgpOiBudW1iZXIge1xyXG4gICAgcmV0dXJuIHRoaXMubWF4SGVpZ2h0ID4gMCA/IE1hdGgubWluKHRoaXMuZ2VzYW10SG9laGUsIHRoaXMubWF4SGVpZ2h0KSA6IG51bGw7XHJcbiAgfVxyXG5cclxuICBwdWJsaWMgZ2V0IHJlbmRlcmVkUmFuZ2UoKTogTXJkVmlydHVhbFNjcm9sbFJhbmdlIHtcclxuICAgIHJldHVybiB7Li4udGhpcy5iZXJlaWNofTtcclxuICB9XHJcblxyXG4gIC8qKiBTY3JvbGx0IHNvLCBkYXNzIGRlciBFaW50cmFnIG1pdCBkZW0gSW5kZXggc2ljaHRiYXIgaXN0LiAqL1xyXG4gIHB1YmxpYyBzY3JvbGxUb0luZGV4KGluZGV4OiBudW1iZXIsIHBvc2l0aW9uOiBNcmRWaXJ0dWFsU2Nyb2xsUG9zaXRpb24gPSAnbmVhcmVzdCcsIGJlaGF2aW9yOiBTY3JvbGxCZWhhdmlvciA9ICdhdXRvJyk6IHZvaWQge1xyXG4gICAgaWYgKGluZGV4IDwgMCB8fCBpbmRleCA+PSB0aGlzLl9pdGVtcy5sZW5ndGgpIHtcclxuICAgICAgcmV0dXJuO1xyXG4gICAgfVxyXG4gICAgY29uc3QgZWxlbWVudCA9IHRoaXMuZWxlbWVudFJlZi5uYXRpdmVFbGVtZW50O1xyXG4gICAgY29uc3QgaG9laGUgPSBlbGVtZW50LmNsaWVudEhlaWdodDtcclxuICAgIGNvbnN0IG9iZW4gPSB0aGlzLm9iZXJrYW50ZShpbmRleCk7XHJcbiAgICBjb25zdCB6ZWlsZW5ob2VoZSA9IHRoaXMuaG9laGVWb24oaW5kZXgpO1xyXG4gICAgY29uc3QgdW50ZW4gPSBvYmVuICsgemVpbGVuaG9laGU7XHJcbiAgICBsZXQgemllbCA9IGVsZW1lbnQuc2Nyb2xsVG9wO1xyXG4gICAgc3dpdGNoIChwb3NpdGlvbikge1xyXG4gICAgICBjYXNlICdzdGFydCc6XHJcbiAgICAgICAgemllbCA9IG9iZW47XHJcbiAgICAgICAgYnJlYWs7XHJcbiAgICAgIGNhc2UgJ2VuZCc6XHJcbiAgICAgICAgemllbCA9IHVudGVuIC0gaG9laGU7XHJcbiAgICAgICAgYnJlYWs7XHJcbiAgICAgIGNhc2UgJ2NlbnRlcic6XHJcbiAgICAgICAgemllbCA9IG9iZW4gLSAoaG9laGUgLSB6ZWlsZW5ob2VoZSkgLyAyO1xyXG4gICAgICAgIGJyZWFrO1xyXG4gICAgICBkZWZhdWx0OlxyXG4gICAgICAgIGlmIChvYmVuIDwgZWxlbWVudC5zY3JvbGxUb3ApIHtcclxuICAgICAgICAgIHppZWwgPSBvYmVuO1xyXG4gICAgICAgIH0gZWxzZSBpZiAodW50ZW4gPiBlbGVtZW50LnNjcm9sbFRvcCArIGhvZWhlKSB7XHJcbiAgICAgICAgICB6aWVsID0gdW50ZW4gLSBob2VoZTtcclxuICAgICAgICB9XHJcbiAgICB9XHJcbiAgICB6aWVsID0gTWF0aC5tYXgoMCwgTWF0aC5taW4oemllbCwgdGhpcy5nZXNhbXRIb2VoZSAtIGhvZWhlKSk7XHJcbiAgICBlbGVtZW50LnNjcm9sbFRvKHt0b3A6IHppZWwsIGJlaGF2aW9yfSk7XHJcbiAgfVxyXG5cclxuICAvKipcclxuICAgKiBOZXUgYmVyZWNobmVuLCB3ZW5uIHNpY2ggZGllIEdyb2Vzc2Ugdm9uIGF1c3NlbiBnZWFlbmRlcnQgaGF0LCBvaG5lIGRhc3MgZGVyIFJlc2l6ZU9ic2VydmVyIGVzIGJlbWVya3QsXHJcbiAgICogb2RlciB3ZW5uIGBpdGVtU2l6ZWAgYWxzIEZ1bmt0aW9uIGZ1ZXIgdm9yaGFuZGVuZSBJdGVtcyBhbmRlcmUgSG9laGVuIGxpZWZlcnQuXHJcbiAgICovXHJcbiAgcHVibGljIGNoZWNrVmlld3BvcnRTaXplKCk6IHZvaWQge1xyXG4gICAgdGhpcy5vZmZzZXRzQmVyZWNobmVuKCk7XHJcbiAgICB0aGlzLmJlcmVpY2hCZXJlY2huZW4odHJ1ZSwgdHJ1ZSk7XHJcbiAgfVxyXG5cclxuICBwcml2YXRlIG9mZnNldHNCZXJlY2huZW4oKTogdm9pZCB7XHJcbiAgICBjb25zdCBncm9lc3NlID0gdGhpcy5faXRlbVNpemU7XHJcbiAgICBpZiAodHlwZW9mIGdyb2Vzc2UgIT09ICdmdW5jdGlvbicpIHtcclxuICAgICAgdGhpcy5vZmZzZXRzID0gbnVsbDtcclxuICAgICAgcmV0dXJuO1xyXG4gICAgfVxyXG4gICAgY29uc3QgYW56YWhsID0gdGhpcy5faXRlbXMubGVuZ3RoO1xyXG4gICAgY29uc3Qgb2Zmc2V0cyA9IG5ldyBGbG9hdDY0QXJyYXkoYW56YWhsICsgMSk7XHJcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IGFuemFobDsgaSsrKSB7XHJcbiAgICAgIG9mZnNldHNbaSArIDFdID0gb2Zmc2V0c1tpXSArIE1hdGgubWF4KDAsIGdyb2Vzc2UodGhpcy5faXRlbXNbaV0sIGkpIHx8IDApO1xyXG4gICAgfVxyXG4gICAgdGhpcy5vZmZzZXRzID0gb2Zmc2V0cztcclxuICB9XHJcblxyXG4gIHByaXZhdGUgb2JlcmthbnRlKGluZGV4OiBudW1iZXIpOiBudW1iZXIge1xyXG4gICAgcmV0dXJuIHRoaXMub2Zmc2V0cyA/IHRoaXMub2Zmc2V0c1tpbmRleF0gOiBpbmRleCAqICh0aGlzLl9pdGVtU2l6ZSBhcyBudW1iZXIpO1xyXG4gIH1cclxuXHJcbiAgcHJpdmF0ZSBob2VoZVZvbihpbmRleDogbnVtYmVyKTogbnVtYmVyIHtcclxuICAgIHJldHVybiB0aGlzLm9mZnNldHMgPyB0aGlzLm9mZnNldHNbaW5kZXggKyAxXSAtIHRoaXMub2Zmc2V0c1tpbmRleF0gOiB0aGlzLl9pdGVtU2l6ZSBhcyBudW1iZXI7XHJcbiAgfVxyXG5cclxuICAvKiogSW5kZXggZGVzIEVpbnRyYWdzLCBkZXIgZGllIFBvc2l0aW9uIHkgKHB4IGFiIExpc3RlbmFuZmFuZykgZW50aGFlbHQgKi9cclxuICBwcml2YXRlIGluZGV4QmVpKHk6IG51bWJlcik6IG51bWJlciB7XHJcbiAgICBjb25zdCBhbnphaGwgPSB0aGlzLl9pdGVtcy5sZW5ndGg7XHJcbiAgICBpZiAoYW56YWhsID09PSAwKSB7XHJcbiAgICAgIHJldHVybiAwO1xyXG4gICAgfVxyXG4gICAgaWYgKCF0aGlzLm9mZnNldHMpIHtcclxuICAgICAgcmV0dXJuIE1hdGgubWluKGFuemFobCAtIDEsIE1hdGguZmxvb3IoeSAvICh0aGlzLl9pdGVtU2l6ZSBhcyBudW1iZXIpKSk7XHJcbiAgICB9XHJcbiAgICAvLyBCaW5hZXJzdWNoZSBuYWNoIGRlbSBsZXR6dGVuIEVpbnRyYWcgbWl0IE9iZXJrYW50ZSA8PSB5XHJcbiAgICBsZXQgbGlua3MgPSAwO1xyXG4gICAgbGV0IHJlY2h0cyA9IGFuemFobCAtIDE7XHJcbiAgICB3aGlsZSAobGlua3MgPCByZWNodHMpIHtcclxuICAgICAgY29uc3QgbWl0dGUgPSAobGlua3MgKyByZWNodHMgKyAxKSA+PiAxO1xyXG4gICAgICBpZiAodGhpcy5vZmZzZXRzW21pdHRlXSA8PSB5KSB7XHJcbiAgICAgICAgbGlua3MgPSBtaXR0ZTtcclxuICAgICAgfSBlbHNlIHtcclxuICAgICAgICByZWNodHMgPSBtaXR0ZSAtIDE7XHJcbiAgICAgIH1cclxuICAgIH1cclxuICAgIHJldHVybiBsaW5rcztcclxuICB9XHJcblxyXG4gIHByaXZhdGUgYmVyZWljaFBsYW5lbigpOiB2b2lkIHtcclxuICAgIGlmICh0aGlzLmFuaW1hdGlvbkZyYW1lICE9PSBudWxsKSB7XHJcbiAgICAgIHJldHVybjtcclxuICAgIH1cclxuICAgIHRoaXMuYW5pbWF0aW9uRnJhbWUgPSByZXF1ZXN0QW5pbWF0aW9uRnJhbWUoKCkgPT4ge1xyXG4gICAgICB0aGlzLmFuaW1hdGlvbkZyYW1lID0gbnVsbDtcclxuICAgICAgdGhpcy5iZXJlaWNoQmVyZWNobmVuKGZhbHNlLCB0cnVlKTtcclxuICAgIH0pO1xyXG4gIH1cclxuXHJcbiAgcHJpdmF0ZSBzaWNodGJhcmVuQmVyZWljaFNldHplbihiZXJlaWNoOiBNcmRWaXJ0dWFsU2Nyb2xsUmFuZ2UpOiB2b2lkIHtcclxuICAgIGlmIChiZXJlaWNoLnN0YXJ0ID09PSB0aGlzLnNpY2h0YmFyZXJCZXJlaWNoLnN0YXJ0ICYmIGJlcmVpY2guZW5kID09PSB0aGlzLnNpY2h0YmFyZXJCZXJlaWNoLmVuZCkge1xyXG4gICAgICByZXR1cm47XHJcbiAgICB9XHJcbiAgICB0aGlzLnNpY2h0YmFyZXJCZXJlaWNoID0gYmVyZWljaDtcclxuICAgIFByb21pc2UucmVzb2x2ZSgpLnRoZW4oKCkgPT4gdGhpcy5uZ1pvbmUucnVuKCgpID0+IHRoaXMuc2ljaHRiYXJlckJlcmVpY2hDaGFuZ2UuZW1pdCh7Li4uYmVyZWljaH0pKSk7XHJcbiAgfVxyXG5cclxuICAvKipcclxuICAgKiBAcGFyYW0gZXJ6d2luZ2VuIEF1Y2ggbmV1IGF1ZmJhdWVuLCB3ZW5uIHNpY2ggZGVyIEJlcmVpY2ggbmljaHQgZ2VhZW5kZXJ0IGhhdCAoei4gQi4gbmV1ZSBJdGVtcylcclxuICAgKiBAcGFyYW0gcmVuZGVybiBTb2ZvcnQgcmVuZGVybjsgaW0gSW5wdXQtU2V0dGVyIG5pY2h0IG5vZXRpZywgd2VpbCBkaWUgQ2hhbmdlIERldGVjdGlvbiBvaG5laGluIGZvbGd0XHJcbiAgICovXHJcbiAgcHJpdmF0ZSBiZXJlaWNoQmVyZWNobmVuKGVyendpbmdlbjogYm9vbGVhbiwgcmVuZGVybjogYm9vbGVhbik6IHZvaWQge1xyXG4gICAgY29uc3QgYW56YWhsID0gdGhpcy5faXRlbXMubGVuZ3RoO1xyXG4gICAgdGhpcy5nZXNhbXRIb2VoZSA9IHRoaXMub2JlcmthbnRlKGFuemFobCk7XHJcblxyXG4gICAgbGV0IHN0YXJ0ID0gMDtcclxuICAgIGxldCBlbmRlID0gTWF0aC5taW4oYW56YWhsLCB0aGlzLmJ1ZmZlciAqIDIpO1xyXG4gICAgaWYgKHRoaXMuaW5pdGlhbGlzaWVydCAmJiBhbnphaGwgPiAwKSB7XHJcbiAgICAgIGNvbnN0IGVsZW1lbnQgPSB0aGlzLmVsZW1lbnRSZWYubmF0aXZlRWxlbWVudDtcclxuICAgICAgY29uc3QgaG9laGUgPSBlbGVtZW50LmNsaWVudEhlaWdodDtcclxuICAgICAgLy8gc2Nyb2xsVG9wIGlzdCBuYWNoIGRlbSBWZXJrbGVpbmVybiBkZXIgTGlzdGUgYmlzIHp1bSBuYWVjaHN0ZW4gTGF5b3V0IG5vY2ggZGVyIGFsdGUgV2VydFxyXG4gICAgICBjb25zdCBzY3JvbGxUb3AgPSBNYXRoLm1heCgwLCBNYXRoLm1pbihlbGVtZW50LnNjcm9sbFRvcCwgdGhpcy5nZXNhbXRIb2VoZSAtIGhvZWhlKSk7XHJcbiAgICAgIGNvbnN0IGVyc3RlciA9IHRoaXMuaW5kZXhCZWkoc2Nyb2xsVG9wKTtcclxuICAgICAgY29uc3QgbGV0enRlciA9IHRoaXMuaW5kZXhCZWkoc2Nyb2xsVG9wICsgaG9laGUpO1xyXG4gICAgICBzdGFydCA9IE1hdGgubWF4KDAsIGVyc3RlciAtIHRoaXMuYnVmZmVyKTtcclxuICAgICAgZW5kZSA9IE1hdGgubWluKGFuemFobCwgbGV0enRlciArIDEgKyB0aGlzLmJ1ZmZlcik7XHJcbiAgICAgIC8vIERpZSBaZWlsZSBhYiBkZXIgVW50ZXJrYW50ZSAoc2Nyb2xsVG9wICsgaG9laGUpIGlzdCBuaWNodCBtZWhyIHNpY2h0YmFyLCBkZXNoYWxiIGVpbiBQaXhlbCBkYXZvclxyXG4gICAgICB0aGlzLnNpY2h0YmFyZW5CZXJlaWNoU2V0emVuKHtzdGFydDogZXJzdGVyLCBlbmQ6IHRoaXMuaW5kZXhCZWkoTWF0aC5tYXgoc2Nyb2xsVG9wLCBzY3JvbGxUb3AgKyBob2VoZSAtIDEpKSArIDF9KTtcclxuICAgIH0gZWxzZSBpZiAodGhpcy5pbml0aWFsaXNpZXJ0KSB7XHJcbiAgICAgIHRoaXMuc2ljaHRiYXJlbkJlcmVpY2hTZXR6ZW4oe3N0YXJ0OiAwLCBlbmQ6IDB9KTtcclxuICAgIH1cclxuXHJcbiAgICBpZiAoIWVyendpbmdlbiAmJiBzdGFydCA9PT0gdGhpcy5iZXJlaWNoLnN0YXJ0ICYmIGVuZGUgPT09IHRoaXMuYmVyZWljaC5lbmQpIHtcclxuICAgICAgcmV0dXJuO1xyXG4gICAgfVxyXG4gICAgY29uc3QgYmVyZWljaEdlYWVuZGVydCA9IHN0YXJ0ICE9PSB0aGlzLmJlcmVpY2guc3RhcnQgfHwgZW5kZSAhPT0gdGhpcy5iZXJlaWNoLmVuZDtcclxuICAgIHRoaXMuYmVyZWljaCA9IHtzdGFydCwgZW5kOiBlbmRlfTtcclxuICAgIHRoaXMudmVyc2F0eiA9IHRoaXMub2JlcmthbnRlKHN0YXJ0KTtcclxuICAgIHRoaXMuc2ljaHRiYXJlRWludHJhZWdlID0gdGhpcy5faXRlbXMuc2xpY2Uoc3RhcnQsIGVuZGUpLm1hcCgoaXRlbTogVCwgaTogbnVtYmVyKSA9PiAoe2l0ZW0sIGluZGV4OiBzdGFydCArIGksIGhvZWhlOiB0aGlzLmhvZWhlVm9uKHN0YXJ0ICsgaSl9KSk7XHJcblxyXG4gICAgaWYgKHJlbmRlcm4pIHtcclxuICAgICAgLy8gSW4gZGVyIFpvbmUgcmVuZGVybiwgZGFtaXQgRXZlbnQtTGlzdGVuZXIgaW0gWmVpbGVuLVRlbXBsYXRlIGVpbmUgQ2hhbmdlIERldGVjdGlvbiBhdXNsb2VzZW5cclxuICAgICAgdGhpcy5uZ1pvbmUucnVuKCgpID0+IHRoaXMuY2RyLmRldGVjdENoYW5nZXMoKSk7XHJcbiAgICB9IGVsc2Uge1xyXG4gICAgICB0aGlzLmNkci5tYXJrRm9yQ2hlY2soKTtcclxuICAgIH1cclxuICAgIGlmIChiZXJlaWNoR2VhZW5kZXJ0KSB7XHJcbiAgICAgIC8vIEFzeW5jaHJvbiwgZGFtaXQgZGVyIEF1ZnJ1ZmVyIHNlaW5lbiBadXN0YW5kIG5pY2h0IHdhZWhyZW5kIGVpbmVyIGxhdWZlbmRlbiBDaGFuZ2UgRGV0ZWN0aW9uIGFlbmRlcnRcclxuICAgICAgY29uc3QgYmVyZWljaCA9IHRoaXMucmVuZGVyZWRSYW5nZTtcclxuICAgICAgUHJvbWlzZS5yZXNvbHZlKCkudGhlbigoKSA9PiB0aGlzLm5nWm9uZS5ydW4oKCkgPT4gdGhpcy52aXNpYmxlUmFuZ2VDaGFuZ2UuZW1pdChiZXJlaWNoKSkpO1xyXG4gICAgfVxyXG4gIH1cclxufVxyXG4iLCI8ZGl2IGNsYXNzPVwibXJkLXZpcnR1YWwtc2Nyb2xsLXBsYXR6aGFsdGVyXCIgW3N0eWxlLmhlaWdodC5weF09XCJnZXNhbXRIb2VoZVwiPjwvZGl2PlxyXG48ZGl2IGNsYXNzPVwibXJkLXZpcnR1YWwtc2Nyb2xsLWluaGFsdFwiIFtzdHlsZS50cmFuc2Zvcm1dPVwiJ3RyYW5zbGF0ZVkoJyArIHZlcnNhdHogKyAncHgpJ1wiPlxyXG4gIDxkaXYgY2xhc3M9XCJtcmQtdmlydHVhbC1zY3JvbGwtemVpbGVcIiAqbmdGb3I9XCJsZXQgZWludHJhZyBvZiBzaWNodGJhcmVFaW50cmFlZ2U7IHRyYWNrQnk6IGVpbnRyYWdUcmFja0J5XCIgW3N0eWxlLmhlaWdodC5weF09XCJlaW50cmFnLmhvZWhlXCI+XHJcbiAgICA8bmctY29udGFpbmVyICpuZ1RlbXBsYXRlT3V0bGV0PVwidGVtcGxhdGU7IGNvbnRleHQ6IHskaW1wbGljaXQ6IGVpbnRyYWcuaXRlbSwgaW5kZXg6IGVpbnRyYWcuaW5kZXh9XCI+PC9uZy1jb250YWluZXI+XHJcbiAgPC9kaXY+XHJcbjwvZGl2PlxyXG4iXX0=