import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';
import { IconFactoryService } from './icon-factory.service';
import { IconLib } from '../util/icon-lib';
import { MrdColor } from '../enum/color.enum';
import * as i0 from "@angular/core";
/** Namensraum, unter dem alle Symbole per `svgIcon="mrd:<symbol>[-outline|-full|-dashed][-up|-down|-left|-right]"` abrufbar sind */
export const MRD_ICON_NAMESPACE = 'mrd';
const RAHMEN = ['outline', 'full', 'dashed'];
const RICHTUNGEN = ['right', 'down', 'left', 'up'];
/**
 * Verwaltet die Symbole im 64x64-Raster, aus denen die IconFactory Icons baut:
 * die mitgelieferten aus `IconLib` und eigene des Hosts (`provideMrdIcons({symbols})`).
 */
export class MrdIconSymbolRegistryService {
    /**
     * Zuletzt erzeugte Instanz, für statische Helfer wie `PredefinedIconsService.GenerateIcon`,
     * die ohne Dependency Injection auskommen müssen.
     * @docs-private
     */
    static aktuelleInstanz = null;
    _aenderungen = new Subject();
    /** Meldet, dass Symbole hinzugekommen oder ersetzt worden sind, z. B. nach dem Laden aus der Datenbank */
    aenderungen$ = this._aenderungen.asObservable();
    symbole = new Map(Object.entries(IconLib.IconMap));
    /** Varianten ohne Rahmen, siehe `IconLib.PurMap` */
    purSymbole = new Map(Object.entries(IconLib.PurMap));
    constructor() {
        MrdIconSymbolRegistryService.aktuelleInstanz = this;
    }
    /**
     * Registriert ein eigenes Symbol (Pfade im 64x64-Raster, mit oder ohne umschliessendes `<svg>`).
     * Enthaelt es weder `fill` noch `stroke`, wird es gefuellt dargestellt, damit es sich einfaerben laesst.
     * @param svg Symbol fuer die Darstellung im Rahmen; leer, wenn es das Symbol nur ohne Rahmen gibt
     * @param pur Optionale groessere Variante, die ohne Rahmen statt `svg` verwendet wird
     * @security Das Markup wird ohne Sanitizing ins DOM uebernommen - nur Symbole aus dem eigenen Code registrieren.
     */
    addSymbol(name, svg, pur) {
        this.symbolSetzen(name, svg, pur);
        this._aenderungen.next();
        return this;
    }
    /** Registriert mehrere Symbole und meldet die Änderung nur einmal */
    addSymbols(symbole) {
        const eintraege = Object.entries(symbole);
        eintraege.forEach(([name, definition]) => {
            if (typeof definition === 'string') {
                this.symbolSetzen(name, definition);
            }
            else {
                this.symbolSetzen(name, definition.svg, definition.pur);
            }
        });
        if (eintraege.length) {
            this._aenderungen.next();
        }
        return this;
    }
    hasPurSymbol(name) {
        return this.purSymbole.has(name);
    }
    /** true, wenn es eine eigene Variante für die Darstellung im Rahmen gibt */
    hasRahmenSymbol(name) {
        return this.symbole.has(name);
    }
    /** true für die Rahmen `outline`, `full` und `dashed`, die das Symbol umschließen */
    istRahmen(name) {
        return RAHMEN.includes(name);
    }
    /** true, wenn das Symbol mit der Bibliothek ausgeliefert wird (`IconLib`); es kann trotzdem überschrieben sein */
    istMitgeliefert(name) {
        return name in IconLib.IconMap || name in IconLib.PurMap;
    }
    /** true, wenn es das Symbol mit oder ohne Rahmen gibt */
    hasSymbol(name) {
        return this.symbole.has(name) || this.purSymbole.has(name);
    }
    getSymbolNames() {
        return Array.from(new Set([...this.symbole.keys(), ...this.purSymbole.keys()]));
    }
    /** Baut das SVG; wirft einen Fehler bei unbekanntem Symbol. */
    createSvg(options) {
        const outer = this.symbolLesen(options.outer, true);
        const inner = this.symbolLesen(options.symbol, !!outer);
        const outerColor = options.outerColor ?? options.color ?? 'currentColor';
        // Auf dem gefuellten Kreis waere ein gleichfarbiges Symbol unsichtbar
        const innerColor = options.innerColor ?? (options.outer === 'full' ? MrdColor.WEISS : options.color ?? 'currentColor');
        return IconFactoryService.build({
            outer,
            inner,
            outerColor,
            innerColor,
            innerDirection: options.direction,
            size: options.size ?? 'unset'
        });
    }
    /**
     * Baut das SVG zu einem Namen wie `bearbeiten-outline` oder `pfeil-full-down`; null bei unbekanntem Symbol.
     * Reihenfolge: Symbol, optional Rahmen, optional Richtung.
     */
    createSvgFromName(name) {
        const teile = (name || '').split('-');
        let direction;
        let outer;
        if (RICHTUNGEN.includes(teile[teile.length - 1])) {
            direction = teile.pop();
        }
        if (teile.length > 1 && RAHMEN.includes(teile[teile.length - 1])) {
            outer = teile.pop();
        }
        const symbol = teile.join('-');
        if (!this.hasSymbol(symbol)) {
            return null;
        }
        return this.createSvg({ symbol, outer, direction });
    }
    /**
     * Im Rahmen das Rahmen-Symbol, ohne Rahmen die Variante ohne Rahmen; fehlt die passende, wird die jeweils andere genommen
     * (ein reines Pur-Symbol im Rahmen kann den Kreis überdecken). undefined bei unbekanntem Symbol.
     */
    findeSymbol(name, mitRahmen) {
        return mitRahmen
            ? this.symbole.get(name) ?? this.purSymbole.get(name)
            : this.purSymbole.get(name) ?? this.symbole.get(name);
    }
    symbolSetzen(name, svg, pur) {
        if (!svg && !pur) {
            throw new Error(`Das Icon-Symbol "${name}" braucht svg oder pur.`);
        }
        if (svg) {
            this.symbole.set(name, MrdIconSymbolRegistryService.normalisieren(svg));
        }
        else {
            this.symbole.delete(name);
        }
        if (pur) {
            this.purSymbole.set(name, MrdIconSymbolRegistryService.normalisieren(pur));
        }
        else {
            this.purSymbole.delete(name);
        }
    }
    /** Wie `findeSymbol`, wirft aber einen Fehler bei unbekanntem Symbol */
    symbolLesen(name, mitRahmen) {
        if (!name) {
            return undefined;
        }
        const svg = this.findeSymbol(name, mitRahmen);
        if (svg === undefined) {
            throw new Error(`Unbekanntes Icon-Symbol "${name}". Registrierte Symbole: ${this.getSymbolNames().join(', ')}`);
        }
        return svg;
    }
    static normalisieren(svg) {
        const inhalt = svg.replace(/<svg[^>]*>/, '').replace(/<\/svg>/, '').trim();
        if (/\s(fill|stroke)="/.test(inhalt)) {
            return inhalt;
        }
        return `<g fill="#000000">${inhalt}</g>`;
    }
    /** @nocollapse */ static ɵfac = function MrdIconSymbolRegistryService_Factory(t) { return new (t || MrdIconSymbolRegistryService)(); };
    /** @nocollapse */ static ɵprov = /** @pureOrBreakMyCode */ i0.ɵɵdefineInjectable({ token: MrdIconSymbolRegistryService, factory: MrdIconSymbolRegistryService.ɵfac, providedIn: 'root' });
}
(function () { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(MrdIconSymbolRegistryService, [{
        type: Injectable,
        args: [{
                providedIn: 'root'
            }]
    }], function () { return []; }, null); })();
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibXJkLWljb24tc3ltYm9sLXJlZ2lzdHJ5LnNlcnZpY2UuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi8uLi8uLi9wcm9qZWN0cy9tcmQtY29yZS11aS9zcmMvbGliL2NvbW1vbi9zZXJ2aWNlL21yZC1pY29uLXN5bWJvbC1yZWdpc3RyeS5zZXJ2aWNlLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBLE9BQU8sRUFBRSxVQUFVLEVBQUUsTUFBTSxlQUFlLENBQUM7QUFDM0MsT0FBTyxFQUFjLE9BQU8sRUFBRSxNQUFNLE1BQU0sQ0FBQztBQUMzQyxPQUFPLEVBQWlCLGtCQUFrQixFQUFFLE1BQU0sd0JBQXdCLENBQUM7QUFDM0UsT0FBTyxFQUFFLE9BQU8sRUFBWSxNQUFNLGtCQUFrQixDQUFDO0FBQ3JELE9BQU8sRUFBRSxRQUFRLEVBQUUsTUFBTSxvQkFBb0IsQ0FBQzs7QUFPOUMsb0lBQW9JO0FBQ3BJLE1BQU0sQ0FBQyxNQUFNLGtCQUFrQixHQUFHLEtBQUssQ0FBQztBQTJCeEMsTUFBTSxNQUFNLEdBQW1CLENBQUMsU0FBUyxFQUFFLE1BQU0sRUFBRSxRQUFRLENBQUMsQ0FBQztBQUM3RCxNQUFNLFVBQVUsR0FBb0IsQ0FBQyxPQUFPLEVBQUUsTUFBTSxFQUFFLE1BQU0sRUFBRSxJQUFJLENBQUMsQ0FBQztBQUVwRTs7O0dBR0c7QUFJSCxNQUFNLE9BQU8sNEJBQTRCO0lBRXZDOzs7O09BSUc7SUFDSSxNQUFNLENBQUMsZUFBZSxHQUF3QyxJQUFJLENBQUM7SUFFekQsWUFBWSxHQUFrQixJQUFJLE9BQU8sRUFBUSxDQUFDO0lBRW5FLDBHQUEwRztJQUMxRixZQUFZLEdBQXFCLElBQUksQ0FBQyxZQUFZLENBQUMsWUFBWSxFQUFFLENBQUM7SUFFakUsT0FBTyxHQUF3QixJQUFJLEdBQUcsQ0FBaUIsTUFBTSxDQUFDLE9BQU8sQ0FBQyxPQUFPLENBQUMsT0FBTyxDQUFDLENBQUMsQ0FBQztJQUV6RyxvREFBb0Q7SUFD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QUksRUFBRTtZQUNULE9BQU8sU0FBUyxDQUFDO1NBQ2xCO1FBQ0QsTUFBTSxHQUFHLEdBQUcsSUFBSSxDQUFDLFdBQVcsQ0FBQyxJQUFJLEVBQUUsU0FBUyxDQUFDLENBQUM7UUFDOUMsSUFBSSxHQUFHLEtBQUssU0FBUyxFQUFFO1lBQ3JCLE1BQU0sSUFBSSxLQUFLLENBQUMsNEJBQTRCLElBQUksNEJBQTRCLElBQUksQ0FBQyxjQUFjLEVBQUUsQ0FBQyxJQUFJLENBQUMsSUFBSSxDQUFDLEVBQUUsQ0FBQyxDQUFDO1NBQ2pIO1FBQ0QsT0FBTyxHQUFHLENBQUM7SUFDYixDQUFDO0lBRU8sTUFBTSxDQUFDLGFBQWEsQ0FBQyxHQUFXO1FBQ3RDLE1BQU0sTUFBTSxHQUFHLEdBQUcsQ0FBQyxPQUFPLENBQUMsWUFBWSxFQUFFLEVBQUUsQ0FBQyxDQUFDLE9BQU8sQ0FBQyxTQUFTLEVBQUUsRUFBRSxDQUFDLENBQUMsSUFBSSxFQUFFLENBQUM7UUFDM0UsSUFBSSxtQkFBbUIsQ0FBQyxJQUFJLENBQUMsTUFBTSxDQUFDLEVBQUU7WUFDcEMsT0FBTyxNQUFNLENBQUM7U0FDZjtRQUNELE9BQU8scUJBQXFCLE1BQU0sTUFBTSxDQUFDO0lBQzNDLENBQUM7eUdBbEtVLDRCQUE0QjsrRkFBNUIsNEJBQTRCLFdBQTVCLDRCQUE0QixtQkFGM0IsTUFBTTs7dUZBRVAsNEJBQTRCO2NBSHhDLFVBQVU7ZUFBQztnQkFDVixVQUFVLEVBQUUsTUFBTTthQUNuQiIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7IEluamVjdGFibGUgfSBmcm9tICdAYW5ndWxhci9jb3JlJztcclxuaW1wb3J0IHsgT2JzZXJ2YWJsZSwgU3ViamVjdCB9IGZyb20gJ3J4anMnO1xyXG5pbXBvcnQgeyBJY29uRGlyZWN0aW9uLCBJY29uRmFjdG9yeVNlcnZpY2UgfSBmcm9tICcuL2ljb24tZmFjdG9yeS5zZXJ2aWNlJztcclxuaW1wb3J0IHsgSWNvbkxpYiwgSWNvbk5hbWUgfSBmcm9tICcuLi91dGlsL2ljb24tbGliJztcclxuaW1wb3J0IHsgTXJkQ29sb3IgfSBmcm9tICcuLi9lbnVtL2NvbG9yLmVudW0nO1xyXG5cclxuLyoqIE1pdGdlbGllZmVydGUgU3ltYm9sbmFtZW4gbWl0IEF1dG92ZXJ2b2xsc3RhZW5kaWd1bmc7IGVpZ2VuZSBTeW1ib2xlIGRlcyBIb3N0cyBzaW5kIGFscyBiZWxpZWJpZ2VyIFN0cmluZyBlcmxhdWJ0LiAqL1xyXG5leHBvcnQgdHlwZSBNcmRJY29uU3ltYm9sID0gSWNvbk5hbWUgfCBgJHtJY29uTmFtZX1gIHwgKHN0cmluZyAmIHt9KTtcclxuXHJcbmV4cG9ydCB0eXBlIE1yZEljb25PdXRlciA9ICdvdXRsaW5lJyB8ICdmdWxsJyB8ICdkYXNoZWQnO1xyXG5cclxuLyoqIE5hbWVuc3JhdW0sIHVudGVyIGRlbSBhbGxlIFN5bWJvbGUgcGVyIGBzdmdJY29uPVwibXJkOjxzeW1ib2w+Wy1vdXRsaW5lfC1mdWxsfC1kYXNoZWRdWy11cHwtZG93bnwtbGVmdHwtcmlnaHRdXCJgIGFicnVmYmFyIHNpbmQgKi9cclxuZXhwb3J0IGNvbnN0IE1SRF9JQ09OX05BTUVTUEFDRSA9ICdtcmQnO1xyXG5cclxuZXhwb3J0IGludGVyZmFjZSBNcmRJY29uU3ZnT3B0aW9ucyB7XHJcbiAgc3ltYm9sPzogTXJkSWNvblN5bWJvbDtcclxuICBvdXRlcj86IE1yZEljb25PdXRlcjtcclxuICAvKiogRmFyYmUgZnVlciBSYWhtZW4gdW5kIFN5bWJvbDsgU3RhbmRhcmQgYGN1cnJlbnRDb2xvcmAgKFRleHRmYXJiZSBkZXIgVW1nZWJ1bmcpICovXHJcbiAgY29sb3I/OiBzdHJpbmc7XHJcbiAgaW5uZXJDb2xvcj86IHN0cmluZztcclxuICBvdXRlckNvbG9yPzogc3RyaW5nO1xyXG4gIGRpcmVjdGlvbj86IEljb25EaXJlY3Rpb24gfCBudW1iZXI7XHJcbiAgc2l6ZT86IG51bWJlciB8IHN0cmluZztcclxufVxyXG5cclxuLyoqIFN5bWJvbCBtaXQgb3B0aW9uYWxlciBncm9lc3NlcmVyIFZhcmlhbnRlIGZ1ZXIgZGllIERhcnN0ZWxsdW5nIG9obmUgUmFobWVuICovXHJcbmV4cG9ydCBpbnRlcmZhY2UgTXJkSWNvblN5bWJvbERlZmluaXRpb24ge1xyXG4gIC8qKiBTeW1ib2wgZnVlciBkZW4gUmFobWVuOyBmZWhsdCBlcywgZ2lidCBlcyBkYXMgU3ltYm9sIG51ciBvaG5lIFJhaG1lbiAqL1xyXG4gIHN2Zz86IHN0cmluZztcclxuICBwdXI/OiBzdHJpbmc7XHJcbn1cclxuXHJcbi8qKiBTeW1ib2wgZWluZXIgdm9yZGVmaW5pZXJ0ZW4gU2NoYWx0ZmxhZWNoZSwgc2llaGUgYE1yZERlZmluZWRCdXR0b24uaWNvbmAgKi9cclxuZXhwb3J0IGludGVyZmFjZSBNcmRJY29uRGVmaW5pdGlvbiB7XHJcbiAgc3ltYm9sOiBNcmRJY29uU3ltYm9sO1xyXG4gIG91dGVyPzogTXJkSWNvbk91dGVyO1xyXG4gIGRpcmVjdGlvbj86IEljb25EaXJlY3Rpb24gfCBudW1iZXI7XHJcbn1cclxuXHJcbmNvbnN0IFJBSE1FTjogTXJkSWNvbk91dGVyW10gPSBbJ291dGxpbmUnLCAnZnVsbCcsICdkYXNoZWQnXTtcclxuY29uc3QgUklDSFRVTkdFTjogSWNvbkRpcmVjdGlvbltdID0gWydyaWdodCcsICdkb3duJywgJ2xlZnQnLCAndXAnXTtcclxuXHJcbi8qKlxyXG4gKiBWZXJ3YWx0ZXQgZGllIFN5bWJvbGUgaW0gNjR4NjQtUmFzdGVyLCBhdXMgZGVuZW4gZGllIEljb25GYWN0b3J5IEljb25zIGJhdXQ6XHJcbiAqIGRpZSBtaXRnZWxpZWZlcnRlbiBhdXMgYEljb25MaWJgIHVuZCBlaWdlbmUgZGVzIEhvc3RzIChgcHJvdmlkZU1yZEljb25zKHtzeW1ib2xzfSlgKS5cclxuICovXHJcbkBJbmplY3RhYmxlKHtcclxuICBwcm92aWRlZEluOiAncm9vdCdcclxufSlcclxuZXhwb3J0IGNsYXNzIE1yZEljb25TeW1ib2xSZWdpc3RyeVNlcnZpY2Uge1xyXG5cclxuICAvKipcclxuICAgKiBadWxldHp0IGVyemV1Z3RlIEluc3RhbnosIGbDvHIgc3RhdGlzY2hlIEhlbGZlciB3aWUgYFByZWRlZmluZWRJY29uc1NlcnZpY2UuR2VuZXJhdGVJY29uYCxcclxuICAgKiBkaWUgb2huZSBEZXBlbmRlbmN5IEluamVjdGlvbiBhdXNrb21tZW4gbcO8c3Nlbi5cclxuICAgKiBAZG9jcy1wcml2YXRlXHJcbiAgICovXHJcbiAgcHVibGljIHN0YXRpYyBha3R1ZWxsZUluc3Rhbno6IE1yZEljb25TeW1ib2xSZWdpc3RyeVNlcnZpY2UgfCBudWxsID0gbnVsbDtcclxuXHJcbiAgcHJpdmF0ZSByZWFkb25seSBfYWVuZGVydW5nZW46IFN1YmplY3Q8dm9pZD4gPSBuZXcgU3ViamVjdDx2b2lkPigpO1xyXG5cclxuICAvKiogTWVsZGV0LCBkYXNzIFN5bWJvbGUgaGluenVnZWtvbW1lbiBvZGVyIGVyc2V0enQgd29yZGVuIHNpbmQsIHouIEIuIG5hY2ggZGVtIExhZGVuIGF1cyBkZXIgRGF0ZW5iYW5rICovXHJcbiAgcHVibGljIHJlYWRvbmx5IGFlbmRlcnVuZ2VuJDogT2JzZXJ2YWJsZTx2b2lkPiA9IHRoaXMuX2FlbmRlcnVuZ2VuLmFzT2JzZXJ2YWJsZSgpO1xyXG5cclxuICBwcml2YXRlIHJlYWRvbmx5IHN5bWJvbGU6IE1hcDxzdHJpbmcsIHN0cmluZz4gPSBuZXcgTWFwPHN0cmluZywgc3RyaW5nPihPYmplY3QuZW50cmllcyhJY29uTGliLkljb25NYXApKTtcclxuXHJcbiAgLyoqIFZhcmlhbnRlbiBvaG5lIFJhaG1lbiwgc2llaGUgYEljb25MaWIuUHVyTWFwYCAqL1xyXG4gIHByaXZhdGUgcmVhZG9ubHkgcHVyU3ltYm9sZTogTWFwPHN0cmluZywgc3RyaW5nPiA9IG5ldyBNYXA8c3RyaW5nLCBzdHJpbmc+KE9iamVjdC5lbnRyaWVzKEljb25MaWIuUHVyTWFwKSk7XHJcblxyXG4gIGNvbnN0cnVjdG9yKCkge1xyXG4gICAgTXJkSWNvblN5bWJvbFJlZ2lzdHJ5U2VydmljZS5ha3R1ZWxsZUluc3RhbnogPSB0aGlzO1xyXG4gIH1cclxuXHJcbiAgLyoqXHJcbiAgICogUmVnaXN0cmllcnQgZWluIGVpZ2VuZXMgU3ltYm9sIChQZmFkZSBpbSA2NHg2NC1SYXN0ZXIsIG1pdCBvZGVyIG9obmUgdW1zY2hsaWVzc2VuZGVzIGA8c3ZnPmApLlxyXG4gICAqIEVudGhhZWx0IGVzIHdlZGVyIGBmaWxsYCBub2NoIGBzdHJva2VgLCB3aXJkIGVzIGdlZnVlbGx0IGRhcmdlc3RlbGx0LCBkYW1pdCBlcyBzaWNoIGVpbmZhZXJiZW4gbGFlc3N0LlxyXG4gICAqIEBwYXJhbSBzdmcgU3ltYm9sIGZ1ZXIgZGllIERhcnN0ZWxsdW5nIGltIFJhaG1lbjsgbGVlciwgd2VubiBlcyBkYXMgU3ltYm9sIG51ciBvaG5lIFJhaG1lbiBnaWJ0XHJcbiAgICogQHBhcmFtIHB1ciBPcHRpb25hbGUgZ3JvZXNzZXJlIFZhcmlhbnRlLCBkaWUgb2huZSBSYWhtZW4gc3RhdHQgYHN2Z2AgdmVyd2VuZGV0IHdpcmRcclxuICAgKiBAc2VjdXJpdHkgRGFzIE1hcmt1cCB3aXJkIG9obmUgU2FuaXRpemluZyBpbnMgRE9NIHVlYmVybm9tbWVuIC0gbnVyIFN5bWJvbGUgYXVzIGRlbSBlaWdlbmVuIENvZGUgcmVnaXN0cmllcmVuLlxyXG4gICAqL1xyXG4gIHB1YmxpYyBhZGRTeW1ib2wobmFtZTogc3RyaW5nLCBzdmc6IHN0cmluZyB8IG51bGwsIHB1cj86IHN0cmluZyk6IHRoaXMge1xyXG4gICAgdGhpcy5zeW1ib2xTZXR6ZW4obmFtZSwgc3ZnLCBwdXIpO1xyXG4gICAgdGhpcy5fYWVuZGVydW5nZW4ubmV4dCgpO1xyXG4gICAgcmV0dXJuIHRoaXM7XHJcbiAgfVxyXG5cclxuICAvKiogUmVnaXN0cmllcnQgbWVocmVyZSBTeW1ib2xlIHVuZCBtZWxkZXQgZGllIMOEbmRlcnVuZyBudXIgZWlubWFsICovXHJcbiAgcHVibGljIGFkZFN5bWJvbHMoc3ltYm9sZTogUmVjb3JkPHN0cmluZywgc3RyaW5nIHwgTXJkSWNvblN5bWJvbERlZmluaXRpb24+KTogdGhpcyB7XHJcbiAgICBjb25zdCBlaW50cmFlZ2UgPSBPYmplY3QuZW50cmllcyhzeW1ib2xlKTtcclxuICAgIGVpbnRyYWVnZS5mb3JFYWNoKChbbmFtZSwgZGVmaW5pdGlvbl0pID0+IHtcclxuICAgICAgaWYgKHR5cGVvZiBkZWZpbml0aW9uID09PSAnc3RyaW5nJykge1xyXG4gICAgICAgIHRoaXMuc3ltYm9sU2V0emVuKG5hbWUsIGRlZmluaXRpb24pO1xyXG4gICAgICB9IGVsc2Uge1xyXG4gICAgICAgIHRoaXMuc3ltYm9sU2V0emVuKG5hbWUsIGRlZmluaXRpb24uc3ZnLCBkZWZpbml0aW9uLnB1cik7XHJcbiAgICAgIH1cclxuICAgIH0pO1xyXG4gICAgaWYgKGVpbnRyYWVnZS5sZW5ndGgpIHtcclxuICAgICAgdGhpcy5fYWVuZGVydW5nZW4ubmV4dCgpO1xyXG4gICAgfVxyXG4gICAgcmV0dXJuIHRoaXM7XHJcbiAgfVxyXG5cclxuICBwdWJsaWMgaGFzUHVyU3ltYm9sKG5hbWU6IHN0cmluZyk6IGJvb2xlYW4ge1xyXG4gICAgcmV0dXJuIHRoaXMucHVyU3ltYm9sZS5oYXMobmFtZSk7XHJcbiAgfVxyXG5cclxuICAvKiogdHJ1ZSwgd2VubiBlcyBlaW5lIGVpZ2VuZSBWYXJpYW50ZSBmw7xyIGRpZSBEYXJzdGVsbHVuZyBpbSBSYWhtZW4gZ2lidCAqL1xyXG4gIHB1YmxpYyBoYXNSYWhtZW5TeW1ib2wobmFtZTogc3RyaW5nKTogYm9vbGVhbiB7XHJcbiAgICByZXR1cm4gdGhpcy5zeW1ib2xlLmhhcyhuYW1lKTtcclxuICB9XHJcblxyXG4gIC8qKiB0cnVlIGbDvHIgZGllIFJhaG1lbiBgb3V0bGluZWAsIGBmdWxsYCB1bmQgYGRhc2hlZGAsIGRpZSBkYXMgU3ltYm9sIHVtc2NobGllw59lbiAqL1xyXG4gIHB1YmxpYyBpc3RSYWhtZW4obmFtZTogc3RyaW5nKTogYm9vbGVhbiB7XHJcbiAgICByZXR1cm4gUkFITUVOLmluY2x1ZGVzKG5hbWUgYXMgTXJkSWNvbk91dGVyKTtcclxuICB9XHJcblxyXG4gIC8qKiB0cnVlLCB3ZW5uIGRhcyBTeW1ib2wgbWl0IGRlciBCaWJsaW90aGVrIGF1c2dlbGllZmVydCB3aXJkIChgSWNvbkxpYmApOyBlcyBrYW5uIHRyb3R6ZGVtIMO8YmVyc2NocmllYmVuIHNlaW4gKi9cclxuICBwdWJsaWMgaXN0TWl0Z2VsaWVmZXJ0KG5hbWU6IHN0cmluZyk6IGJvb2xlYW4ge1xyXG4gICAgcmV0dXJuIG5hbWUgaW4gSWNvbkxpYi5JY29uTWFwIHx8IG5hbWUgaW4gSWNvbkxpYi5QdXJNYXA7XHJcbiAgfVxyXG5cclxuICAvKiogdHJ1ZSwgd2VubiBlcyBkYXMgU3ltYm9sIG1pdCBvZGVyIG9obmUgUmFobWVuIGdpYnQgKi9cclxuICBwdWJsaWMgaGFzU3ltYm9sKG5hbWU6IHN0cmluZyk6IGJvb2xlYW4ge1xyXG4gICAgcmV0dXJuIHRoaXMuc3ltYm9sZS5oYXMobmFtZSkgfHwgdGhpcy5wdXJTeW1ib2xlLmhhcyhuYW1lKTtcclxuICB9XHJcblxyXG4gIHB1YmxpYyBnZXRTeW1ib2xOYW1lcygpOiBzdHJpbmdbXSB7XHJcbiAgICByZXR1cm4gQXJyYXkuZnJvbShuZXcgU2V0KFsuLi50aGlzLnN5bWJvbGUua2V5cygpLCAuLi50aGlzLnB1clN5bWJvbGUua2V5cygpXSkpO1xyXG4gIH1cclxuXHJcbiAgLyoqIEJhdXQgZGFzIFNWRzsgd2lyZnQgZWluZW4gRmVobGVyIGJlaSB1bmJla2FubnRlbSBTeW1ib2wuICovXHJcbiAgcHVibGljIGNyZWF0ZVN2ZyhvcHRpb25zOiBNcmRJY29uU3ZnT3B0aW9ucyk6IHN0cmluZyB7XHJcbiAgICBjb25zdCBvdXRlciA9IHRoaXMuc3ltYm9sTGVzZW4ob3B0aW9ucy5vdXRlciwgdHJ1ZSk7XHJcbiAgICBjb25zdCBpbm5lciA9IHRoaXMuc3ltYm9sTGVzZW4ob3B0aW9ucy5zeW1ib2wsICEhb3V0ZXIpO1xyXG4gICAgY29uc3Qgb3V0ZXJDb2xvciA9IG9wdGlvbnMub3V0ZXJDb2xvciA/PyBvcHRpb25zLmNvbG9yID8/ICdjdXJyZW50Q29sb3InO1xyXG4gICAgLy8gQXVmIGRlbSBnZWZ1ZWxsdGVuIEtyZWlzIHdhZXJlIGVpbiBnbGVpY2hmYXJiaWdlcyBTeW1ib2wgdW5zaWNodGJhclxyXG4gICAgY29uc3QgaW5uZXJDb2xvciA9IG9wdGlvbnMuaW5uZXJDb2xvciA/PyAob3B0aW9ucy5vdXRlciA9PT0gJ2Z1bGwnID8gTXJkQ29sb3IuV0VJU1MgOiBvcHRpb25zLmNvbG9yID8/ICdjdXJyZW50Q29sb3InKTtcclxuICAgIHJldHVybiBJY29uRmFjdG9yeVNlcnZpY2UuYnVpbGQoe1xyXG4gICAgICBvdXRlcixcclxuICAgICAgaW5uZXIsXHJcbiAgICAgIG91dGVyQ29sb3IsXHJcbiAgICAgIGlubmVyQ29sb3IsXHJcbiAgICAgIGlubmVyRGlyZWN0aW9uOiBvcHRpb25zLmRpcmVjdGlvbixcclxuICAgICAgc2l6ZTogb3B0aW9ucy5zaXplID8/ICd1bnNldCdcclxuICAgIH0pO1xyXG4gIH1cclxuXHJcbiAgLyoqXHJcbiAgICogQmF1dCBkYXMgU1ZHIHp1IGVpbmVtIE5hbWVuIHdpZSBgYmVhcmJlaXRlbi1vdXRsaW5lYCBvZGVyIGBwZmVpbC1mdWxsLWRvd25gOyBudWxsIGJlaSB1bmJla2FubnRlbSBTeW1ib2wuXHJcbiAgICogUmVpaGVuZm9sZ2U6IFN5bWJvbCwgb3B0aW9uYWwgUmFobWVuLCBvcHRpb25hbCBSaWNodHVuZy5cclxuICAgKi9cclxuICBwdWJsaWMgY3JlYXRlU3ZnRnJvbU5hbWUobmFtZTogc3RyaW5nKTogc3RyaW5nIHwgbnVsbCB7XHJcbiAgICBjb25zdCB0ZWlsZSA9IChuYW1lIHx8ICcnKS5zcGxpdCgnLScpO1xyXG4gICAgbGV0IGRpcmVjdGlvbjogSWNvbkRpcmVjdGlvbjtcclxuICAgIGxldCBvdXRlcjogTXJkSWNvbk91dGVyO1xyXG4gICAgaWYgKFJJQ0hUVU5HRU4uaW5jbHVkZXModGVpbGVbdGVpbGUubGVuZ3RoIC0gMV0gYXMgSWNvbkRpcmVjdGlvbikpIHtcclxuICAgICAgZGlyZWN0aW9uID0gdGVpbGUucG9wKCkgYXMgSWNvbkRpcmVjdGlvbjtcclxuICAgIH1cclxuICAgIGlmICh0ZWlsZS5sZW5ndGggPiAxICYmIFJBSE1FTi5pbmNsdWRlcyh0ZWlsZVt0ZWlsZS5sZW5ndGggLSAxXSBhcyBNcmRJY29uT3V0ZXIpKSB7XHJcbiAgICAgIG91dGVyID0gdGVpbGUucG9wKCkgYXMgTXJkSWNvbk91dGVyO1xyXG4gICAgfVxyXG4gICAgY29uc3Qgc3ltYm9sID0gdGVpbGUuam9pbignLScpO1xyXG4gICAgaWYgKCF0aGlzLmhhc1N5bWJvbChzeW1ib2wpKSB7XHJcbiAgICAgIHJldHVybiBudWxsO1xyXG4gICAgfVxyXG4gICAgcmV0dXJuIHRoaXMuY3JlYXRlU3ZnKHtzeW1ib2wsIG91dGVyLCBkaXJlY3Rpb259KTtcclxuICB9XHJcblxyXG4gIC8qKlxyXG4gICAqIEltIFJhaG1lbiBkYXMgUmFobWVuLVN5bWJvbCwgb2huZSBSYWhtZW4gZGllIFZhcmlhbnRlIG9obmUgUmFobWVuOyBmZWhsdCBkaWUgcGFzc2VuZGUsIHdpcmQgZGllIGpld2VpbHMgYW5kZXJlIGdlbm9tbWVuXHJcbiAgICogKGVpbiByZWluZXMgUHVyLVN5bWJvbCBpbSBSYWhtZW4ga2FubiBkZW4gS3JlaXMgw7xiZXJkZWNrZW4pLiB1bmRlZmluZWQgYmVpIHVuYmVrYW5udGVtIFN5bWJvbC5cclxuICAgKi9cclxuICBwdWJsaWMgZmluZGVTeW1ib2wobmFtZTogc3RyaW5nLCBtaXRSYWhtZW46IGJvb2xlYW4pOiBzdHJpbmcgfCB1bmRlZmluZWQge1xyXG4gICAgcmV0dXJuIG1pdFJhaG1lblxyXG4gICAgICA/IHRoaXMuc3ltYm9sZS5nZXQobmFtZSkgPz8gdGhpcy5wdXJTeW1ib2xlLmdldChuYW1lKVxyXG4gICAgICA6IHRoaXMucHVyU3ltYm9sZS5nZXQobmFtZSkgPz8gdGhpcy5zeW1ib2xlLmdldChuYW1lKTtcclxuICB9XHJcblxyXG4gIHByaXZhdGUgc3ltYm9sU2V0emVuKG5hbWU6IHN0cmluZywgc3ZnOiBzdHJpbmcgfCBudWxsLCBwdXI/OiBzdHJpbmcpOiB2b2lkIHtcclxuICAgIGlmICghc3ZnICYmICFwdXIpIHtcclxuICAgICAgdGhyb3cgbmV3IEVycm9yKGBEYXMgSWNvbi1TeW1ib2wgXCIke25hbWV9XCIgYnJhdWNodCBzdmcgb2RlciBwdXIuYCk7XHJcbiAgICB9XHJcbiAgICBpZiAoc3ZnKSB7XHJcbiAgICAgIHRoaXMuc3ltYm9sZS5zZXQobmFtZSwgTXJkSWNvblN5bWJvbFJlZ2lzdHJ5U2VydmljZS5ub3JtYWxpc2llcmVuKHN2ZykpO1xyXG4gICAgfSBlbHNlIHtcclxuICAgICAgdGhpcy5zeW1ib2xlLmRlbGV0ZShuYW1lKTtcclxuICAgIH1cclxuICAgIGlmIChwdXIpIHtcclxuICAgICAgdGhpcy5wdXJTeW1ib2xlLnNldChuYW1lLCBNcmRJY29uU3ltYm9sUmVnaXN0cnlTZXJ2aWNlLm5vcm1hbGlzaWVyZW4ocHVyKSk7XHJcbiAgICB9IGVsc2Uge1xyXG4gICAgICB0aGlzLnB1clN5bWJvbGUuZGVsZXRlKG5hbWUpO1xyXG4gICAgfVxyXG4gIH1cclxuXHJcbiAgLyoqIFdpZSBgZmluZGVTeW1ib2xgLCB3aXJmdCBhYmVyIGVpbmVuIEZlaGxlciBiZWkgdW5iZWthbm50ZW0gU3ltYm9sICovXHJcbiAgcHJpdmF0ZSBzeW1ib2xMZXNlbihuYW1lOiBzdHJpbmcsIG1pdFJhaG1lbjogYm9vbGVhbik6IHN0cmluZyB8IHVuZGVmaW5lZCB7XHJcbiAgICBpZiAoIW5hbWUpIHtcclxuICAgICAgcmV0dXJuIHVuZGVmaW5lZDtcclxuICAgIH1cclxuICAgIGNvbnN0IHN2ZyA9IHRoaXMuZmluZGVTeW1ib2wobmFtZSwgbWl0UmFobWVuKTtcclxuICAgIGlmIChzdmcgPT09IHVuZGVmaW5lZCkge1xyXG4gICAgICB0aHJvdyBuZXcgRXJyb3IoYFVuYmVrYW5udGVzIEljb24tU3ltYm9sIFwiJHtuYW1lfVwiLiBSZWdpc3RyaWVydGUgU3ltYm9sZTogJHt0aGlzLmdldFN5bWJvbE5hbWVzKCkuam9pbignLCAnKX1gKTtcclxuICAgIH1cclxuICAgIHJldHVybiBzdmc7XHJcbiAgfVxyXG5cclxuICBwcml2YXRlIHN0YXRpYyBub3JtYWxpc2llcmVuKHN2Zzogc3RyaW5nKTogc3RyaW5nIHtcclxuICAgIGNvbnN0IGluaGFsdCA9IHN2Zy5yZXBsYWNlKC88c3ZnW14+XSo+LywgJycpLnJlcGxhY2UoLzxcXC9zdmc+LywgJycpLnRyaW0oKTtcclxuICAgIGlmICgvXFxzKGZpbGx8c3Ryb2tlKT1cIi8udGVzdChpbmhhbHQpKSB7XHJcbiAgICAgIHJldHVybiBpbmhhbHQ7XHJcbiAgICB9XHJcbiAgICByZXR1cm4gYDxnIGZpbGw9XCIjMDAwMDAwXCI+JHtpbmhhbHR9PC9nPmA7XHJcbiAgfVxyXG59XHJcbiJdfQ==