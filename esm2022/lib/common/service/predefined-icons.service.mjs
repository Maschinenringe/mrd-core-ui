import { Injectable } from '@angular/core';
import { IconFactoryService } from './icon-factory.service';
import { IconLib } from '../util/icon-lib';
import { MrdIconSymbolRegistryService } from './mrd-icon-symbol-registry.service';
import * as i0 from "@angular/core";
/**
 * Erzeugt Icon-Kombinationen als SVG-String mit festen Farben, z. B. fuer `iconGroup`/`iconStateMap` des mrd-s-button,
 * wenn sich Icon oder Farbe je Zustand unterscheiden sollen. Sonst ist `<mrd-icon icon="..." outline>` einfacher,
 * weil es die Textfarbe uebernimmt.
 * Die Symbole kommen aus der `MrdIconSymbolRegistryService` (inkl. der aus der Datenbank geladenen);
 * der erzeugte String ändert sich aber nicht mehr, wenn später neue Symbole geladen werden.
 */
export class PredefinedIconsService {
    static GenerateIcon(outer, inner, color, size = 24, innerDirection = 'right') {
        return IconFactoryService.build({
            outer: outer != null ? PredefinedIconsService.symbol(outer, true) : undefined,
            // Ohne Rahmen die groessere Variante, im Rahmen das Rahmen-Symbol; fehlt eine davon, die andere
            inner: inner != null ? PredefinedIconsService.symbol(inner, outer != null) : undefined,
            color: typeof color === 'string' ? color : undefined,
            outerColor: typeof color === 'object' ? color.outer : undefined,
            innerColor: typeof color === 'object' ? color.inner : undefined,
            size,
            innerDirection
        });
    }
    /** Aus der Symbol-Registry; ohne Registry-Instanz (vor dem ersten Inject) direkt aus `IconLib` */
    static symbol(name, mitRahmen) {
        const registry = MrdIconSymbolRegistryService.aktuelleInstanz;
        if (registry) {
            return registry.findeSymbol(name, mitRahmen);
        }
        return mitRahmen ? IconLib.IconMap[name] ?? IconLib.PurMap[name] : IconLib.PurMap[name] ?? IconLib.IconMap[name];
    }
    /** @nocollapse */ static ɵfac = function PredefinedIconsService_Factory(t) { return new (t || PredefinedIconsService)(); };
    /** @nocollapse */ static ɵprov = /** @pureOrBreakMyCode */ i0.ɵɵdefineInjectable({ token: PredefinedIconsService, factory: PredefinedIconsService.ɵfac, providedIn: 'root' });
}
(function () { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(PredefinedIconsService, [{
        type: Injectable,
        args: [{
                providedIn: 'root'
            }]
    }], null, null); })();
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicHJlZGVmaW5lZC1pY29ucy5zZXJ2aWNlLmpzIiwic291cmNlUm9vdCI6IiIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4vLi4vLi4vcHJvamVjdHMvbXJkLWNvcmUtdWkvc3JjL2xpYi9jb21tb24vc2VydmljZS9wcmVkZWZpbmVkLWljb25zLnNlcnZpY2UudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUEsT0FBTyxFQUFFLFVBQVUsRUFBRSxNQUFNLGVBQWUsQ0FBQztBQUMzQyxPQUFPLEVBQWlCLGtCQUFrQixFQUFFLE1BQU0sd0JBQXdCLENBQUM7QUFDM0UsT0FBTyxFQUFFLE9BQU8sRUFBWSxNQUFNLGtCQUFrQixDQUFDO0FBRXJELE9BQU8sRUFBRSw0QkFBNEIsRUFBRSxNQUFNLG9DQUFvQyxDQUFDOztBQUVsRjs7Ozs7O0dBTUc7QUFJSCxNQUFNLE9BQU8sc0JBQXNCO0lBRTFCLE1BQU0sQ0FBQyxZQUFZLENBQUMsS0FBeUIsRUFBRSxLQUF5QixFQUFFLEtBQWtELEVBQUUsT0FBZSxFQUFFLEVBQUUsaUJBQXlDLE9BQU87UUFDdE0sT0FBTyxrQkFBa0IsQ0FBQyxLQUFLLENBQUM7WUFDOUIsS0FBSyxFQUFFLEtBQUssSUFBSSxJQUFJLENBQUMsQ0FBQyxDQUFDLHNCQUFzQixDQUFDLE1BQU0sQ0FBQyxLQUFLLEVBQUUsSUFBSSxDQUFDLENBQUMsQ0FBQyxDQUFDLFNBQVM7WUFDN0UsZ0dBQWdHO1lBQ2hHLEtBQUssRUFBRSxLQUFLLElBQUksSUFBSSxDQUFDLENBQUMsQ0FBQyxzQkFBc0IsQ0FBQyxNQUFNLENBQUMsS0FBSyxFQUFFLEtBQUssSUFBSSxJQUFJLENBQUMsQ0FBQyxDQUFDLENBQUMsU0FBUztZQUN0RixLQUFLLEVBQUUsT0FBTyxLQUFLLEtBQUssUUFBUSxDQUFDLENBQUMsQ0FBQyxLQUFLLENBQUMsQ0FBQyxDQUFDLFNBQVM7WUFDcEQsVUFBVSxFQUFFLE9BQU8sS0FBSyxLQUFLLFFBQVEsQ0FBQyxDQUFDLENBQUMsS0FBSyxDQUFDLEtBQUssQ0FBQyxDQUFDLENBQUMsU0FBUztZQUMvRCxVQUFVLEVBQUUsT0FBTyxLQUFLLEtBQUssUUFBUSxDQUFDLENBQUMsQ0FBQyxLQUFLLENBQUMsS0FBSyxDQUFDLENBQUMsQ0FBQyxTQUFTO1lBQy9ELElBQUk7WUFDSixjQUFjO1NBQ2YsQ0FBQyxDQUFDO0lBQ0wsQ0FBQztJQUVELGtHQUFrRztJQUMxRixNQUFNLENBQUMsTUFBTSxDQUFDLElBQWMsRUFBRSxTQUFrQjtRQUN0RCxNQUFNLFFBQVEsR0FBRyw0QkFBNEIsQ0FBQyxlQUFlLENBQUM7UUFDOUQsSUFBSSxRQUFRLEVBQUU7WUFDWixPQUFPLFFBQVEsQ0FBQyxXQUFXLENBQUMsSUFBSSxFQUFFLFNBQVMsQ0FBQyxDQUFDO1NBQzlDO1FBQ0QsT0FBTyxTQUFTLENBQUMsQ0FBQyxDQUFDLE9BQU8sQ0FBQyxPQUFPLENBQUMsSUFBSSxDQUFDLElBQUksT0FBTyxDQUFDLE1BQU0sQ0FBQyxJQUFJLENBQUMsQ0FBQyxDQUFDLENBQUMsT0FBTyxDQUFDLE1BQU0sQ0FBQyxJQUFJLENBQUMsSUFBSSxPQUFPLENBQUMsT0FBTyxDQUFDLElBQUksQ0FBQyxDQUFDO0lBQ25ILENBQUM7bUdBdEJVLHNCQUFzQjsrRkFBdEIsc0JBQXNCLFdBQXRCLHNCQUFzQixtQkFGckIsTUFBTTs7dUZBRVAsc0JBQXNCO2NBSGxDLFVBQVU7ZUFBQztnQkFDVixVQUFVLEVBQUUsTUFBTTthQUNuQiIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7IEluamVjdGFibGUgfSBmcm9tICdAYW5ndWxhci9jb3JlJztcclxuaW1wb3J0IHsgSWNvbkRpcmVjdGlvbiwgSWNvbkZhY3RvcnlTZXJ2aWNlIH0gZnJvbSAnLi9pY29uLWZhY3Rvcnkuc2VydmljZSc7XHJcbmltcG9ydCB7IEljb25MaWIsIEljb25OYW1lIH0gZnJvbSAnLi4vdXRpbC9pY29uLWxpYic7XHJcbmltcG9ydCB7IE1yZENvbG9yIH0gZnJvbSAnLi4vZW51bS9jb2xvci5lbnVtJztcclxuaW1wb3J0IHsgTXJkSWNvblN5bWJvbFJlZ2lzdHJ5U2VydmljZSB9IGZyb20gJy4vbXJkLWljb24tc3ltYm9sLXJlZ2lzdHJ5LnNlcnZpY2UnO1xyXG5cclxuLyoqXHJcbiAqIEVyemV1Z3QgSWNvbi1Lb21iaW5hdGlvbmVuIGFscyBTVkctU3RyaW5nIG1pdCBmZXN0ZW4gRmFyYmVuLCB6LiBCLiBmdWVyIGBpY29uR3JvdXBgL2BpY29uU3RhdGVNYXBgIGRlcyBtcmQtcy1idXR0b24sXHJcbiAqIHdlbm4gc2ljaCBJY29uIG9kZXIgRmFyYmUgamUgWnVzdGFuZCB1bnRlcnNjaGVpZGVuIHNvbGxlbi4gU29uc3QgaXN0IGA8bXJkLWljb24gaWNvbj1cIi4uLlwiIG91dGxpbmU+YCBlaW5mYWNoZXIsXHJcbiAqIHdlaWwgZXMgZGllIFRleHRmYXJiZSB1ZWJlcm5pbW10LlxyXG4gKiBEaWUgU3ltYm9sZSBrb21tZW4gYXVzIGRlciBgTXJkSWNvblN5bWJvbFJlZ2lzdHJ5U2VydmljZWAgKGlua2wuIGRlciBhdXMgZGVyIERhdGVuYmFuayBnZWxhZGVuZW4pO1xyXG4gKiBkZXIgZXJ6ZXVndGUgU3RyaW5nIMOkbmRlcnQgc2ljaCBhYmVyIG5pY2h0IG1laHIsIHdlbm4gc3DDpHRlciBuZXVlIFN5bWJvbGUgZ2VsYWRlbiB3ZXJkZW4uXHJcbiAqL1xyXG5ASW5qZWN0YWJsZSh7XHJcbiAgcHJvdmlkZWRJbjogJ3Jvb3QnXHJcbn0pXHJcbmV4cG9ydCBjbGFzcyBQcmVkZWZpbmVkSWNvbnNTZXJ2aWNlIHtcclxuXHJcbiAgcHVibGljIHN0YXRpYyBHZW5lcmF0ZUljb24ob3V0ZXI6IEljb25OYW1lfHVuZGVmaW5lZCwgaW5uZXI6IEljb25OYW1lfHVuZGVmaW5lZCwgY29sb3I6IE1yZENvbG9yfHtpbm5lcjogTXJkQ29sb3IsIG91dGVyOiBNcmRDb2xvcn0sIHNpemU6IG51bWJlciA9IDI0LCBpbm5lckRpcmVjdGlvbjogbnVtYmVyIHwgSWNvbkRpcmVjdGlvbiA9ICdyaWdodCcpOiBzdHJpbmcge1xyXG4gICAgcmV0dXJuIEljb25GYWN0b3J5U2VydmljZS5idWlsZCh7XHJcbiAgICAgIG91dGVyOiBvdXRlciAhPSBudWxsID8gUHJlZGVmaW5lZEljb25zU2VydmljZS5zeW1ib2wob3V0ZXIsIHRydWUpIDogdW5kZWZpbmVkLFxyXG4gICAgICAvLyBPaG5lIFJhaG1lbiBkaWUgZ3JvZXNzZXJlIFZhcmlhbnRlLCBpbSBSYWhtZW4gZGFzIFJhaG1lbi1TeW1ib2w7IGZlaGx0IGVpbmUgZGF2b24sIGRpZSBhbmRlcmVcclxuICAgICAgaW5uZXI6IGlubmVyICE9IG51bGwgPyBQcmVkZWZpbmVkSWNvbnNTZXJ2aWNlLnN5bWJvbChpbm5lciwgb3V0ZXIgIT0gbnVsbCkgOiB1bmRlZmluZWQsXHJcbiAgICAgIGNvbG9yOiB0eXBlb2YgY29sb3IgPT09ICdzdHJpbmcnID8gY29sb3IgOiB1bmRlZmluZWQsXHJcbiAgICAgIG91dGVyQ29sb3I6IHR5cGVvZiBjb2xvciA9PT0gJ29iamVjdCcgPyBjb2xvci5vdXRlciA6IHVuZGVmaW5lZCxcclxuICAgICAgaW5uZXJDb2xvcjogdHlwZW9mIGNvbG9yID09PSAnb2JqZWN0JyA/IGNvbG9yLmlubmVyIDogdW5kZWZpbmVkLFxyXG4gICAgICBzaXplLFxyXG4gICAgICBpbm5lckRpcmVjdGlvblxyXG4gICAgfSk7XHJcbiAgfVxyXG5cclxuICAvKiogQXVzIGRlciBTeW1ib2wtUmVnaXN0cnk7IG9obmUgUmVnaXN0cnktSW5zdGFueiAodm9yIGRlbSBlcnN0ZW4gSW5qZWN0KSBkaXJla3QgYXVzIGBJY29uTGliYCAqL1xyXG4gIHByaXZhdGUgc3RhdGljIHN5bWJvbChuYW1lOiBJY29uTmFtZSwgbWl0UmFobWVuOiBib29sZWFuKTogc3RyaW5nIHwgdW5kZWZpbmVkIHtcclxuICAgIGNvbnN0IHJlZ2lzdHJ5ID0gTXJkSWNvblN5bWJvbFJlZ2lzdHJ5U2VydmljZS5ha3R1ZWxsZUluc3Rhbno7XHJcbiAgICBpZiAocmVnaXN0cnkpIHtcclxuICAgICAgcmV0dXJuIHJlZ2lzdHJ5LmZpbmRlU3ltYm9sKG5hbWUsIG1pdFJhaG1lbik7XHJcbiAgICB9XHJcbiAgICByZXR1cm4gbWl0UmFobWVuID8gSWNvbkxpYi5JY29uTWFwW25hbWVdID8/IEljb25MaWIuUHVyTWFwW25hbWVdIDogSWNvbkxpYi5QdXJNYXBbbmFtZV0gPz8gSWNvbkxpYi5JY29uTWFwW25hbWVdO1xyXG4gIH1cclxufVxyXG4iXX0=