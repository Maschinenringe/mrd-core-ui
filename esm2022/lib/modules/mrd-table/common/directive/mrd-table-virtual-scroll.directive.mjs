import { DataSource } from '@angular/cdk/collections';
import { Directive, EventEmitter, Input, Output, numberAttribute } from '@angular/core';
import { BehaviorSubject, isObservable, of } from 'rxjs';
import { MrdTableDataSource } from '../model/mrd-table-data-source';
import * as i0 from "@angular/core";
import * as i1 from "@angular/cdk/table";
/** Liefert der CDK-Tabelle nur den Ausschnitt; die Gesamtdaten verwaltet die Direktive */
class AusschnittQuelle extends DataSource {
    zeilen = new BehaviorSubject([]);
    connect() {
        return this.zeilen;
    }
    disconnect() {
        // Die Direktive beendet den Strom beim Zerstoeren
    }
}
/**
 * Virtuelles Scrollen fuer `mrd-table`: gerendert werden nur die sichtbaren Zeilen samt Puffer, oben und unten halten
 * Platzhalter die Scrollhoehe. Ohne transform, daher funktionieren angeheftete Kopf-/Fusszeilen und Spalten weiter.
 *
 * Die Daten kommen ueber die Direktive statt ueber `dataSource`; alle Datenzeilen muessen genau `zeilenHoehe` hoch sein.
 * Gescrollt wird im naechsten scrollbaren Vorfahren (Hoehe bzw. max-height und overflow: auto setzen).
 *
 * `<div class="h-96 overflow-auto"><table mrd-table [mrdTableVirtualScroll]="quelle" zeilenHoehe="48">...</table></div>`
 */
export class MrdTableVirtualScrollDirective {
    tabelle;
    elementRef;
    ngZone;
    set daten(daten) {
        this.datenAbo?.unsubscribe();
        this.vorherigeQuelle?.disconnect();
        this.vorherigeQuelle = daten instanceof MrdTableDataSource ? daten : null;
        const strom = daten instanceof MrdTableDataSource
            ? daten.connect()
            : isObservable(daten) ? daten : of(daten ?? []);
        this.datenAbo = strom.subscribe((zeilen) => {
            this.alle = zeilen ?? [];
            this.aktualisieren(true);
        });
    }
    /** Feste Hoehe jeder Datenzeile in px */
    zeilenHoehe;
    /** Zusaetzlich gerenderte Zeilen ober- und unterhalb des sichtbaren Bereichs */
    puffer = 10;
    bereichGeaendert = new EventEmitter();
    bereich = { start: 0, ende: 0 };
    /** Anzahl aller Zeilen (nach Filter) */
    get anzahl() {
        return this.alle.length;
    }
    alle = [];
    quelle = new AusschnittQuelle();
    datenAbo;
    vorherigeQuelle = null;
    scrollContainer;
    platzhalterOben;
    platzhalterUnten;
    groessenBeobachter;
    bereit = false;
    scrollHandler = () => this.aktualisieren(false);
    constructor(tabelle, elementRef, ngZone) {
        this.tabelle = tabelle;
        this.elementRef = elementRef;
        this.ngZone = ngZone;
    }
    ngOnInit() {
        this.tabelle.dataSource = this.quelle;
    }
    ngAfterViewInit() {
        this.scrollContainer = this.scrollContainerSuchen();
        // Sonst verschiebt der Browser beim Austauschen der Zeilen die Scrollposition (Scroll Anchoring)
        this.scrollContainer.style.overflowAnchor = 'none';
        this.platzhalterEinfuegen();
        this.ngZone.runOutsideAngular(() => {
            this.scrollContainer.addEventListener('scroll', this.scrollHandler, { passive: true });
            this.groessenBeobachter = new ResizeObserver(() => this.aktualisieren(false));
            this.groessenBeobachter.observe(this.scrollContainer);
        });
        this.bereit = true;
        // Erst nach dem laufenden Change-Detection-Durchlauf: neue Zeilen in ngAfterViewInit wuerden NG0100 ausloesen
        Promise.resolve().then(() => this.aktualisieren(true));
    }
    ngOnDestroy() {
        this.scrollContainer?.removeEventListener('scroll', this.scrollHandler);
        this.groessenBeobachter?.disconnect();
        this.datenAbo?.unsubscribe();
        this.vorherigeQuelle?.disconnect();
        this.quelle.zeilen.complete();
        this.platzhalterOben?.remove();
        this.platzhalterUnten?.remove();
    }
    /** Scrollt zur Zeile mit dem Index (bezogen auf die gefilterten und sortierten Daten) */
    scrollToIndex(index, behavior = 'auto') {
        const ziel = Math.max(0, Math.min(index, this.alle.length - 1));
        this.scrollContainer?.scrollTo({ top: this.datenBeginn() + ziel * this.zeilenHoehe, behavior });
    }
    /** Berechnet den Ausschnitt; `erzwingen`, wenn sich die Daten geaendert haben */
    aktualisieren(erzwingen) {
        if (!this.bereit) {
            this.quelle.zeilen.next(this.alle.slice(0, this.puffer * 2));
            return;
        }
        const hoehe = Math.max(this.zeilenHoehe, 1);
        const sichtbarAb = Math.max(0, this.scrollContainer.scrollTop - this.datenBeginn());
        const erste = Math.floor(sichtbarAb / hoehe);
        const sichtbar = Math.ceil(this.scrollContainer.clientHeight / hoehe) + 1;
        const start = Math.max(0, Math.min(erste - this.puffer, this.alle.length));
        const ende = Math.min(this.alle.length, erste + sichtbar + this.puffer);
        if (!erzwingen && start === this.bereich.start && ende === this.bereich.ende) {
            return;
        }
        this.bereich = { start, ende: Math.max(start, ende) };
        this.platzhalterSetzen(start * hoehe, (this.alle.length - this.bereich.ende) * hoehe);
        // Nur bei geaendertem Ausschnitt zurueck in die Zone, damit Scrollen allein keine Change Detection ausloest
        this.ngZone.run(() => {
            this.quelle.zeilen.next(this.alle.slice(this.bereich.start, this.bereich.ende));
            this.bereichGeaendert.emit(this.bereich);
        });
    }
    /**
     * Abstand vom Anfang des Scrollinhalts bis zur ersten Datenzeile (Inhalt ueber der Tabelle und Kopfzeilen),
     * gemessen am oberen Platzhalter; angeheftete Kopfzeilen verschieben ihn nicht
     */
    datenBeginn() {
        const container = this.scrollContainer.getBoundingClientRect();
        return this.platzhalterOben.getBoundingClientRect().top - container.top - this.scrollContainer.clientTop + this.scrollContainer.scrollTop;
    }
    scrollContainerSuchen() {
        let element = this.elementRef.nativeElement.parentElement;
        while (element) {
            const overflow = getComputedStyle(element).overflowY;
            if (overflow === 'auto' || overflow === 'scroll') {
                return element;
            }
            element = element.parentElement;
        }
        return document.scrollingElement ?? document.documentElement;
    }
    /**
     * Platzhalter direkt vor der ersten und hinter der letzten Datenzeile. Angular fuegt Zeilen vor dem Anker des
     * Zeilen-Outlets ein, die Platzhalter bleiben daher an ihrem Platz.
     */
    platzhalterEinfuegen() {
        const anker = this.tabelle._rowOutlet.elementRef.nativeElement;
        const kopfAnker = this.tabelle._headerRowOutlet.elementRef.nativeElement;
        const eltern = anker.parentNode;
        const nativ = this.elementRef.nativeElement.tagName === 'TABLE';
        this.platzhalterOben = this.platzhalterErzeugen(nativ);
        this.platzhalterUnten = this.platzhalterErzeugen(nativ);
        // Native Tabelle: eigener tbody; Element-Variante: Datenzeilen folgen auf den Anker der Kopfzeilen
        const vorErsterZeile = eltern === kopfAnker.parentNode ? kopfAnker.nextSibling : eltern.firstChild;
        eltern.insertBefore(this.platzhalterOben, vorErsterZeile);
        eltern.insertBefore(this.platzhalterUnten, anker.nextSibling);
    }
    platzhalterErzeugen(nativ) {
        const platzhalter = document.createElement(nativ ? 'tr' : 'div');
        platzhalter.className = 'mrd-table-virtual-platzhalter';
        platzhalter.setAttribute('aria-hidden', 'true');
        if (nativ) {
            platzhalter.appendChild(document.createElement('td'));
        }
        return platzhalter;
    }
    platzhalterSetzen(oben, unten) {
        const spalten = this.spaltenAnzahl();
        this.platzhalterHoehe(this.platzhalterOben, oben, spalten);
        this.platzhalterHoehe(this.platzhalterUnten, unten, spalten);
    }
    /** Bleibt auch mit Hoehe 0 im Layout, weil datenBeginn() am oberen Platzhalter misst */
    platzhalterHoehe(platzhalter, hoehe, spalten) {
        const zelle = platzhalter.firstElementChild;
        (zelle ?? platzhalter).style.height = `${hoehe}px`;
        if (zelle) {
            zelle.colSpan = spalten;
        }
    }
    spaltenAnzahl() {
        const zeile = this.elementRef.nativeElement.querySelector('.mrd-row, .mrd-header-row');
        return Math.max(1, zeile ? Array.from(zeile.children).reduce((summe, zelle) => summe + (zelle.colSpan || 1), 0) : 1);
    }
    /** @nocollapse */ static ɵfac = function MrdTableVirtualScrollDirective_Factory(t) { return new (t || MrdTableVirtualScrollDirective)(i0.ɵɵdirectiveInject(i1.CdkTable), i0.ɵɵdirectiveInject(i0.ElementRef), i0.ɵɵdirectiveInject(i0.NgZone)); };
    /** @nocollapse */ static ɵdir = /** @pureOrBreakMyCode */ i0.ɵɵdefineDirective({ type: MrdTableVirtualScrollDirective, selectors: [["table", "mrd-table", "", "mrdTableVirtualScroll", ""], ["mrd-table", "mrdTableVirtualScroll", ""]], hostAttrs: [1, "mrd-table-virtual"], hostVars: 2, hostBindings: function MrdTableVirtualScrollDirective_HostBindings(rf, ctx) { if (rf & 2) {
            i0.ɵɵstyleProp("--mrd-table-zeilen-hoehe", ctx.zeilenHoehe, "px");
        } }, inputs: { daten: ["mrdTableVirtualScroll", "daten"], zeilenHoehe: ["zeilenHoehe", "zeilenHoehe", numberAttribute], puffer: ["puffer", "puffer", numberAttribute] }, outputs: { bereichGeaendert: "bereichGeaendert" }, exportAs: ["mrdTableVirtualScroll"], features: [i0.ɵɵInputTransformsFeature] });
}
(function () { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(MrdTableVirtualScrollDirective, [{
        type: Directive,
        args: [{
                selector: 'table[mrd-table][mrdTableVirtualScroll], mrd-table[mrdTableVirtualScroll]',
                exportAs: 'mrdTableVirtualScroll',
                host: {
                    'class': 'mrd-table-virtual',
                    '[style.--mrd-table-zeilen-hoehe.px]': 'zeilenHoehe'
                }
            }]
    }], function () { return [{ type: i1.CdkTable }, { type: i0.ElementRef }, { type: i0.NgZone }]; }, { daten: [{
            type: Input,
            args: [{ alias: 'mrdTableVirtualScroll', required: true }]
        }], zeilenHoehe: [{
            type: Input,
            args: [{ required: true, transform: numberAttribute }]
        }], puffer: [{
            type: Input,
            args: [{ transform: numberAttribute }]
        }], bereichGeaendert: [{
            type: Output
        }] }); })();
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibXJkLXRhYmxlLXZpcnR1YWwtc2Nyb2xsLmRpcmVjdGl2ZS5qcyIsInNvdXJjZVJvb3QiOiIiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uL3Byb2plY3RzL21yZC1jb3JlLXVpL3NyYy9saWIvbW9kdWxlcy9tcmQtdGFibGUvY29tbW9uL2RpcmVjdGl2ZS9tcmQtdGFibGUtdmlydHVhbC1zY3JvbGwuZGlyZWN0aXZlLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBLE9BQU8sRUFBRSxVQUFVLEVBQUUsTUFBTSwwQkFBMEIsQ0FBQztBQUV0RCxPQUFPLEVBQWlCLFNBQVMsRUFBYyxZQUFZLEVBQUUsS0FBSyxFQUE2QixNQUFNLEVBQUUsZUFBZSxFQUFFLE1BQU0sZUFBZSxDQUFDO0FBQzlJLE9BQU8sRUFBRSxlQUFlLEVBQTRCLFlBQVksRUFBRSxFQUFFLEVBQUUsTUFBTSxNQUFNLENBQUM7QUFDbkYsT0FBTyxFQUFFLGtCQUFrQixFQUFFLE1BQU0sZ0NBQWdDLENBQUM7OztBQVdwRSwwRkFBMEY7QUFDMUYsTUFBTSxnQkFBb0IsU0FBUSxVQUFhO0lBQzdCLE1BQU0sR0FBeUIsSUFBSSxlQUFlLENBQU0sRUFBRSxDQUFDLENBQUM7SUFFckUsT0FBTztRQUNaLE9BQU8sSUFBSSxDQUFDLE1BQU0sQ0FBQztJQUNyQixDQUFDO0lBRU0sVUFBVTtRQUNmLGtEQUFrRDtJQUNwRCxDQUFDO0NBQ0Y7QUFFRDs7Ozs7Ozs7R0FRRztBQVNILE1BQU0sT0FBTyw4QkFBOEI7SUEwQy9CO0lBQ0E7SUFDQTtJQTFDVixJQUFvRSxLQUFLLENBQUMsS0FBb0M7UUFDNUcsSUFBSSxDQUFDLFFBQVEsRUFBRSxXQUFXLEVBQUUsQ0FBQztRQUM3QixJQUFJLENBQUMsZUFBZSxFQUFFLFVBQVUsRUFBRSxDQUFDO1FBQ25DLElBQUksQ0FBQyxlQUFlLEdBQUcsS0FBSyxZQUFZLGtCQUFrQixDQUFDLENBQUMsQ0FBQyxLQUFLLENBQUMsQ0FBQyxDQUFDLElBQUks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QThCOzRGQUE5Qiw4QkFBOEI7OzhHQWdCTixlQUFlLGdDQUcvQixlQUFlOzt1RkFuQnZCLDhCQUE4QjtjQVIxQyxTQUFTO2VBQUM7Z0JBQ1QsUUFBUSxFQUFFLDJFQUEyRTtnQkFDckYsUUFBUSxFQUFFLHVCQUF1QjtnQkFDakMsSUFBSSxFQUFFO29CQUNKLE9BQU8sRUFBRSxtQkFBbUI7b0JBQzVCLHFDQUFxQyxFQUFFLGFBQWE7aUJBQ3JEO2FBQ0Y7eUdBR3FFLEtBQUs7a0JBQXhFLEtBQUs7bUJBQUMsRUFBQyxLQUFLLEVBQUUsdUJBQXVCLEVBQUUsUUFBUSxFQUFFLElBQUksRUFBQztZQWNLLFdBQVc7a0JBQXRFLEtBQUs7bUJBQUMsRUFBQyxRQUFRLEVBQUUsSUFBSSxFQUFFLFNBQVMsRUFBRSxlQUFlLEVBQUM7WUFHUCxNQUFNO2tCQUFqRCxLQUFLO21CQUFDLEVBQUMsU0FBUyxFQUFFLGVBQWUsRUFBQztZQUVULGdCQUFnQjtrQkFBekMsTUFBTSIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7IERhdGFTb3VyY2UgfSBmcm9tICdAYW5ndWxhci9jZGsvY29sbGVjdGlvbnMnO1xyXG5pbXBvcnQgeyBDZGtUYWJsZSB9IGZyb20gJ0Bhbmd1bGFyL2Nkay90YWJsZSc7XHJcbmltcG9ydCB7IEFmdGVyVmlld0luaXQsIERpcmVjdGl2ZSwgRWxlbWVudFJlZiwgRXZlbnRFbWl0dGVyLCBJbnB1dCwgTmdab25lLCBPbkRlc3Ryb3ksIE9uSW5pdCwgT3V0cHV0LCBudW1iZXJBdHRyaWJ1dGUgfSBmcm9tICdAYW5ndWxhci9jb3JlJztcclxuaW1wb3J0IHsgQmVoYXZpb3JTdWJqZWN0LCBPYnNlcnZhYmxlLCBTdWJzY3JpcHRpb24sIGlzT2JzZXJ2YWJsZSwgb2YgfSBmcm9tICdyeGpzJztcclxuaW1wb3J0IHsgTXJkVGFibGVEYXRhU291cmNlIH0gZnJvbSAnLi4vbW9kZWwvbXJkLXRhYmxlLWRhdGEtc291cmNlJztcclxuXHJcbi8qKiBEYXRlbiBmdWVyIGRpZSB2aXJ0dWVsbGUgVGFiZWxsZTsgZWluZSBNcmRUYWJsZURhdGFTb3VyY2UgbGllZmVydCBzaWUgYmVyZWl0cyBnZWZpbHRlcnQgdW5kIHNvcnRpZXJ0ICovXHJcbmV4cG9ydCB0eXBlIE1yZFRhYmxlVmlydHVhbFNjcm9sbERhdGVuPFQ+ID0gTXJkVGFibGVEYXRhU291cmNlPFQ+IHwgVFtdIHwgT2JzZXJ2YWJsZTxUW10+O1xyXG5cclxuLyoqIEdlcmVuZGVydGVyIEF1c3NjaG5pdHQ6IEluZGV4IGRlciBlcnN0ZW4gdW5kIGhpbnRlciBkZXIgbGV0enRlbiBnZXJlbmRlcnRlbiBaZWlsZSAoaW5rbC4gUHVmZmVyKSAqL1xyXG5leHBvcnQgaW50ZXJmYWNlIE1yZFRhYmxlVmlydHVhbFNjcm9sbEJlcmVpY2gge1xyXG4gIHN0YXJ0OiBudW1iZXI7XHJcbiAgZW5kZTogbnVtYmVyO1xyXG59XHJcblxyXG4vKiogTGllZmVydCBkZXIgQ0RLLVRhYmVsbGUgbnVyIGRlbiBBdXNzY2huaXR0OyBkaWUgR2VzYW10ZGF0ZW4gdmVyd2FsdGV0IGRpZSBEaXJla3RpdmUgKi9cclxuY2xhc3MgQXVzc2Nobml0dFF1ZWxsZTxUPiBleHRlbmRzIERhdGFTb3VyY2U8VD4ge1xyXG4gIHB1YmxpYyByZWFkb25seSB6ZWlsZW46IEJlaGF2aW9yU3ViamVjdDxUW10+ID0gbmV3IEJlaGF2aW9yU3ViamVjdDxUW10+KFtdKTtcclxuXHJcbiAgcHVibGljIGNvbm5lY3QoKTogT2JzZXJ2YWJsZTxUW10+IHtcclxuICAgIHJldHVybiB0aGlzLnplaWxlbjtcclxuICB9XHJcblxyXG4gIHB1YmxpYyBkaXNjb25uZWN0KCk6IHZvaWQge1xyXG4gICAgLy8gRGllIERpcmVrdGl2ZSBiZWVuZGV0IGRlbiBTdHJvbSBiZWltIFplcnN0b2VyZW5cclxuICB9XHJcbn1cclxuXHJcbi8qKlxyXG4gKiBWaXJ0dWVsbGVzIFNjcm9sbGVuIGZ1ZXIgYG1yZC10YWJsZWA6IGdlcmVuZGVydCB3ZXJkZW4gbnVyIGRpZSBzaWNodGJhcmVuIFplaWxlbiBzYW10IFB1ZmZlciwgb2JlbiB1bmQgdW50ZW4gaGFsdGVuXHJcbiAqIFBsYXR6aGFsdGVyIGRpZSBTY3JvbGxob2VoZS4gT2huZSB0cmFuc2Zvcm0sIGRhaGVyIGZ1bmt0aW9uaWVyZW4gYW5nZWhlZnRldGUgS29wZi0vRnVzc3plaWxlbiB1bmQgU3BhbHRlbiB3ZWl0ZXIuXHJcbiAqXHJcbiAqIERpZSBEYXRlbiBrb21tZW4gdWViZXIgZGllIERpcmVrdGl2ZSBzdGF0dCB1ZWJlciBgZGF0YVNvdXJjZWA7IGFsbGUgRGF0ZW56ZWlsZW4gbXVlc3NlbiBnZW5hdSBgemVpbGVuSG9laGVgIGhvY2ggc2Vpbi5cclxuICogR2VzY3JvbGx0IHdpcmQgaW0gbmFlY2hzdGVuIHNjcm9sbGJhcmVuIFZvcmZhaHJlbiAoSG9laGUgYnp3LiBtYXgtaGVpZ2h0IHVuZCBvdmVyZmxvdzogYXV0byBzZXR6ZW4pLlxyXG4gKlxyXG4gKiBgPGRpdiBjbGFzcz1cImgtOTYgb3ZlcmZsb3ctYXV0b1wiPjx0YWJsZSBtcmQtdGFibGUgW21yZFRhYmxlVmlydHVhbFNjcm9sbF09XCJxdWVsbGVcIiB6ZWlsZW5Ib2VoZT1cIjQ4XCI+Li4uPC90YWJsZT48L2Rpdj5gXHJcbiAqL1xyXG5ARGlyZWN0aXZlKHtcclxuICBzZWxlY3RvcjogJ3RhYmxlW21yZC10YWJsZV1bbXJkVGFibGVWaXJ0dWFsU2Nyb2xsXSwgbXJkLXRhYmxlW21yZFRhYmxlVmlydHVhbFNjcm9sbF0nLFxyXG4gIGV4cG9ydEFzOiAnbXJkVGFibGVWaXJ0dWFsU2Nyb2xsJyxcclxuICBob3N0OiB7XHJcbiAgICAnY2xhc3MnOiAnbXJkLXRhYmxlLXZpcnR1YWwnLFxyXG4gICAgJ1tzdHlsZS4tLW1yZC10YWJsZS16ZWlsZW4taG9laGUucHhdJzogJ3plaWxlbkhvZWhlJ1xyXG4gIH1cclxufSlcclxuZXhwb3J0IGNsYXNzIE1yZFRhYmxlVmlydHVhbFNjcm9sbERpcmVjdGl2ZTxUPiBpbXBsZW1lbnRzIE9uSW5pdCwgQWZ0ZXJWaWV3SW5pdCwgT25EZXN0cm95IHtcclxuXHJcbiAgQElucHV0KHthbGlhczogJ21yZFRhYmxlVmlydHVhbFNjcm9sbCcsIHJlcXVpcmVkOiB0cnVlfSkgcHVibGljIHNldCBkYXRlbihkYXRlbjogTXJkVGFibGVWaXJ0dWFsU2Nyb2xsRGF0ZW48VD4pIHtcclxuICAgIHRoaXMuZGF0ZW5BYm8/LnVuc3Vic2NyaWJlKCk7XHJcbiAgICB0aGlzLnZvcmhlcmlnZVF1ZWxsZT8uZGlzY29ubmVjdCgpO1xyXG4gICAgdGhpcy52b3JoZXJpZ2VRdWVsbGUgPSBkYXRlbiBpbnN0YW5jZW9mIE1yZFRhYmxlRGF0YVNvdXJjZSA/IGRhdGVuIDogbnVsbDtcclxuICAgIGNvbnN0IHN0cm9tOiBPYnNlcnZhYmxlPHJlYWRvbmx5IFRbXT4gPSBkYXRlbiBpbnN0YW5jZW9mIE1yZFRhYmxlRGF0YVNvdXJjZVxyXG4gICAgICA/IGRhdGVuLmNvbm5lY3QoKVxyXG4gICAgICA6IGlzT2JzZXJ2YWJsZShkYXRlbikgPyBkYXRlbiA6IG9mKGRhdGVuID8/IFtdKTtcclxuICAgIHRoaXMuZGF0ZW5BYm8gPSBzdHJvbS5zdWJzY3JpYmUoKHplaWxlbjogcmVhZG9ubHkgVFtdKSA9PiB7XHJcbiAgICAgIHRoaXMuYWxsZSA9IHplaWxlbiA/PyBbXTtcclxuICAgICAgdGhpcy5ha3R1YWxpc2llcmVuKHRydWUpO1xyXG4gICAgfSk7XHJcbiAgfVxyXG5cclxuICAvKiogRmVzdGUgSG9laGUgamVkZXIgRGF0ZW56ZWlsZSBpbiBweCAqL1xyXG4gIEBJbnB1dCh7cmVxdWlyZWQ6IHRydWUsIHRyYW5zZm9ybTogbnVtYmVyQXR0cmlidXRlfSkgcHVibGljIHplaWxlbkhvZWhlOiBudW1iZXI7XHJcblxyXG4gIC8qKiBadXNhZXR6bGljaCBnZXJlbmRlcnRlIFplaWxlbiBvYmVyLSB1bmQgdW50ZXJoYWxiIGRlcyBzaWNodGJhcmVuIEJlcmVpY2hzICovXHJcbiAgQElucHV0KHt0cmFuc2Zvcm06IG51bWJlckF0dHJpYnV0ZX0pIHB1YmxpYyBwdWZmZXI6IG51bWJlciA9IDEwO1xyXG5cclxuICBAT3V0cHV0KCkgcHVibGljIHJlYWRvbmx5IGJlcmVpY2hHZWFlbmRlcnQ6IEV2ZW50RW1pdHRlcjxNcmRUYWJsZVZpcnR1YWxTY3JvbGxCZXJlaWNoPiA9IG5ldyBFdmVudEVtaXR0ZXI8TXJkVGFibGVWaXJ0dWFsU2Nyb2xsQmVyZWljaD4oKTtcclxuXHJcbiAgcHVibGljIGJlcmVpY2g6IE1yZFRhYmxlVmlydHVhbFNjcm9sbEJlcmVpY2ggPSB7IHN0YXJ0OiAwLCBlbmRlOiAwIH07XHJcblxyXG4gIC8qKiBBbnphaGwgYWxsZXIgWmVpbGVuIChuYWNoIEZpbHRlcikgKi9cclxuICBwdWJsaWMgZ2V0IGFuemFobCgpOiBudW1iZXIge1xyXG4gICAgcmV0dXJuIHRoaXMuYWxsZS5sZW5ndGg7XHJcbiAgfVxyXG5cclxuICBwcml2YXRlIGFsbGU6IHJlYWRvbmx5IFRbXSA9IFtdO1xyXG4gIHByaXZhdGUgcmVhZG9ubHkgcXVlbGxlOiBBdXNzY2huaXR0UXVlbGxlPFQ+ID0gbmV3IEF1c3NjaG5pdHRRdWVsbGU8VD4oKTtcclxuICBwcml2YXRlIGRhdGVuQWJvOiBTdWJzY3JpcHRpb247XHJcbiAgcHJpdmF0ZSB2b3JoZXJpZ2VRdWVsbGU6IE1yZFRhYmxlRGF0YVNvdXJjZTxUPiB8IG51bGwgPSBudWxsO1xyXG4gIHByaXZhdGUgc2Nyb2xsQ29udGFpbmVyOiBIVE1MRWxlbWVudDtcclxuICBwcml2YXRlIHBsYXR6aGFsdGVyT2JlbjogSFRNTEVsZW1lbnQ7XHJcbiAgcHJpdmF0ZSBwbGF0emhhbHRlclVudGVuOiBIVE1MRWxlbWVudDtcclxuICBwcml2YXRlIGdyb2Vzc2VuQmVvYmFjaHRlcjogUmVzaXplT2JzZXJ2ZXI7XHJcbiAgcHJpdmF0ZSBiZXJlaXQ6IGJvb2xlYW4gPSBmYWxzZTtcclxuICBwcml2YXRlIHJlYWRvbmx5IHNjcm9sbEhhbmRsZXI6ICgpID0+IHZvaWQgPSAoKTogdm9pZCA9PiB0aGlzLmFrdHVhbGlzaWVyZW4oZmFsc2UpO1xyXG5cclxuICBjb25zdHJ1Y3RvcihcclxuICAgIHByaXZhdGUgdGFiZWxsZTogQ2RrVGFibGU8VD4sXHJcbiAgICBwcml2YXRlIGVsZW1lbnRSZWY6IEVsZW1lbnRSZWY8SFRNTEVsZW1lbnQ+LFxyXG4gICAgcHJpdmF0ZSBuZ1pvbmU6IE5nWm9uZVxyXG4gICkge31cclxuXHJcbiAgbmdPbkluaXQoKTogdm9pZCB7XHJcbiAgICB0aGlzLnRhYmVsbGUuZGF0YVNvdXJjZSA9IHRoaXMucXVlbGxlO1xyXG4gIH1cclxuXHJcbiAgbmdBZnRlclZpZXdJbml0KCk6IHZvaWQge1xyXG4gICAgdGhpcy5zY3JvbGxDb250YWluZXIgPSB0aGlzLnNjcm9sbENvbnRhaW5lclN1Y2hlbigpO1xyXG4gICAgLy8gU29uc3QgdmVyc2NoaWVidCBkZXIgQnJvd3NlciBiZWltIEF1c3RhdXNjaGVuIGRlciBaZWlsZW4gZGllIFNjcm9sbHBvc2l0aW9uIChTY3JvbGwgQW5jaG9yaW5nKVxyXG4gICAgdGhpcy5zY3JvbGxDb250YWluZXIuc3R5bGUub3ZlcmZsb3dBbmNob3IgPSAnbm9uZSc7XHJcbiAgICB0aGlzLnBsYXR6aGFsdGVyRWluZnVlZ2VuKCk7XHJcbiAgICB0aGlzLm5nWm9uZS5ydW5PdXRzaWRlQW5ndWxhcigoKSA9PiB7XHJcbiAgICAgIHRoaXMuc2Nyb2xsQ29udGFpbmVyLmFkZEV2ZW50TGlzdGVuZXIoJ3Njcm9sbCcsIHRoaXMuc2Nyb2xsSGFuZGxlciwge3Bhc3NpdmU6IHRydWV9KTtcclxuICAgICAgdGhpcy5ncm9lc3NlbkJlb2JhY2h0ZXIgPSBuZXcgUmVzaXplT2JzZXJ2ZXIoKCkgPT4gdGhpcy5ha3R1YWxpc2llcmVuKGZhbHNlKSk7XHJcbiAgICAgIHRoaXMuZ3JvZXNzZW5CZW9iYWNodGVyLm9ic2VydmUodGhpcy5zY3JvbGxDb250YWluZXIpO1xyXG4gICAgfSk7XHJcbiAgICB0aGlzLmJlcmVpdCA9IHRydWU7XHJcbiAgICAvLyBFcnN0IG5hY2ggZGVtIGxhdWZlbmRlbiBDaGFuZ2UtRGV0ZWN0aW9uLUR1cmNobGF1ZjogbmV1ZSBaZWlsZW4gaW4gbmdBZnRlclZpZXdJbml0IHd1ZXJkZW4gTkcwMTAwIGF1c2xvZXNlblxyXG4gICAgUHJvbWlzZS5yZXNvbHZlKCkudGhlbigoKSA9PiB0aGlzLmFrdHVhbGlzaWVyZW4odHJ1ZSkpO1xyXG4gIH1cclxuXHJcbiAgbmdPbkRlc3Ryb3koKTogdm9pZCB7XHJcbiAgICB0aGlzLnNjcm9sbENvbnRhaW5lcj8ucmVtb3ZlRXZlbnRMaXN0ZW5lcignc2Nyb2xsJywgdGhpcy5zY3JvbGxIYW5kbGVyKTtcclxuICAgIHRoaXMuZ3JvZXNzZW5CZW9iYWNodGVyPy5kaXNjb25uZWN0KCk7XHJcbiAgICB0aGlzLmRhdGVuQWJvPy51bnN1YnNjcmliZSgpO1xyXG4gICAgdGhpcy52b3JoZXJpZ2VRdWVsbGU/LmRpc2Nvbm5lY3QoKTtcclxuICAgIHRoaXMucXVlbGxlLnplaWxlbi5jb21wbGV0ZSgpO1xyXG4gICAgdGhpcy5wbGF0emhhbHRlck9iZW4/LnJlbW92ZSgpO1xyXG4gICAgdGhpcy5wbGF0emhhbHRlclVudGVuPy5yZW1vdmUoKTtcclxuICB9XHJcblxyXG4gIC8qKiBTY3JvbGx0IHp1ciBaZWlsZSBtaXQgZGVtIEluZGV4IChiZXpvZ2VuIGF1ZiBkaWUgZ2VmaWx0ZXJ0ZW4gdW5kIHNvcnRpZXJ0ZW4gRGF0ZW4pICovXHJcbiAgcHVibGljIHNjcm9sbFRvSW5kZXgoaW5kZXg6IG51bWJlciwgYmVoYXZpb3I6IFNjcm9sbEJlaGF2aW9yID0gJ2F1dG8nKTogdm9pZCB7XHJcbiAgICBjb25zdCB6aWVsOiBudW1iZXIgPSBNYXRoLm1heCgwLCBNYXRoLm1pbihpbmRleCwgdGhpcy5hbGxlLmxlbmd0aCAtIDEpKTtcclxuICAgIHRoaXMuc2Nyb2xsQ29udGFpbmVyPy5zY3JvbGxUbyh7IHRvcDogdGhpcy5kYXRlbkJlZ2lubigpICsgemllbCAqIHRoaXMuemVpbGVuSG9laGUsIGJlaGF2aW9yIH0pO1xyXG4gIH1cclxuXHJcbiAgLyoqIEJlcmVjaG5ldCBkZW4gQXVzc2Nobml0dDsgYGVyendpbmdlbmAsIHdlbm4gc2ljaCBkaWUgRGF0ZW4gZ2VhZW5kZXJ0IGhhYmVuICovXHJcbiAgcHJpdmF0ZSBha3R1YWxpc2llcmVuKGVyendpbmdlbjogYm9vbGVhbik6IHZvaWQge1xyXG4gICAgaWYgKCF0aGlzLmJlcmVpdCkge1xyXG4gICAgICB0aGlzLnF1ZWxsZS56ZWlsZW4ubmV4dCh0aGlzLmFsbGUuc2xpY2UoMCwgdGhpcy5wdWZmZXIgKiAyKSk7XHJcbiAgICAgIHJldHVybjtcclxuICAgIH1cclxuICAgIGNvbnN0IGhvZWhlOiBudW1iZXIgPSBNYXRoLm1heCh0aGlzLnplaWxlbkhvZWhlLCAxKTtcclxuICAgIGNvbnN0IHNpY2h0YmFyQWI6IG51bWJlciA9IE1hdGgubWF4KDAsIHRoaXMuc2Nyb2xsQ29udGFpbmVyLnNjcm9sbFRvcCAtIHRoaXMuZGF0ZW5CZWdpbm4oKSk7XHJcbiAgICBjb25zdCBlcnN0ZTogbnVtYmVyID0gTWF0aC5mbG9vcihzaWNodGJhckFiIC8gaG9laGUpO1xyXG4gICAgY29uc3Qgc2ljaHRiYXI6IG51bWJlciA9IE1hdGguY2VpbCh0aGlzLnNjcm9sbENvbnRhaW5lci5jbGllbnRIZWlnaHQgLyBob2VoZSkgKyAxO1xyXG4gICAgY29uc3Qgc3RhcnQ6IG51bWJlciA9IE1hdGgubWF4KDAsIE1hdGgubWluKGVyc3RlIC0gdGhpcy5wdWZmZXIsIHRoaXMuYWxsZS5sZW5ndGgpKTtcclxuICAgIGNvbnN0IGVuZGU6IG51bWJlciA9IE1hdGgubWluKHRoaXMuYWxsZS5sZW5ndGgsIGVyc3RlICsgc2ljaHRiYXIgKyB0aGlzLnB1ZmZlcik7XHJcblxyXG4gICAgaWYgKCFlcnp3aW5nZW4gJiYgc3RhcnQgPT09IHRoaXMuYmVyZWljaC5zdGFydCAmJiBlbmRlID09PSB0aGlzLmJlcmVpY2guZW5kZSkge1xyXG4gICAgICByZXR1cm47XHJcbiAgICB9XHJcbiAgICB0aGlzLmJlcmVpY2ggPSB7IHN0YXJ0LCBlbmRlOiBNYXRoLm1heChzdGFydCwgZW5kZSkgfTtcclxuICAgIHRoaXMucGxhdHpoYWx0ZXJTZXR6ZW4oc3RhcnQgKiBob2VoZSwgKHRoaXMuYWxsZS5sZW5ndGggLSB0aGlzLmJlcmVpY2guZW5kZSkgKiBob2VoZSk7XHJcbiAgICAvLyBOdXIgYmVpIGdlYWVuZGVydGVtIEF1c3NjaG5pdHQgenVydWVjayBpbiBkaWUgWm9uZSwgZGFtaXQgU2Nyb2xsZW4gYWxsZWluIGtlaW5lIENoYW5nZSBEZXRlY3Rpb24gYXVzbG9lc3RcclxuICAgIHRoaXMubmdab25lLnJ1bigoKSA9PiB7XHJcbiAgICAgIHRoaXMucXVlbGxlLnplaWxlbi5uZXh0KHRoaXMuYWxsZS5zbGljZSh0aGlzLmJlcmVpY2guc3RhcnQsIHRoaXMuYmVyZWljaC5lbmRlKSk7XHJcbiAgICAgIHRoaXMuYmVyZWljaEdlYWVuZGVydC5lbWl0KHRoaXMuYmVyZWljaCk7XHJcbiAgICB9KTtcclxuICB9XHJcblxyXG4gIC8qKlxyXG4gICAqIEFic3RhbmQgdm9tIEFuZmFuZyBkZXMgU2Nyb2xsaW5oYWx0cyBiaXMgenVyIGVyc3RlbiBEYXRlbnplaWxlIChJbmhhbHQgdWViZXIgZGVyIFRhYmVsbGUgdW5kIEtvcGZ6ZWlsZW4pLFxyXG4gICAqIGdlbWVzc2VuIGFtIG9iZXJlbiBQbGF0emhhbHRlcjsgYW5nZWhlZnRldGUgS29wZnplaWxlbiB2ZXJzY2hpZWJlbiBpaG4gbmljaHRcclxuICAgKi9cclxuICBwcml2YXRlIGRhdGVuQmVnaW5uKCk6IG51bWJlciB7XHJcbiAgICBjb25zdCBjb250YWluZXI6IERPTVJlY3QgPSB0aGlzLnNjcm9sbENvbnRhaW5lci5nZXRCb3VuZGluZ0NsaWVudFJlY3QoKTtcclxuICAgIHJldHVybiB0aGlzLnBsYXR6aGFsdGVyT2Jlbi5nZXRCb3VuZGluZ0NsaWVudFJlY3QoKS50b3AgLSBjb250YWluZXIudG9wIC0gdGhpcy5zY3JvbGxDb250YWluZXIuY2xpZW50VG9wICsgdGhpcy5zY3JvbGxDb250YWluZXIuc2Nyb2xsVG9wO1xyXG4gIH1cclxuXHJcbiAgcHJpdmF0ZSBzY3JvbGxDb250YWluZXJTdWNoZW4oKTogSFRNTEVsZW1lbnQge1xyXG4gICAgbGV0IGVsZW1lbnQ6IEhUTUxFbGVtZW50IHwgbnVsbCA9IHRoaXMuZWxlbWVudFJlZi5uYXRpdmVFbGVtZW50LnBhcmVudEVsZW1lbnQ7XHJcbiAgICB3aGlsZSAoZWxlbWVudCkge1xyXG4gICAgICBjb25zdCBvdmVyZmxvdzogc3RyaW5nID0gZ2V0Q29tcHV0ZWRTdHlsZShlbGVtZW50KS5vdmVyZmxvd1k7XHJcbiAgICAgIGlmIChvdmVyZmxvdyA9PT0gJ2F1dG8nIHx8IG92ZXJmbG93ID09PSAnc2Nyb2xsJykge1xyXG4gICAgICAgIHJldHVybiBlbGVtZW50O1xyXG4gICAgICB9XHJcbiAgICAgIGVsZW1lbnQgPSBlbGVtZW50LnBhcmVudEVsZW1lbnQ7XHJcbiAgICB9XHJcbiAgICByZXR1cm4gZG9jdW1lbnQuc2Nyb2xsaW5nRWxlbWVudCBhcyBIVE1MRWxlbWVudCA/PyBkb2N1bWVudC5kb2N1bWVudEVsZW1lbnQ7XHJcbiAgfVxyXG5cclxuICAvKipcclxuICAgKiBQbGF0emhhbHRlciBkaXJla3Qgdm9yIGRlciBlcnN0ZW4gdW5kIGhpbnRlciBkZXIgbGV0enRlbiBEYXRlbnplaWxlLiBBbmd1bGFyIGZ1ZWd0IFplaWxlbiB2b3IgZGVtIEFua2VyIGRlc1xyXG4gICAqIFplaWxlbi1PdXRsZXRzIGVpbiwgZGllIFBsYXR6aGFsdGVyIGJsZWliZW4gZGFoZXIgYW4gaWhyZW0gUGxhdHouXHJcbiAgICovXHJcbiAgcHJpdmF0ZSBwbGF0emhhbHRlckVpbmZ1ZWdlbigpOiB2b2lkIHtcclxuICAgIGNvbnN0IGFua2VyOiBOb2RlID0gdGhpcy50YWJlbGxlLl9yb3dPdXRsZXQuZWxlbWVudFJlZi5uYXRpdmVFbGVtZW50O1xyXG4gICAgY29uc3Qga29wZkFua2VyOiBOb2RlID0gdGhpcy50YWJlbGxlLl9oZWFkZXJSb3dPdXRsZXQuZWxlbWVudFJlZi5uYXRpdmVFbGVtZW50O1xyXG4gICAgY29uc3QgZWx0ZXJuOiBOb2RlID0gYW5rZXIucGFyZW50Tm9kZTtcclxuICAgIGNvbnN0IG5hdGl2OiBib29sZWFuID0gdGhpcy5lbGVtZW50UmVmLm5hdGl2ZUVsZW1lbnQudGFnTmFtZSA9PT0gJ1RBQkxFJztcclxuICAgIHRoaXMucGxhdHpoYWx0ZXJPYmVuID0gdGhpcy5wbGF0emhhbHRlckVyemV1Z2VuKG5hdGl2KTtcclxuICAgIHRoaXMucGxhdHpoYWx0ZXJVbnRlbiA9IHRoaXMucGxhdHpoYWx0ZXJFcnpldWdlbihuYXRpdik7XHJcbiAgICAvLyBOYXRpdmUgVGFiZWxsZTogZWlnZW5lciB0Ym9keTsgRWxlbWVudC1WYXJpYW50ZTogRGF0ZW56ZWlsZW4gZm9sZ2VuIGF1ZiBkZW4gQW5rZXIgZGVyIEtvcGZ6ZWlsZW5cclxuICAgIGNvbnN0IHZvckVyc3RlclplaWxlOiBOb2RlIHwgbnVsbCA9IGVsdGVybiA9PT0ga29wZkFua2VyLnBhcmVudE5vZGUgPyBrb3BmQW5rZXIubmV4dFNpYmxpbmcgOiBlbHRlcm4uZmlyc3RDaGlsZDtcclxuICAgIGVsdGVybi5pbnNlcnRCZWZvcmUodGhpcy5wbGF0emhhbHRlck9iZW4sIHZvckVyc3RlclplaWxlKTtcclxuICAgIGVsdGVybi5pbnNlcnRCZWZvcmUodGhpcy5wbGF0emhhbHRlclVudGVuLCBhbmtlci5uZXh0U2libGluZyk7XHJcbiAgfVxyXG5cclxuICBwcml2YXRlIHBsYXR6aGFsdGVyRXJ6ZXVnZW4obmF0aXY6IGJvb2xlYW4pOiBIVE1MRWxlbWVudCB7XHJcbiAgICBjb25zdCBwbGF0emhhbHRlcjogSFRNTEVsZW1lbnQgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KG5hdGl2ID8gJ3RyJyA6ICdkaXYnKTtcclxuICAgIHBsYXR6aGFsdGVyLmNsYXNzTmFtZSA9ICdtcmQtdGFibGUtdmlydHVhbC1wbGF0emhhbHRlcic7XHJcbiAgICBwbGF0emhhbHRlci5zZXRBdHRyaWJ1dGUoJ2FyaWEtaGlkZGVuJywgJ3RydWUnKTtcclxuICAgIGlmIChuYXRpdikge1xyXG4gICAgICBwbGF0emhhbHRlci5hcHBlbmRDaGlsZChkb2N1bWVudC5jcmVhdGVFbGVtZW50KCd0ZCcpKTtcclxuICAgIH1cclxuICAgIHJldHVybiBwbGF0emhhbHRlcjtcclxuICB9XHJcblxyXG4gIHByaXZhdGUgcGxhdHpoYWx0ZXJTZXR6ZW4ob2JlbjogbnVtYmVyLCB1bnRlbjogbnVtYmVyKTogdm9pZCB7XHJcbiAgICBjb25zdCBzcGFsdGVuOiBudW1iZXIgPSB0aGlzLnNwYWx0ZW5BbnphaGwoKTtcclxuICAgIHRoaXMucGxhdHpoYWx0ZXJIb2VoZSh0aGlzLnBsYXR6aGFsdGVyT2Jlbiwgb2Jlbiwgc3BhbHRlbik7XHJcbiAgICB0aGlzLnBsYXR6aGFsdGVySG9laGUodGhpcy5wbGF0emhhbHRlclVudGVuLCB1bnRlbiwgc3BhbHRlbik7XHJcbiAgfVxyXG5cclxuICAvKiogQmxlaWJ0IGF1Y2ggbWl0IEhvZWhlIDAgaW0gTGF5b3V0LCB3ZWlsIGRhdGVuQmVnaW5uKCkgYW0gb2JlcmVuIFBsYXR6aGFsdGVyIG1pc3N0ICovXHJcbiAgcHJpdmF0ZSBwbGF0emhhbHRlckhvZWhlKHBsYXR6aGFsdGVyOiBIVE1MRWxlbWVudCwgaG9laGU6IG51bWJlciwgc3BhbHRlbjogbnVtYmVyKTogdm9pZCB7XHJcbiAgICBjb25zdCB6ZWxsZTogSFRNTFRhYmxlQ2VsbEVsZW1lbnQgfCBudWxsID0gcGxhdHpoYWx0ZXIuZmlyc3RFbGVtZW50Q2hpbGQgYXMgSFRNTFRhYmxlQ2VsbEVsZW1lbnQgfCBudWxsO1xyXG4gICAgKHplbGxlID8/IHBsYXR6aGFsdGVyKS5zdHlsZS5oZWlnaHQgPSBgJHtob2VoZX1weGA7XHJcbiAgICBpZiAoemVsbGUpIHtcclxuICAgICAgemVsbGUuY29sU3BhbiA9IHNwYWx0ZW47XHJcbiAgICB9XHJcbiAgfVxyXG5cclxuICBwcml2YXRlIHNwYWx0ZW5BbnphaGwoKTogbnVtYmVyIHtcclxuICAgIGNvbnN0IHplaWxlOiBFbGVtZW50IHwgbnVsbCA9IHRoaXMuZWxlbWVudFJlZi5uYXRpdmVFbGVtZW50LnF1ZXJ5U2VsZWN0b3IoJy5tcmQtcm93LCAubXJkLWhlYWRlci1yb3cnKTtcclxuICAgIHJldHVybiBNYXRoLm1heCgxLCB6ZWlsZSA/IEFycmF5LmZyb20oemVpbGUuY2hpbGRyZW4pLnJlZHVjZSgoc3VtbWU6IG51bWJlciwgemVsbGU6IEVsZW1lbnQpID0+IHN1bW1lICsgKCh6ZWxsZSBhcyBIVE1MVGFibGVDZWxsRWxlbWVudCkuY29sU3BhbiB8fCAxKSwgMCkgOiAxKTtcclxuICB9XHJcbn1cclxuIl19