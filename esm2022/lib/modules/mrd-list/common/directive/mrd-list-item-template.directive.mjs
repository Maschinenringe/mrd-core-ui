import { Directive, Input } from '@angular/core';
import * as i0 from "@angular/core";
/**
 * Zeilen-Template einer `mrd-list` mit `virtualScroll`:
 * `<ng-template mrdListItem let-item let-i="index"><mrd-list-item>...</mrd-list-item></ng-template>`
 */
export class MrdListItemTemplateDirective {
    templateRef;
    /** Nur fuer die Typisierung des Template-Kontexts: `[mrdListItem]="items"` */
    mrdListItem;
    constructor(templateRef) {
        this.templateRef = templateRef;
    }
    static ngTemplateContextGuard(dir, ctx) {
        return true;
    }
    /** @nocollapse */ static ɵfac = function MrdListItemTemplateDirective_Factory(t) { return new (t || MrdListItemTemplateDirective)(i0.ɵɵdirectiveInject(i0.TemplateRef)); };
    /** @nocollapse */ static ɵdir = /** @pureOrBreakMyCode */ i0.ɵɵdefineDirective({ type: MrdListItemTemplateDirective, selectors: [["ng-template", "mrdListItem", ""]], inputs: { mrdListItem: "mrdListItem" } });
}
(function () { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(MrdListItemTemplateDirective, [{
        type: Directive,
        args: [{
                selector: 'ng-template[mrdListItem]'
            }]
    }], function () { return [{ type: i0.TemplateRef }]; }, { mrdListItem: [{
            type: Input
        }] }); })();
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibXJkLWxpc3QtaXRlbS10ZW1wbGF0ZS5kaXJlY3RpdmUuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9wcm9qZWN0cy9tcmQtY29yZS11aS9zcmMvbGliL21vZHVsZXMvbXJkLWxpc3QvY29tbW9uL2RpcmVjdGl2ZS9tcmQtbGlzdC1pdGVtLXRlbXBsYXRlLmRpcmVjdGl2ZS50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQSxPQUFPLEVBQUUsU0FBUyxFQUFFLEtBQUssRUFBZSxNQUFNLGVBQWUsQ0FBQzs7QUFHOUQ7OztHQUdHO0FBSUgsTUFBTSxPQUFPLDRCQUE0QjtJQUtwQjtJQUhuQiw4RUFBOEU7SUFDckUsV0FBVyxDQUFXO0lBRS9CLFlBQW1CLFdBQXdEO1FBQXhELGdCQUFXLEdBQVgsV0FBVyxDQUE2QztJQUFHLENBQUM7SUFFL0UsTUFBTSxDQUFDLHNCQUFzQixDQUFJLEdBQW9DLEVBQUUsR0FBWTtRQUNqRixPQUFPLElBQUksQ0FBQztJQUNkLENBQUM7eUdBVFUsNEJBQTRCOzRGQUE1Qiw0QkFBNEI7O3VGQUE1Qiw0QkFBNEI7Y0FIeEMsU0FBUztlQUFDO2dCQUNULFFBQVEsRUFBRSwwQkFBMEI7YUFDckM7OERBSVUsV0FBVztrQkFBbkIsS0FBSyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7IERpcmVjdGl2ZSwgSW5wdXQsIFRlbXBsYXRlUmVmIH0gZnJvbSAnQGFuZ3VsYXIvY29yZSc7XHJcbmltcG9ydCB7IE1yZFZpcnR1YWxTY3JvbGxJdGVtQ29udGV4dCB9IGZyb20gJy4uLy4uLy4uL21yZC12aXJ0dWFsLXNjcm9sbC9jb21tb24vbW9kZWwvbXJkLXZpcnR1YWwtc2Nyb2xsLm1vZGVsJztcclxuXHJcbi8qKlxyXG4gKiBaZWlsZW4tVGVtcGxhdGUgZWluZXIgYG1yZC1saXN0YCBtaXQgYHZpcnR1YWxTY3JvbGxgOlxyXG4gKiBgPG5nLXRlbXBsYXRlIG1yZExpc3RJdGVtIGxldC1pdGVtIGxldC1pPVwiaW5kZXhcIj48bXJkLWxpc3QtaXRlbT4uLi48L21yZC1saXN0LWl0ZW0+PC9uZy10ZW1wbGF0ZT5gXHJcbiAqL1xyXG5ARGlyZWN0aXZlKHtcclxuICBzZWxlY3RvcjogJ25nLXRlbXBsYXRlW21yZExpc3RJdGVtXSdcclxufSlcclxuZXhwb3J0IGNsYXNzIE1yZExpc3RJdGVtVGVtcGxhdGVEaXJlY3RpdmU8VCA9IGFueT4ge1xyXG5cclxuICAvKiogTnVyIGZ1ZXIgZGllIFR5cGlzaWVydW5nIGRlcyBUZW1wbGF0ZS1Lb250ZXh0czogYFttcmRMaXN0SXRlbV09XCJpdGVtc1wiYCAqL1xyXG4gIEBJbnB1dCgpIG1yZExpc3RJdGVtOiBUW10gfCAnJztcclxuXHJcbiAgY29uc3RydWN0b3IocHVibGljIHRlbXBsYXRlUmVmOiBUZW1wbGF0ZVJlZjxNcmRWaXJ0dWFsU2Nyb2xsSXRlbUNvbnRleHQ8VD4+KSB7fVxyXG5cclxuICBzdGF0aWMgbmdUZW1wbGF0ZUNvbnRleHRHdWFyZDxUPihkaXI6IE1yZExpc3RJdGVtVGVtcGxhdGVEaXJlY3RpdmU8VD4sIGN0eDogdW5rbm93bik6IGN0eCBpcyBNcmRWaXJ0dWFsU2Nyb2xsSXRlbUNvbnRleHQ8VD4ge1xyXG4gICAgcmV0dXJuIHRydWU7XHJcbiAgfVxyXG59XHJcbiJdfQ==