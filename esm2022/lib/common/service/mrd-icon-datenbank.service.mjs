import { HttpClient } from '@angular/common/http';
import { Inject, Injectable, InjectionToken, Optional } from '@angular/core';
import * as i0 from "@angular/core";
import * as i1 from "./mrd-icon-symbol-registry.service";
import * as i2 from "@angular/common/http";
export const MRD_ICON_DATENBANK_STANDARD = {
    aktiv: true,
    url: '/api/alg/icons',
    zeitlimitMs: 1500
};
/** Konfiguration für das Laden der Icon-Symbole aus der Datenbank, siehe `provideMrdIconDatenbank` */
export const MRD_ICON_DATENBANK_CONFIG = new InjectionToken('mrd-icon-datenbank-config', {
    providedIn: 'root',
    factory: () => MRD_ICON_DATENBANK_STANDARD
});
/** Schlüssel im localStorage, unter dem die zuletzt geladenen Symbole liegen */
export const MRD_ICON_CACHE_SCHLUESSEL = 'mrd-icon-symbole';
const NAME_MUSTER = /^[A-Za-z0-9_-]{1,64}$/;
const MAX_LAENGE = 50000;
const SVG_NS = 'http://www.w3.org/2000/svg';
const ERLAUBTE_ELEMENTE = new Set(['g', 'path', 'circle', 'ellipse', 'rect', 'line', 'polyline', 'polygon']);
const ERLAUBTE_ATTRIBUTE = new Set([
    'd', 'cx', 'cy', 'r', 'rx', 'ry', 'x', 'y', 'x1', 'y1', 'x2', 'y2', 'width', 'height', 'points', 'pathLength',
    'fill', 'fill-rule', 'fill-opacity', 'clip-rule', 'opacity', 'transform',
    'stroke', 'stroke-width', 'stroke-linecap', 'stroke-linejoin', 'stroke-miterlimit',
    'stroke-dasharray', 'stroke-dashoffset', 'stroke-opacity'
]);
/**
 * Lädt die Icon-Symbole aus der Datenbank und registriert sie in der `MrdIconSymbolRegistryService`.
 * Die mitgelieferten Symbole aus `IconLib` bleiben als Fallback; Symbole aus der Datenbank ersetzen oder ergänzen sie.
 * Die zuletzt geladenen Symbole liegen im localStorage und stehen beim nächsten Start sofort bereit.
 */
export class MrdIconDatenbankService {
    config;
    symbolRegistry;
    errorHandler;
    http;
    ladevorgang = null;
    _laeuft = false;
    _geladeneNamen = new Set();
    constructor(config, symbolRegistry, errorHandler, httpBackend) {
        this.config = config;
        this.symbolRegistry = symbolRegistry;
        this.errorHandler = errorHandler;
        // Eigener HttpClient ohne die Interceptors des Hosts: der Endpunkt braucht keine Anmeldung
        this.http = httpBackend ? new HttpClient(httpBackend) : null;
    }
    /** true, solange die Antwort des Endpunkts noch aussteht */
    get laeuft() {
        return this._laeuft;
    }
    /** Namen der Symbole, die aus der Datenbank (oder deren Cache im localStorage) registriert wurden */
    get geladeneNamen() {
        return this._geladeneNamen;
    }
    /**
     * Registriert die zwischengespeicherten Symbole sofort und lädt danach die aktuellen vom Server.
     * Das Promise wird spätestens nach `zeitlimitMs` erfüllt und nie abgelehnt; mehrere Aufrufe teilen sich einen Ladevorgang.
     * @param fehlendesHttpMelden Meldet über den ErrorHandler, wenn der Host keinen HttpClient bereitstellt
     */
    laden(fehlendesHttpMelden = true) {
        if (!this.config.aktiv) {
            return Promise.resolve();
        }
        if (!this.ladevorgang) {
            this.ladevorgang = this.ladenStarten(fehlendesHttpMelden);
        }
        return this.ladevorgang;
    }
    ladenStarten(fehlendesHttpMelden) {
        this.ausCacheRegistrieren();
        if (!this.http) {
            if (fehlendesHttpMelden) {
                this.errorHandler.handleError(new Error('MrdIconDatenbankService: Kein HttpClient vorhanden (HttpClientModule fehlt), es bleibt bei den mitgelieferten Icons.'));
            }
            return Promise.resolve();
        }
        const http = this.http;
        this._laeuft = true;
        return new Promise((erledigt) => {
            // Nach dem Zeitlimit startet die Anwendung; die Symbole werden dann nachträglich ausgetauscht
            const timer = setTimeout(erledigt, this.config.zeitlimitMs);
            const beenden = () => {
                this._laeuft = false;
                clearTimeout(timer);
                erledigt();
            };
            http.get(this.config.url).subscribe({
                next: (antwort) => {
                    try {
                        this.antwortUebernehmen(antwort);
                    }
                    catch (fehler) {
                        this.errorHandler.handleError(fehler);
                    }
                    finally {
                        beenden();
                    }
                },
                // Server nicht erreichbar: es bleibt bei Cache und mitgelieferten Symbolen
                error: () => beenden()
            });
        });
    }
    antwortUebernehmen(antwort) {
        const symbole = this.gueltigeSymbole(antwort, true);
        // Leer ist der Fehlerfall des Servers: Cache und Registry bleiben unverändert
        if (!Object.keys(symbole).length) {
            return;
        }
        this.registrieren(symbole);
        this.cacheSchreiben(Object.entries(symbole).map(([name, definition]) => ({ name, ...definition })));
    }
    ausCacheRegistrieren() {
        let gespeichert;
        try {
            const text = localStorage.getItem(MRD_ICON_CACHE_SCHLUESSEL);
            gespeichert = text ? JSON.parse(text) : null;
        }
        catch {
            return;
        }
        const symbole = this.gueltigeSymbole(gespeichert, false);
        if (Object.keys(symbole).length) {
            this.registrieren(symbole);
        }
    }
    registrieren(symbole) {
        Object.keys(symbole).forEach((name) => this._geladeneNamen.add(name));
        this.symbolRegistry.addSymbols(symbole);
    }
    cacheSchreiben(symbole) {
        try {
            localStorage.setItem(MRD_ICON_CACHE_SCHLUESSEL, JSON.stringify(symbole));
        }
        catch {
            // localStorage gesperrt oder voll: dann eben ohne Cache
        }
    }
    /** Prüft die Symbole und liefert nur die gültigen; ungültige werden (bei Bedarf) über den ErrorHandler gemeldet */
    gueltigeSymbole(daten, fehlerMelden) {
        // Ohne Prototyp, damit ein Name wie "__proto__" ein normaler Eintrag bleibt
        const ergebnis = Object.create(null);
        if (!Array.isArray(daten)) {
            return ergebnis;
        }
        daten.forEach((dto) => {
            const fehler = MrdIconDatenbankService.symbolPruefen(dto);
            if (fehler) {
                if (fehlerMelden) {
                    this.errorHandler.handleError(new Error(`Icon-Symbol aus der Datenbank verworfen: ${fehler}`));
                }
                return;
            }
            ergebnis[dto.name] = { svg: dto.svg || undefined, pur: dto.pur || undefined };
        });
        return ergebnis;
    }
    /** Liefert eine Fehlerbeschreibung oder null, wenn das Symbol gültig ist */
    static symbolPruefen(dto) {
        if (!dto || typeof dto.name !== 'string' || !NAME_MUSTER.test(dto.name)) {
            return `ungültiger Name ${JSON.stringify(dto?.name)}`;
        }
        if (!dto.svg && !dto.pur) {
            return `"${dto.name}" hat weder svg noch pur`;
        }
        for (const markup of [dto.svg, dto.pur]) {
            if (markup) {
                const fehler = MrdIconDatenbankService.markupPruefen(markup);
                if (fehler) {
                    return `"${dto.name}": ${fehler}`;
                }
            }
        }
        return null;
    }
    /**
     * Lässt nur einfache Zeichenelemente mit Geometrie- und Darstellungsattributen zu,
     * da Symbole ohne Sanitizing ins DOM übernommen werden (siehe `MrdIconSymbolRegistryService.addSymbol`).
     */
    static markupPruefen(markup) {
        if (typeof markup !== 'string' || markup.length > MAX_LAENGE) {
            return 'Markup fehlt oder ist zu lang';
        }
        // Eine umschließende <svg>-Hülle entfernt auch die Registry beim Normalisieren
        const inhalt = markup.replace(/<svg[^>]*>/, '').replace(/<\/svg>/, '');
        const dokument = new DOMParser().parseFromString(`<svg xmlns="${SVG_NS}">${inhalt}</svg>`, 'image/svg+xml');
        const wurzel = dokument.documentElement;
        if (wurzel.localName !== 'svg' || dokument.getElementsByTagName('parsererror').length) {
            return 'Markup ist kein gültiges SVG';
        }
        const elemente = Array.from(wurzel.getElementsByTagName('*'));
        for (const element of elemente) {
            if (element.namespaceURI !== SVG_NS || !ERLAUBTE_ELEMENTE.has(element.localName)) {
                return `Element <${element.localName}> ist nicht erlaubt`;
            }
            for (const attribut of Array.from(element.attributes)) {
                // Aus Grafikprogrammen kopierte Pfade tragen oft den (überflüssigen) SVG-Namensraum
                if (attribut.name === 'xmlns' && attribut.value === SVG_NS) {
                    continue;
                }
                if (!ERLAUBTE_ATTRIBUTE.has(attribut.name) || /url\s*\(|javascript:/i.test(attribut.value)) {
                    return `Attribut ${attribut.name} an <${element.localName}> ist nicht erlaubt`;
                }
            }
        }
        return null;
    }
    /** @nocollapse */ static ɵfac = function MrdIconDatenbankService_Factory(t) { return new (t || MrdIconDatenbankService)(i0.ɵɵinject(MRD_ICON_DATENBANK_CONFIG), i0.ɵɵinject(i1.MrdIconSymbolRegistryService), i0.ɵɵinject(i0.ErrorHandler), i0.ɵɵinject(i2.HttpBackend, 8)); };
    /** @nocollapse */ static ɵprov = /** @pureOrBreakMyCode */ i0.ɵɵdefineInjectable({ token: MrdIconDatenbankService, factory: MrdIconDatenbankService.ɵfac, providedIn: 'root' });
}
(function () { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(MrdIconDatenbankService, [{
        type: Injectable,
        args: [{
                providedIn: 'root'
            }]
    }], function () { return [{ type: undefined, decorators: [{
                type: Inject,
                args: [MRD_ICON_DATENBANK_CONFIG]
            }] }, { type: i1.MrdIconSymbolRegistryService }, { type: i0.ErrorHandler }, { type: i2.HttpBackend, decorators: [{
                type: Optional
            }] }]; }, null); })();
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibXJkLWljb24tZGF0ZW5iYW5rLnNlcnZpY2UuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi8uLi8uLi9wcm9qZWN0cy9tcmQtY29yZS11aS9zcmMvbGliL2NvbW1vbi9zZXJ2aWNlL21yZC1pY29uLWRhdGVuYmFuay5zZXJ2aWNlLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBLE9BQU8sRUFBZSxVQUFVLEVBQUUsTUFBTSxzQkFBc0IsQ0FBQztBQUMvRCxPQUFPLEVBQWdCLE1BQU0sRUFBRSxVQUFVLEVBQUUsY0FBYyxFQUFFLFFBQVEsRUFBRSxNQUFNLGVBQWUsQ0FBQzs7OztBQXFCM0YsTUFBTSxDQUFDLE1BQU0sMkJBQTJCLEdBQTJCO0lBQ2pFLEtBQUssRUFBRSxJQUFJO0lBQ1gsR0FBRyxFQUFFLGdCQUFnQjtJQUNyQixXQUFXLEVBQUUsSUFBSTtDQUNsQixDQUFDO0FBRUYsc0dBQXNHO0FBQ3RHLE1BQU0sQ0FBQyxNQUFNLHlCQUF5QixHQUFHLElBQUksY0FBYyxDQUF5QiwyQkFBMkIsRUFBRTtJQUMvRyxVQUFVLEVBQUUsTUFBTTtJQUNsQixPQUFPLEVBQUUsR0FBRyxFQUFFLENBQUMsMkJBQTJCO0NBQzNDLENBQUMsQ0FBQztBQUVILGdGQUFnRjtBQUNoRixNQUFNLENBQUMsTUFBTSx5QkFBeUIsR0FBRyxrQkFBa0IsQ0FBQztBQUU1RCxNQUFNLFdBQVcsR0FBRyx1QkFBdUIsQ0FBQztBQUM1QyxNQUFNLFVBQVUsR0FBRyxLQUFLLENBQUM7QUFDekIsTUFBTSxNQUFNLEdBQUcsNEJBQTRCLENBQUM7QUFDNUMsTUFBTSxpQkFBaUIsR0FBRyxJQUFJLEdBQUcsQ0FBUyxDQUFDLEdBQUcsRUFBRSxNQUFNLEVBQUUsUUFBUSxFQUFFLFNBQVMsRUFBRSxNQUFNLEVBQUUsTUFBTSxFQUFFLFVBQVUsRUFBRSxTQUFTLENBQUMsQ0FBQyxDQUFDO0FBQ3JILE1BQU0sa0JBQWtCLEdBQUcsSUFBSSxHQUFHLENBQVM7SUFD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QVEsQ0FBQyxJQUFJLEtBQUssT0FBTyxJQUFJLFFBQVEsQ0FBQyxLQUFLLEtBQUssTUFBTSxFQUFFO29CQUMxRCxTQUFTO2lCQUNWO2dCQUNELElBQUksQ0FBQyxrQkFBa0IsQ0FBQyxHQUFHLENBQUMsUUFBUSxDQUFDLElBQUksQ0FBQyxJQUFJLHVCQUF1QixDQUFDLElBQUksQ0FBQyxRQUFRLENBQUMsS0FBSyxDQUFDLEVBQUU7b0JBQzFGLE9BQU8sWUFBWSxRQUFRLENBQUMsSUFBSSxRQUFRLE9BQU8sQ0FBQyxTQUFTLHFCQUFxQixDQUFDO2lCQUNoRjthQUNGO1NBQ0Y7UUFDRCxPQUFPLElBQUksQ0FBQztJQUNkLENBQUM7b0dBMUxVLHVCQUF1QixjQVF4Qix5QkFBeUI7K0ZBUnhCLHVCQUF1QixXQUF2Qix1QkFBdUIsbUJBRnRCLE1BQU07O3VGQUVQLHVCQUF1QjtjQUhuQyxVQUFVO2VBQUM7Z0JBQ1YsVUFBVSxFQUFFLE1BQU07YUFDbkI7O3NCQVNJLE1BQU07dUJBQUMseUJBQXlCOztzQkFHaEMsUUFBUSIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7IEh0dHBCYWNrZW5kLCBIdHRwQ2xpZW50IH0gZnJvbSAnQGFuZ3VsYXIvY29tbW9uL2h0dHAnO1xyXG5pbXBvcnQgeyBFcnJvckhhbmRsZXIsIEluamVjdCwgSW5qZWN0YWJsZSwgSW5qZWN0aW9uVG9rZW4sIE9wdGlvbmFsIH0gZnJvbSAnQGFuZ3VsYXIvY29yZSc7XHJcbmltcG9ydCB7IE1yZEljb25TeW1ib2xEZWZpbml0aW9uLCBNcmRJY29uU3ltYm9sUmVnaXN0cnlTZXJ2aWNlIH0gZnJvbSAnLi9tcmQtaWNvbi1zeW1ib2wtcmVnaXN0cnkuc2VydmljZSc7XHJcblxyXG4vKiogRWluIEljb24tU3ltYm9sLCB3aWUgZXMgZGVyIEVuZHB1bmt0IGBhbGcvaWNvbnNgIGxpZWZlcnQgKDY0eDY0LVJhc3RlciB3aWUgYEljb25MaWJgKSAqL1xyXG5leHBvcnQgaW50ZXJmYWNlIE1yZEljb25TeW1ib2xEdG8ge1xyXG4gIG5hbWU6IHN0cmluZztcclxuICAvKiogU3ltYm9sIGbDvHIgZGllIERhcnN0ZWxsdW5nIGltIFJhaG1lbiAqL1xyXG4gIHN2Zz86IHN0cmluZyB8IG51bGw7XHJcbiAgLyoqIEdyw7bDn2VyZSBWYXJpYW50ZSBmw7xyIGRpZSBEYXJzdGVsbHVuZyBvaG5lIFJhaG1lbiAqL1xyXG4gIHB1cj86IHN0cmluZyB8IG51bGw7XHJcbn1cclxuXHJcbmV4cG9ydCBpbnRlcmZhY2UgTXJkSWNvbkRhdGVuYmFua0NvbmZpZyB7XHJcbiAgLyoqIGZhbHNlIHNjaGFsdGV0IGRhcyBMYWRlbiBhdXMgZGVyIERhdGVuYmFuayBrb21wbGV0dCBhYiAqL1xyXG4gIGFrdGl2OiBib29sZWFuO1xyXG4gIC8qKiBFbmRwdW5rdCwgZGVyIGRpZSBTeW1ib2xlIGFscyBgTXJkSWNvblN5bWJvbER0b1tdYCBsaWVmZXJ0ICovXHJcbiAgdXJsOiBzdHJpbmc7XHJcbiAgLyoqIFNvIGxhbmdlIHdhcnRldCBkZXIgU3RhcnQgZGVyIEFud2VuZHVuZyBow7ZjaHN0ZW5zIGF1ZiBkaWUgU3ltYm9sZTsgZGFuYWNoIHdlcmRlbiBzaWUgbmFjaHRyw6RnbGljaCBhdXNnZXRhdXNjaHQgKi9cclxuICB6ZWl0bGltaXRNczogbnVtYmVyO1xyXG59XHJcblxyXG5leHBvcnQgY29uc3QgTVJEX0lDT05fREFURU5CQU5LX1NUQU5EQVJEOiBNcmRJY29uRGF0ZW5iYW5rQ29uZmlnID0ge1xyXG4gIGFrdGl2OiB0cnVlLFxyXG4gIHVybDogJy9hcGkvYWxnL2ljb25zJyxcclxuICB6ZWl0bGltaXRNczogMTUwMFxyXG59O1xyXG5cclxuLyoqIEtvbmZpZ3VyYXRpb24gZsO8ciBkYXMgTGFkZW4gZGVyIEljb24tU3ltYm9sZSBhdXMgZGVyIERhdGVuYmFuaywgc2llaGUgYHByb3ZpZGVNcmRJY29uRGF0ZW5iYW5rYCAqL1xyXG5leHBvcnQgY29uc3QgTVJEX0lDT05fREFURU5CQU5LX0NPTkZJRyA9IG5ldyBJbmplY3Rpb25Ub2tlbjxNcmRJY29uRGF0ZW5iYW5rQ29uZmlnPignbXJkLWljb24tZGF0ZW5iYW5rLWNvbmZpZycsIHtcclxuICBwcm92aWRlZEluOiAncm9vdCcsXHJcbiAgZmFjdG9yeTogKCkgPT4gTVJEX0lDT05fREFURU5CQU5LX1NUQU5EQVJEXHJcbn0pO1xyXG5cclxuLyoqIFNjaGzDvHNzZWwgaW0gbG9jYWxTdG9yYWdlLCB1bnRlciBkZW0gZGllIHp1bGV0enQgZ2VsYWRlbmVuIFN5bWJvbGUgbGllZ2VuICovXHJcbmV4cG9ydCBjb25zdCBNUkRfSUNPTl9DQUNIRV9TQ0hMVUVTU0VMID0gJ21yZC1pY29uLXN5bWJvbGUnO1xyXG5cclxuY29uc3QgTkFNRV9NVVNURVIgPSAvXltBLVphLXowLTlfLV17MSw2NH0kLztcclxuY29uc3QgTUFYX0xBRU5HRSA9IDUwMDAwO1xyXG5jb25zdCBTVkdfTlMgPSAnaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmcnO1xyXG5jb25zdCBFUkxBVUJURV9FTEVNRU5URSA9IG5ldyBTZXQ8c3RyaW5nPihbJ2cnLCAncGF0aCcsICdjaXJjbGUnLCAnZWxsaXBzZScsICdyZWN0JywgJ2xpbmUnLCAncG9seWxpbmUnLCAncG9seWdvbiddKTtcclxuY29uc3QgRVJMQVVCVEVfQVRUUklCVVRFID0gbmV3IFNldDxzdHJpbmc+KFtcclxuICAnZCcsICdjeCcsICdjeScsICdyJywgJ3J4JywgJ3J5JywgJ3gnLCAneScsICd4MScsICd5MScsICd4MicsICd5MicsICd3aWR0aCcsICdoZWlnaHQnLCAncG9pbnRzJywgJ3BhdGhMZW5ndGgnLFxyXG4gICdmaWxsJywgJ2ZpbGwtcnVsZScsICdmaWxsLW9wYWNpdHknLCAnY2xpcC1ydWxlJywgJ29wYWNpdHknLCAndHJhbnNmb3JtJyxcclxuICAnc3Ryb2tlJywgJ3N0cm9rZS13aWR0aCcsICdzdHJva2UtbGluZWNhcCcsICdzdHJva2UtbGluZWpvaW4nLCAnc3Ryb2tlLW1pdGVybGltaXQnLFxyXG4gICdzdHJva2UtZGFzaGFycmF5JywgJ3N0cm9rZS1kYXNob2Zmc2V0JywgJ3N0cm9rZS1vcGFjaXR5J1xyXG5dKTtcclxuXHJcbi8qKlxyXG4gKiBMw6RkdCBkaWUgSWNvbi1TeW1ib2xlIGF1cyBkZXIgRGF0ZW5iYW5rIHVuZCByZWdpc3RyaWVydCBzaWUgaW4gZGVyIGBNcmRJY29uU3ltYm9sUmVnaXN0cnlTZXJ2aWNlYC5cclxuICogRGllIG1pdGdlbGllZmVydGVuIFN5bWJvbGUgYXVzIGBJY29uTGliYCBibGVpYmVuIGFscyBGYWxsYmFjazsgU3ltYm9sZSBhdXMgZGVyIERhdGVuYmFuayBlcnNldHplbiBvZGVyIGVyZ8OkbnplbiBzaWUuXHJcbiAqIERpZSB6dWxldHp0IGdlbGFkZW5lbiBTeW1ib2xlIGxpZWdlbiBpbSBsb2NhbFN0b3JhZ2UgdW5kIHN0ZWhlbiBiZWltIG7DpGNoc3RlbiBTdGFydCBzb2ZvcnQgYmVyZWl0LlxyXG4gKi9cclxuQEluamVjdGFibGUoe1xyXG4gIHByb3ZpZGVkSW46ICdyb290J1xyXG59KVxyXG5leHBvcnQgY2xhc3MgTXJkSWNvbkRhdGVuYmFua1NlcnZpY2Uge1xyXG5cclxuICBwcml2YXRlIHJlYWRvbmx5IGh0dHA6IEh0dHBDbGllbnQgfCBudWxsO1xyXG4gIHByaXZhdGUgbGFkZXZvcmdhbmc6IFByb21pc2U8dm9pZD4gfCBudWxsID0gbnVsbDtcclxuICBwcml2YXRlIF9sYWV1ZnQ6IGJvb2xlYW4gPSBmYWxzZTtcclxuICBwcml2YXRlIHJlYWRvbmx5IF9nZWxhZGVuZU5hbWVuOiBTZXQ8c3RyaW5nPiA9IG5ldyBTZXQ8c3RyaW5nPigpO1xyXG5cclxuICBjb25zdHJ1Y3RvcihcclxuICAgIEBJbmplY3QoTVJEX0lDT05fREFURU5CQU5LX0NPTkZJRykgcHJpdmF0ZSByZWFkb25seSBjb25maWc6IE1yZEljb25EYXRlbmJhbmtDb25maWcsXHJcbiAgICBwcml2YXRlIHJlYWRvbmx5IHN5bWJvbFJlZ2lzdHJ5OiBNcmRJY29uU3ltYm9sUmVnaXN0cnlTZXJ2aWNlLFxyXG4gICAgcHJpdmF0ZSByZWFkb25seSBlcnJvckhhbmRsZXI6IEVycm9ySGFuZGxlcixcclxuICAgIEBPcHRpb25hbCgpIGh0dHBCYWNrZW5kOiBIdHRwQmFja2VuZCB8IG51bGxcclxuICApIHtcclxuICAgIC8vIEVpZ2VuZXIgSHR0cENsaWVudCBvaG5lIGRpZSBJbnRlcmNlcHRvcnMgZGVzIEhvc3RzOiBkZXIgRW5kcHVua3QgYnJhdWNodCBrZWluZSBBbm1lbGR1bmdcclxuICAgIHRoaXMuaHR0cCA9IGh0dHBCYWNrZW5kID8gbmV3IEh0dHBDbGllbnQoaHR0cEJhY2tlbmQpIDogbnVsbDtcclxuICB9XHJcblxyXG4gIC8qKiB0cnVlLCBzb2xhbmdlIGRpZSBBbnR3b3J0IGRlcyBFbmRwdW5rdHMgbm9jaCBhdXNzdGVodCAqL1xyXG4gIHB1YmxpYyBnZXQgbGFldWZ0KCk6IGJvb2xlYW4ge1xyXG4gICAgcmV0dXJuIHRoaXMuX2xhZXVmdDtcclxuICB9XHJcblxyXG4gIC8qKiBOYW1lbiBkZXIgU3ltYm9sZSwgZGllIGF1cyBkZXIgRGF0ZW5iYW5rIChvZGVyIGRlcmVuIENhY2hlIGltIGxvY2FsU3RvcmFnZSkgcmVnaXN0cmllcnQgd3VyZGVuICovXHJcbiAgcHVibGljIGdldCBnZWxhZGVuZU5hbWVuKCk6IFJlYWRvbmx5U2V0PHN0cmluZz4ge1xyXG4gICAgcmV0dXJuIHRoaXMuX2dlbGFkZW5lTmFtZW47XHJcbiAgfVxyXG5cclxuICAvKipcclxuICAgKiBSZWdpc3RyaWVydCBkaWUgendpc2NoZW5nZXNwZWljaGVydGVuIFN5bWJvbGUgc29mb3J0IHVuZCBsw6RkdCBkYW5hY2ggZGllIGFrdHVlbGxlbiB2b20gU2VydmVyLlxyXG4gICAqIERhcyBQcm9taXNlIHdpcmQgc3DDpHRlc3RlbnMgbmFjaCBgemVpdGxpbWl0TXNgIGVyZsO8bGx0IHVuZCBuaWUgYWJnZWxlaG50OyBtZWhyZXJlIEF1ZnJ1ZmUgdGVpbGVuIHNpY2ggZWluZW4gTGFkZXZvcmdhbmcuXHJcbiAgICogQHBhcmFtIGZlaGxlbmRlc0h0dHBNZWxkZW4gTWVsZGV0IMO8YmVyIGRlbiBFcnJvckhhbmRsZXIsIHdlbm4gZGVyIEhvc3Qga2VpbmVuIEh0dHBDbGllbnQgYmVyZWl0c3RlbGx0XHJcbiAgICovXHJcbiAgcHVibGljIGxhZGVuKGZlaGxlbmRlc0h0dHBNZWxkZW46IGJvb2xlYW4gPSB0cnVlKTogUHJvbWlzZTx2b2lkPiB7XHJcbiAgICBpZiAoIXRoaXMuY29uZmlnLmFrdGl2KSB7XHJcbiAgICAgIHJldHVybiBQcm9taXNlLnJlc29sdmUoKTtcclxuICAgIH1cclxuICAgIGlmICghdGhpcy5sYWRldm9yZ2FuZykge1xyXG4gICAgICB0aGlzLmxhZGV2b3JnYW5nID0gdGhpcy5sYWRlblN0YXJ0ZW4oZmVobGVuZGVzSHR0cE1lbGRlbik7XHJcbiAgICB9XHJcbiAgICByZXR1cm4gdGhpcy5sYWRldm9yZ2FuZztcclxuICB9XHJcblxyXG4gIHByaXZhdGUgbGFkZW5TdGFydGVuKGZlaGxlbmRlc0h0dHBNZWxkZW46IGJvb2xlYW4pOiBQcm9taXNlPHZvaWQ+IHtcclxuICAgIHRoaXMuYXVzQ2FjaGVSZWdpc3RyaWVyZW4oKTtcclxuXHJcbiAgICBpZiAoIXRoaXMuaHR0cCkge1xyXG4gICAgICBpZiAoZmVobGVuZGVzSHR0cE1lbGRlbikge1xyXG4gICAgICAgIHRoaXMuZXJyb3JIYW5kbGVyLmhhbmRsZUVycm9yKG5ldyBFcnJvcihcclxuICAgICAgICAgICdNcmRJY29uRGF0ZW5iYW5rU2VydmljZTogS2VpbiBIdHRwQ2xpZW50IHZvcmhhbmRlbiAoSHR0cENsaWVudE1vZHVsZSBmZWhsdCksIGVzIGJsZWlidCBiZWkgZGVuIG1pdGdlbGllZmVydGVuIEljb25zLicpKTtcclxuICAgICAgfVxyXG4gICAgICByZXR1cm4gUHJvbWlzZS5yZXNvbHZlKCk7XHJcbiAgICB9XHJcblxyXG4gICAgY29uc3QgaHR0cCA9IHRoaXMuaHR0cDtcclxuICAgIHRoaXMuX2xhZXVmdCA9IHRydWU7XHJcbiAgICByZXR1cm4gbmV3IFByb21pc2U8dm9pZD4oKGVybGVkaWd0OiAoKSA9PiB2b2lkKSA9PiB7XHJcbiAgICAgIC8vIE5hY2ggZGVtIFplaXRsaW1pdCBzdGFydGV0IGRpZSBBbndlbmR1bmc7IGRpZSBTeW1ib2xlIHdlcmRlbiBkYW5uIG5hY2h0csOkZ2xpY2ggYXVzZ2V0YXVzY2h0XHJcbiAgICAgIGNvbnN0IHRpbWVyID0gc2V0VGltZW91dChlcmxlZGlndCwgdGhpcy5jb25maWcuemVpdGxpbWl0TXMpO1xyXG4gICAgICBjb25zdCBiZWVuZGVuID0gKCk6IHZvaWQgPT4ge1xyXG4gICAgICAgIHRoaXMuX2xhZXVmdCA9IGZhbHNlO1xyXG4gICAgICAgIGNsZWFyVGltZW91dCh0aW1lcik7XHJcbiAgICAgICAgZXJsZWRpZ3QoKTtcclxuICAgICAgfTtcclxuICAgICAgaHR0cC5nZXQ8TXJkSWNvblN5bWJvbER0b1tdPih0aGlzLmNvbmZpZy51cmwpLnN1YnNjcmliZSh7XHJcbiAgICAgICAgbmV4dDogKGFudHdvcnQ6IE1yZEljb25TeW1ib2xEdG9bXSkgPT4ge1xyXG4gICAgICAgICAgdHJ5IHtcclxuICAgICAgICAgICAgdGhpcy5hbnR3b3J0VWViZXJuZWhtZW4oYW50d29ydCk7XHJcbiAgICAgICAgICB9IGNhdGNoIChmZWhsZXIpIHtcclxuICAgICAgICAgICAgdGhpcy5lcnJvckhhbmRsZXIuaGFuZGxlRXJyb3IoZmVobGVyKTtcclxuICAgICAgICAgIH0gZmluYWxseSB7XHJcbiAgICAgICAgICAgIGJlZW5kZW4oKTtcclxuICAgICAgICAgIH1cclxuICAgICAgICB9LFxyXG4gICAgICAgIC8vIFNlcnZlciBuaWNodCBlcnJlaWNoYmFyOiBlcyBibGVpYnQgYmVpIENhY2hlIHVuZCBtaXRnZWxpZWZlcnRlbiBTeW1ib2xlblxyXG4gICAgICAgIGVycm9yOiAoKSA9PiBiZWVuZGVuKClcclxuICAgICAgfSk7XHJcbiAgICB9KTtcclxuICB9XHJcblxyXG4gIHByaXZhdGUgYW50d29ydFVlYmVybmVobWVuKGFudHdvcnQ6IE1yZEljb25TeW1ib2xEdG9bXSk6IHZvaWQge1xyXG4gICAgY29uc3Qgc3ltYm9sZSA9IHRoaXMuZ3VlbHRpZ2VTeW1ib2xlKGFudHdvcnQsIHRydWUpO1xyXG4gICAgLy8gTGVlciBpc3QgZGVyIEZlaGxlcmZhbGwgZGVzIFNlcnZlcnM6IENhY2hlIHVuZCBSZWdpc3RyeSBibGVpYmVuIHVudmVyw6RuZGVydFxyXG4gICAgaWYgKCFPYmplY3Qua2V5cyhzeW1ib2xlKS5sZW5ndGgpIHtcclxuICAgICAgcmV0dXJuO1xyXG4gICAgfVxyXG4gICAgdGhpcy5yZWdpc3RyaWVyZW4oc3ltYm9sZSk7XHJcbiAgICB0aGlzLmNhY2hlU2NocmVpYmVuKE9iamVjdC5lbnRyaWVzKHN5bWJvbGUpLm1hcCgoW25hbWUsIGRlZmluaXRpb25dKSA9PiAoe25hbWUsIC4uLmRlZmluaXRpb259KSkpO1xyXG4gIH1cclxuXHJcbiAgcHJpdmF0ZSBhdXNDYWNoZVJlZ2lzdHJpZXJlbigpOiB2b2lkIHtcclxuICAgIGxldCBnZXNwZWljaGVydDogdW5rbm93bjtcclxuICAgIHRyeSB7XHJcbiAgICAgIGNvbnN0IHRleHQgPSBsb2NhbFN0b3JhZ2UuZ2V0SXRlbShNUkRfSUNPTl9DQUNIRV9TQ0hMVUVTU0VMKTtcclxuICAgICAgZ2VzcGVpY2hlcnQgPSB0ZXh0ID8gSlNPTi5wYXJzZSh0ZXh0KSA6IG51bGw7XHJcbiAgICB9IGNhdGNoIHtcclxuICAgICAgcmV0dXJuO1xyXG4gICAgfVxyXG4gICAgY29uc3Qgc3ltYm9sZSA9IHRoaXMuZ3VlbHRpZ2VTeW1ib2xlKGdlc3BlaWNoZXJ0LCBmYWxzZSk7XHJcbiAgICBpZiAoT2JqZWN0LmtleXMoc3ltYm9sZSkubGVuZ3RoKSB7XHJcbiAgICAgIHRoaXMucmVnaXN0cmllcmVuKHN5bWJvbGUpO1xyXG4gICAgfVxyXG4gIH1cclxuXHJcbiAgcHJpdmF0ZSByZWdpc3RyaWVyZW4oc3ltYm9sZTogUmVjb3JkPHN0cmluZywgTXJkSWNvblN5bWJvbERlZmluaXRpb24+KTogdm9pZCB7XHJcbiAgICBPYmplY3Qua2V5cyhzeW1ib2xlKS5mb3JFYWNoKChuYW1lOiBzdHJpbmcpID0+IHRoaXMuX2dlbGFkZW5lTmFtZW4uYWRkKG5hbWUpKTtcclxuICAgIHRoaXMuc3ltYm9sUmVnaXN0cnkuYWRkU3ltYm9scyhzeW1ib2xlKTtcclxuICB9XHJcblxyXG4gIHByaXZhdGUgY2FjaGVTY2hyZWliZW4oc3ltYm9sZTogTXJkSWNvblN5bWJvbER0b1tdKTogdm9pZCB7XHJcbiAgICB0cnkge1xyXG4gICAgICBsb2NhbFN0b3JhZ2Uuc2V0SXRlbShNUkRfSUNPTl9DQUNIRV9TQ0hMVUVTU0VMLCBKU09OLnN0cmluZ2lmeShzeW1ib2xlKSk7XHJcbiAgICB9IGNhdGNoIHtcclxuICAgICAgLy8gbG9jYWxTdG9yYWdlIGdlc3BlcnJ0IG9kZXIgdm9sbDogZGFubiBlYmVuIG9obmUgQ2FjaGVcclxuICAgIH1cclxuICB9XHJcblxyXG4gIC8qKiBQcsO8ZnQgZGllIFN5bWJvbGUgdW5kIGxpZWZlcnQgbnVyIGRpZSBnw7xsdGlnZW47IHVuZ8O8bHRpZ2Ugd2VyZGVuIChiZWkgQmVkYXJmKSDDvGJlciBkZW4gRXJyb3JIYW5kbGVyIGdlbWVsZGV0ICovXHJcbiAgcHJpdmF0ZSBndWVsdGlnZVN5bWJvbGUoZGF0ZW46IHVua25vd24sIGZlaGxlck1lbGRlbjogYm9vbGVhbik6IFJlY29yZDxzdHJpbmcsIE1yZEljb25TeW1ib2xEZWZpbml0aW9uPiB7XHJcbiAgICAvLyBPaG5lIFByb3RvdHlwLCBkYW1pdCBlaW4gTmFtZSB3aWUgXCJfX3Byb3RvX19cIiBlaW4gbm9ybWFsZXIgRWludHJhZyBibGVpYnRcclxuICAgIGNvbnN0IGVyZ2VibmlzOiBSZWNvcmQ8c3RyaW5nLCBNcmRJY29uU3ltYm9sRGVmaW5pdGlvbj4gPSBPYmplY3QuY3JlYXRlKG51bGwpO1xyXG4gICAgaWYgKCFBcnJheS5pc0FycmF5KGRhdGVuKSkge1xyXG4gICAgICByZXR1cm4gZXJnZWJuaXM7XHJcbiAgICB9XHJcbiAgICBkYXRlbi5mb3JFYWNoKChkdG86IE1yZEljb25TeW1ib2xEdG8pID0+IHtcclxuICAgICAgY29uc3QgZmVobGVyID0gTXJkSWNvbkRhdGVuYmFua1NlcnZpY2Uuc3ltYm9sUHJ1ZWZlbihkdG8pO1xyXG4gICAgICBpZiAoZmVobGVyKSB7XHJcbiAgICAgICAgaWYgKGZlaGxlck1lbGRlbikge1xyXG4gICAgICAgICAgdGhpcy5lcnJvckhhbmRsZXIuaGFuZGxlRXJyb3IobmV3IEVycm9yKGBJY29uLVN5bWJvbCBhdXMgZGVyIERhdGVuYmFuayB2ZXJ3b3JmZW46ICR7ZmVobGVyfWApKTtcclxuICAgICAgICB9XHJcbiAgICAgICAgcmV0dXJuO1xyXG4gICAgICB9XHJcbiAgICAgIGVyZ2VibmlzW2R0by5uYW1lXSA9IHtzdmc6IGR0by5zdmcgfHwgdW5kZWZpbmVkLCBwdXI6IGR0by5wdXIgfHwgdW5kZWZpbmVkfTtcclxuICAgIH0pO1xyXG4gICAgcmV0dXJuIGVyZ2VibmlzO1xyXG4gIH1cclxuXHJcbiAgLyoqIExpZWZlcnQgZWluZSBGZWhsZXJiZXNjaHJlaWJ1bmcgb2RlciBudWxsLCB3ZW5uIGRhcyBTeW1ib2wgZ8O8bHRpZyBpc3QgKi9cclxuICBwcml2YXRlIHN0YXRpYyBzeW1ib2xQcnVlZmVuKGR0bzogTXJkSWNvblN5bWJvbER0byk6IHN0cmluZyB8IG51bGwge1xyXG4gICAgaWYgKCFkdG8gfHwgdHlwZW9mIGR0by5uYW1lICE9PSAnc3RyaW5nJyB8fCAhTkFNRV9NVVNURVIudGVzdChkdG8ubmFtZSkpIHtcclxuICAgICAgcmV0dXJuIGB1bmfDvGx0aWdlciBOYW1lICR7SlNPTi5zdHJpbmdpZnkoZHRvPy5uYW1lKX1gO1xyXG4gICAgfVxyXG4gICAgaWYgKCFkdG8uc3ZnICYmICFkdG8ucHVyKSB7XHJcbiAgICAgIHJldHVybiBgXCIke2R0by5uYW1lfVwiIGhhdCB3ZWRlciBzdmcgbm9jaCBwdXJgO1xyXG4gICAgfVxyXG4gICAgZm9yIChjb25zdCBtYXJrdXAgb2YgW2R0by5zdmcsIGR0by5wdXJdKSB7XHJcbiAgICAgIGlmIChtYXJrdXApIHtcclxuICAgICAgICBjb25zdCBmZWhsZXIgPSBNcmRJY29uRGF0ZW5iYW5rU2VydmljZS5tYXJrdXBQcnVlZmVuKG1hcmt1cCk7XHJcbiAgICAgICAgaWYgKGZlaGxlcikge1xyXG4gICAgICAgICAgcmV0dXJuIGBcIiR7ZHRvLm5hbWV9XCI6ICR7ZmVobGVyfWA7XHJcbiAgICAgICAgfVxyXG4gICAgICB9XHJcbiAgICB9XHJcbiAgICByZXR1cm4gbnVsbDtcclxuICB9XHJcblxyXG4gIC8qKlxyXG4gICAqIEzDpHNzdCBudXIgZWluZmFjaGUgWmVpY2hlbmVsZW1lbnRlIG1pdCBHZW9tZXRyaWUtIHVuZCBEYXJzdGVsbHVuZ3NhdHRyaWJ1dGVuIHp1LFxyXG4gICAqIGRhIFN5bWJvbGUgb2huZSBTYW5pdGl6aW5nIGlucyBET00gw7xiZXJub21tZW4gd2VyZGVuIChzaWVoZSBgTXJkSWNvblN5bWJvbFJlZ2lzdHJ5U2VydmljZS5hZGRTeW1ib2xgKS5cclxuICAgKi9cclxuICBwcml2YXRlIHN0YXRpYyBtYXJrdXBQcnVlZmVuKG1hcmt1cDogc3RyaW5nKTogc3RyaW5nIHwgbnVsbCB7XHJcbiAgICBpZiAodHlwZW9mIG1hcmt1cCAhPT0gJ3N0cmluZycgfHwgbWFya3VwLmxlbmd0aCA+IE1BWF9MQUVOR0UpIHtcclxuICAgICAgcmV0dXJuICdNYXJrdXAgZmVobHQgb2RlciBpc3QgenUgbGFuZyc7XHJcbiAgICB9XHJcbiAgICAvLyBFaW5lIHVtc2NobGllw59lbmRlIDxzdmc+LUjDvGxsZSBlbnRmZXJudCBhdWNoIGRpZSBSZWdpc3RyeSBiZWltIE5vcm1hbGlzaWVyZW5cclxuICAgIGNvbnN0IGluaGFsdCA9IG1hcmt1cC5yZXBsYWNlKC88c3ZnW14+XSo+LywgJycpLnJlcGxhY2UoLzxcXC9zdmc+LywgJycpO1xyXG4gICAgY29uc3QgZG9rdW1lbnQgPSBuZXcgRE9NUGFyc2VyKCkucGFyc2VGcm9tU3RyaW5nKGA8c3ZnIHhtbG5zPVwiJHtTVkdfTlN9XCI+JHtpbmhhbHR9PC9zdmc+YCwgJ2ltYWdlL3N2Zyt4bWwnKTtcclxuICAgIGNvbnN0IHd1cnplbCA9IGRva3VtZW50LmRvY3VtZW50RWxlbWVudDtcclxuICAgIGlmICh3dXJ6ZWwubG9jYWxOYW1lICE9PSAnc3ZnJyB8fCBkb2t1bWVudC5nZXRFbGVtZW50c0J5VGFnTmFtZSgncGFyc2VyZXJyb3InKS5sZW5ndGgpIHtcclxuICAgICAgcmV0dXJuICdNYXJrdXAgaXN0IGtlaW4gZ8O8bHRpZ2VzIFNWRyc7XHJcbiAgICB9XHJcbiAgICBjb25zdCBlbGVtZW50ZSA9IEFycmF5LmZyb20od3VyemVsLmdldEVsZW1lbnRzQnlUYWdOYW1lKCcqJykpO1xyXG4gICAgZm9yIChjb25zdCBlbGVtZW50IG9mIGVsZW1lbnRlKSB7XHJcbiAgICAgIGlmIChlbGVtZW50Lm5hbWVzcGFjZVVSSSAhPT0gU1ZHX05TIHx8ICFFUkxBVUJURV9FTEVNRU5URS5oYXMoZWxlbWVudC5sb2NhbE5hbWUpKSB7XHJcbiAgICAgICAgcmV0dXJuIGBFbGVtZW50IDwke2VsZW1lbnQubG9jYWxOYW1lfT4gaXN0IG5pY2h0IGVybGF1YnRgO1xyXG4gICAgICB9XHJcbiAgICAgIGZvciAoY29uc3QgYXR0cmlidXQgb2YgQXJyYXkuZnJvbShlbGVtZW50LmF0dHJpYnV0ZXMpKSB7XHJcbiAgICAgICAgLy8gQXVzIEdyYWZpa3Byb2dyYW1tZW4ga29waWVydGUgUGZhZGUgdHJhZ2VuIG9mdCBkZW4gKMO8YmVyZmzDvHNzaWdlbikgU1ZHLU5hbWVuc3JhdW1cclxuICAgICAgICBpZiAoYXR0cmlidXQubmFtZSA9PT0gJ3htbG5zJyAmJiBhdHRyaWJ1dC52YWx1ZSA9PT0gU1ZHX05TKSB7XHJcbiAgICAgICAgICBjb250aW51ZTtcclxuICAgICAgICB9XHJcbiAgICAgICAgaWYgKCFFUkxBVUJURV9BVFRSSUJVVEUuaGFzKGF0dHJpYnV0Lm5hbWUpIHx8IC91cmxcXHMqXFwofGphdmFzY3JpcHQ6L2kudGVzdChhdHRyaWJ1dC52YWx1ZSkpIHtcclxuICAgICAgICAgIHJldHVybiBgQXR0cmlidXQgJHthdHRyaWJ1dC5uYW1lfSBhbiA8JHtlbGVtZW50LmxvY2FsTmFtZX0+IGlzdCBuaWNodCBlcmxhdWJ0YDtcclxuICAgICAgICB9XHJcbiAgICAgIH1cclxuICAgIH1cclxuICAgIHJldHVybiBudWxsO1xyXG4gIH1cclxufVxyXG4iXX0=