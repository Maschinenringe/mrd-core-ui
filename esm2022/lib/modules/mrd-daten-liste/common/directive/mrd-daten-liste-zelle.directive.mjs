import { Directive, Input } from '@angular/core';
import * as i0 from "@angular/core";
/**
 * Eigene Darstellung einer Spalte, z. B. ein Favoriten-Stern:
 * `<ng-template mrdDatenListeZelle="favorit" let-eintrag let-ausgewaehlt="ausgewaehlt">...</ng-template>`
 */
export class MrdDatenListeZelleDirective {
    templateRef;
    /** `schluessel` der Spalte */
    schluessel;
    constructor(templateRef) {
        this.templateRef = templateRef;
    }
    static ngTemplateContextGuard(dir, ctx) {
        return true;
    }
    /** @nocollapse */ static ɵfac = function MrdDatenListeZelleDirective_Factory(t) { return new (t || MrdDatenListeZelleDirective)(i0.ɵɵdirectiveInject(i0.TemplateRef)); };
    /** @nocollapse */ static ɵdir = /** @pureOrBreakMyCode */ i0.ɵɵdefineDirective({ type: MrdDatenListeZelleDirective, selectors: [["ng-template", "mrdDatenListeZelle", ""]], inputs: { schluessel: ["mrdDatenListeZelle", "schluessel"] } });
}
(function () { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(MrdDatenListeZelleDirective, [{
        type: Directive,
        args: [{
                selector: 'ng-template[mrdDatenListeZelle]'
            }]
    }], function () { return [{ type: i0.TemplateRef }]; }, { schluessel: [{
            type: Input,
            args: [{ alias: 'mrdDatenListeZelle', required: true }]
        }] }); })();
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibXJkLWRhdGVuLWxpc3RlLXplbGxlLmRpcmVjdGl2ZS5qcyIsInNvdXJjZVJvb3QiOiIiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uL3Byb2plY3RzL21yZC1jb3JlLXVpL3NyYy9saWIvbW9kdWxlcy9tcmQtZGF0ZW4tbGlzdGUvY29tbW9uL2RpcmVjdGl2ZS9tcmQtZGF0ZW4tbGlzdGUtemVsbGUuZGlyZWN0aXZlLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBLE9BQU8sRUFBRSxTQUFTLEVBQUUsS0FBSyxFQUFlLE1BQU0sZUFBZSxDQUFDOztBQUc5RDs7O0dBR0c7QUFJSCxNQUFNLE9BQU8sMkJBQTJCO0lBS25CO0lBSG5CLDhCQUE4QjtJQUMrQixVQUFVLENBQVM7SUFFaEYsWUFBbUIsV0FBc0Q7UUFBdEQsZ0JBQVcsR0FBWCxXQUFXLENBQTJDO0lBQUcsQ0FBQztJQUU3RSxNQUFNLENBQUMsc0JBQXNCLENBQUksR0FBbUMsRUFBRSxHQUFZO1FBQ2hGLE9BQU8sSUFBSSxDQUFDO0lBQ2QsQ0FBQzt3R0FUVSwyQkFBMkI7NEZBQTNCLDJCQUEyQjs7dUZBQTNCLDJCQUEyQjtjQUh2QyxTQUFTO2VBQUM7Z0JBQ1QsUUFBUSxFQUFFLGlDQUFpQzthQUM1Qzs4REFJOEQsVUFBVTtrQkFBdEUsS0FBSzttQkFBQyxFQUFDLEtBQUssRUFBRSxvQkFBb0IsRUFBRSxRQUFRLEVBQUUsSUFBSSxFQUFDIiwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHsgRGlyZWN0aXZlLCBJbnB1dCwgVGVtcGxhdGVSZWYgfSBmcm9tICdAYW5ndWxhci9jb3JlJztcclxuaW1wb3J0IHsgTXJkRGF0ZW5MaXN0ZVplbGxlS29udGV4dCB9IGZyb20gJy4uL21vZGVsL21yZC1kYXRlbi1saXN0ZS5tb2RlbCc7XHJcblxyXG4vKipcclxuICogRWlnZW5lIERhcnN0ZWxsdW5nIGVpbmVyIFNwYWx0ZSwgei4gQi4gZWluIEZhdm9yaXRlbi1TdGVybjpcclxuICogYDxuZy10ZW1wbGF0ZSBtcmREYXRlbkxpc3RlWmVsbGU9XCJmYXZvcml0XCIgbGV0LWVpbnRyYWcgbGV0LWF1c2dld2FlaGx0PVwiYXVzZ2V3YWVobHRcIj4uLi48L25nLXRlbXBsYXRlPmBcclxuICovXHJcbkBEaXJlY3RpdmUoe1xyXG4gIHNlbGVjdG9yOiAnbmctdGVtcGxhdGVbbXJkRGF0ZW5MaXN0ZVplbGxlXSdcclxufSlcclxuZXhwb3J0IGNsYXNzIE1yZERhdGVuTGlzdGVaZWxsZURpcmVjdGl2ZTxUID0gYW55PiB7XHJcblxyXG4gIC8qKiBgc2NobHVlc3NlbGAgZGVyIFNwYWx0ZSAqL1xyXG4gIEBJbnB1dCh7YWxpYXM6ICdtcmREYXRlbkxpc3RlWmVsbGUnLCByZXF1aXJlZDogdHJ1ZX0pIHB1YmxpYyBzY2hsdWVzc2VsOiBzdHJpbmc7XHJcblxyXG4gIGNvbnN0cnVjdG9yKHB1YmxpYyB0ZW1wbGF0ZVJlZjogVGVtcGxhdGVSZWY8TXJkRGF0ZW5MaXN0ZVplbGxlS29udGV4dDxUPj4pIHt9XHJcblxyXG4gIHN0YXRpYyBuZ1RlbXBsYXRlQ29udGV4dEd1YXJkPFQ+KGRpcjogTXJkRGF0ZW5MaXN0ZVplbGxlRGlyZWN0aXZlPFQ+LCBjdHg6IHVua25vd24pOiBjdHggaXMgTXJkRGF0ZW5MaXN0ZVplbGxlS29udGV4dDxUPiB7XHJcbiAgICByZXR1cm4gdHJ1ZTtcclxuICB9XHJcbn1cclxuIl19