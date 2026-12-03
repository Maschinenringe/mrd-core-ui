import { Directive, Input } from '@angular/core';
import * as i0 from "@angular/core";
/**
 * Inhalt einer Option im `mrd-select` mit `virtualScroll`; ohne Template wird das Label angezeigt:
 * `<ng-template mrdSelectOption let-item>{{item.bezeichnung}} ({{item.nummer}})</ng-template>`
 */
export class MrdSelectOptionTemplateDirective {
    templateRef;
    /** Nur fuer die Typisierung des Template-Kontexts: `[mrdSelectOption]="items"` */
    mrdSelectOption;
    constructor(templateRef) {
        this.templateRef = templateRef;
    }
    static ngTemplateContextGuard(dir, ctx) {
        return true;
    }
    /** @nocollapse */ static ɵfac = function MrdSelectOptionTemplateDirective_Factory(t) { return new (t || MrdSelectOptionTemplateDirective)(i0.ɵɵdirectiveInject(i0.TemplateRef)); };
    /** @nocollapse */ static ɵdir = /** @pureOrBreakMyCode */ i0.ɵɵdefineDirective({ type: MrdSelectOptionTemplateDirective, selectors: [["ng-template", "mrdSelectOption", ""]], inputs: { mrdSelectOption: "mrdSelectOption" } });
}
(function () { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(MrdSelectOptionTemplateDirective, [{
        type: Directive,
        args: [{
                selector: 'ng-template[mrdSelectOption]'
            }]
    }], function () { return [{ type: i0.TemplateRef }]; }, { mrdSelectOption: [{
            type: Input
        }] }); })();
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibXJkLXNlbGVjdC1vcHRpb24tdGVtcGxhdGUuZGlyZWN0aXZlLmpzIiwic291cmNlUm9vdCI6IiIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vcHJvamVjdHMvbXJkLWNvcmUtdWkvc3JjL2xpYi9tb2R1bGVzL21yZC1mb3JtLWZpZWxkL2NvbW1vbi9kaXJlY3RpdmUvbXJkLXNlbGVjdC1vcHRpb24tdGVtcGxhdGUuZGlyZWN0aXZlLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBLE9BQU8sRUFBRSxTQUFTLEVBQUUsS0FBSyxFQUFlLE1BQU0sZUFBZSxDQUFDOztBQUc5RDs7O0dBR0c7QUFJSCxNQUFNLE9BQU8sZ0NBQWdDO0lBS3hCO0lBSG5CLGtGQUFrRjtJQUN6RSxlQUFlLENBQVc7SUFFbkMsWUFBbUIsV0FBd0Q7UUFBeEQsZ0JBQVcsR0FBWCxXQUFXLENBQTZDO0lBQUcsQ0FBQztJQUUvRSxNQUFNLENBQUMsc0JBQXNCLENBQUksR0FBd0MsRUFBRSxHQUFZO1FBQ3JGLE9BQU8sSUFBSSxDQUFDO0lBQ2QsQ0FBQzs2R0FUVSxnQ0FBZ0M7NEZBQWhDLGdDQUFnQzs7dUZBQWhDLGdDQUFnQztjQUg1QyxTQUFTO2VBQUM7Z0JBQ1QsUUFBUSxFQUFFLDhCQUE4QjthQUN6Qzs4REFJVSxlQUFlO2tCQUF2QixLQUFLIiwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHsgRGlyZWN0aXZlLCBJbnB1dCwgVGVtcGxhdGVSZWYgfSBmcm9tICdAYW5ndWxhci9jb3JlJztcclxuaW1wb3J0IHsgTXJkVmlydHVhbFNjcm9sbEl0ZW1Db250ZXh0IH0gZnJvbSAnLi4vLi4vLi4vbXJkLXZpcnR1YWwtc2Nyb2xsL2NvbW1vbi9tb2RlbC9tcmQtdmlydHVhbC1zY3JvbGwubW9kZWwnO1xyXG5cclxuLyoqXHJcbiAqIEluaGFsdCBlaW5lciBPcHRpb24gaW0gYG1yZC1zZWxlY3RgIG1pdCBgdmlydHVhbFNjcm9sbGA7IG9obmUgVGVtcGxhdGUgd2lyZCBkYXMgTGFiZWwgYW5nZXplaWd0OlxyXG4gKiBgPG5nLXRlbXBsYXRlIG1yZFNlbGVjdE9wdGlvbiBsZXQtaXRlbT57e2l0ZW0uYmV6ZWljaG51bmd9fSAoe3tpdGVtLm51bW1lcn19KTwvbmctdGVtcGxhdGU+YFxyXG4gKi9cclxuQERpcmVjdGl2ZSh7XHJcbiAgc2VsZWN0b3I6ICduZy10ZW1wbGF0ZVttcmRTZWxlY3RPcHRpb25dJ1xyXG59KVxyXG5leHBvcnQgY2xhc3MgTXJkU2VsZWN0T3B0aW9uVGVtcGxhdGVEaXJlY3RpdmU8VCA9IGFueT4ge1xyXG5cclxuICAvKiogTnVyIGZ1ZXIgZGllIFR5cGlzaWVydW5nIGRlcyBUZW1wbGF0ZS1Lb250ZXh0czogYFttcmRTZWxlY3RPcHRpb25dPVwiaXRlbXNcImAgKi9cclxuICBASW5wdXQoKSBtcmRTZWxlY3RPcHRpb246IFRbXSB8ICcnO1xyXG5cclxuICBjb25zdHJ1Y3RvcihwdWJsaWMgdGVtcGxhdGVSZWY6IFRlbXBsYXRlUmVmPE1yZFZpcnR1YWxTY3JvbGxJdGVtQ29udGV4dDxUPj4pIHt9XHJcblxyXG4gIHN0YXRpYyBuZ1RlbXBsYXRlQ29udGV4dEd1YXJkPFQ+KGRpcjogTXJkU2VsZWN0T3B0aW9uVGVtcGxhdGVEaXJlY3RpdmU8VD4sIGN0eDogdW5rbm93bik6IGN0eCBpcyBNcmRWaXJ0dWFsU2Nyb2xsSXRlbUNvbnRleHQ8VD4ge1xyXG4gICAgcmV0dXJuIHRydWU7XHJcbiAgfVxyXG59XHJcbiJdfQ==