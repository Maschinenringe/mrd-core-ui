import { Directive } from '@angular/core';
import * as i0 from "@angular/core";
/**
 * Inhalt eines Panels, der erst beim ersten Aufklappen erzeugt wird (danach bleibt er bestehen):
 * `<ng-template mrdExpansionPanelContent>...</ng-template>`
 */
export class MrdExpansionPanelContentDirective {
    templateRef;
    constructor(templateRef) {
        this.templateRef = templateRef;
    }
    /** @nocollapse */ static ɵfac = function MrdExpansionPanelContentDirective_Factory(t) { return new (t || MrdExpansionPanelContentDirective)(i0.ɵɵdirectiveInject(i0.TemplateRef)); };
    /** @nocollapse */ static ɵdir = /** @pureOrBreakMyCode */ i0.ɵɵdefineDirective({ type: MrdExpansionPanelContentDirective, selectors: [["ng-template", "mrdExpansionPanelContent", ""]] });
}
(function () { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(MrdExpansionPanelContentDirective, [{
        type: Directive,
        args: [{
                selector: 'ng-template[mrdExpansionPanelContent]'
            }]
    }], function () { return [{ type: i0.TemplateRef }]; }, null); })();
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibXJkLWV4cGFuc2lvbi1wYW5lbC1jb250ZW50LmRpcmVjdGl2ZS5qcyIsInNvdXJjZVJvb3QiOiIiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uL3Byb2plY3RzL21yZC1jb3JlLXVpL3NyYy9saWIvbW9kdWxlcy9tcmQtZXhwYW5zaW9uL2NvbW1vbi9kaXJlY3RpdmUvbXJkLWV4cGFuc2lvbi1wYW5lbC1jb250ZW50LmRpcmVjdGl2ZS50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQSxPQUFPLEVBQUUsU0FBUyxFQUFlLE1BQU0sZUFBZSxDQUFDOztBQUV2RDs7O0dBR0c7QUFJSCxNQUFNLE9BQU8saUNBQWlDO0lBQ3pCO0lBQW5CLFlBQW1CLFdBQWlDO1FBQWpDLGdCQUFXLEdBQVgsV0FBVyxDQUFzQjtJQUFJLENBQUM7OEdBRDlDLGlDQUFpQzs0RkFBakMsaUNBQWlDOzt1RkFBakMsaUNBQWlDO2NBSDdDLFNBQVM7ZUFBQztnQkFDVCxRQUFRLEVBQUUsdUNBQXVDO2FBQ2xEIiwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHsgRGlyZWN0aXZlLCBUZW1wbGF0ZVJlZiB9IGZyb20gJ0Bhbmd1bGFyL2NvcmUnO1xyXG5cclxuLyoqXHJcbiAqIEluaGFsdCBlaW5lcyBQYW5lbHMsIGRlciBlcnN0IGJlaW0gZXJzdGVuIEF1ZmtsYXBwZW4gZXJ6ZXVndCB3aXJkIChkYW5hY2ggYmxlaWJ0IGVyIGJlc3RlaGVuKTpcclxuICogYDxuZy10ZW1wbGF0ZSBtcmRFeHBhbnNpb25QYW5lbENvbnRlbnQ+Li4uPC9uZy10ZW1wbGF0ZT5gXHJcbiAqL1xyXG5ARGlyZWN0aXZlKHtcclxuICBzZWxlY3RvcjogJ25nLXRlbXBsYXRlW21yZEV4cGFuc2lvblBhbmVsQ29udGVudF0nXHJcbn0pXHJcbmV4cG9ydCBjbGFzcyBNcmRFeHBhbnNpb25QYW5lbENvbnRlbnREaXJlY3RpdmUge1xyXG4gIGNvbnN0cnVjdG9yKHB1YmxpYyB0ZW1wbGF0ZVJlZjogVGVtcGxhdGVSZWY8dW5rbm93bj4pIHsgfVxyXG59XHJcbiJdfQ==