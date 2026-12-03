import { ChangeDetectionStrategy, Component, ContentChildren, EventEmitter, Input, Output, TemplateRef, ViewChild } from '@angular/core';
import { Subject } from 'rxjs';
import { MrdMenuItemComponent } from '../mrd-menu-item/mrd-menu-item.component';
import { MRD_MENU } from '../../common/model/mrd-menu.model';
import * as i0 from "@angular/core";
import * as i1 from "@angular/common";
function MrdMenuComponent_ng_template_0_Template(rf, ctx) { if (rf & 1) {
    const _r2 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 0);
    i0.ɵɵlistener("keydown", function MrdMenuComponent_ng_template_0_Template_div_keydown_0_listener($event) { i0.ɵɵrestoreView(_r2); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.tasteGedrueckt($event)); });
    i0.ɵɵprojection(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵproperty("ngClass", ctx_r0.panelClass);
} }
const _c0 = ["*"];
/**
 * Aufklappmenue, das ueber `[mrdMenuTriggerFor]` geoeffnet wird. Der Inhalt erscheint erst beim Oeffnen im Overlay.
 *
 * `<mrd-s-button [mrdMenuTriggerFor]="menu">...</mrd-s-button>`
 * `<mrd-menu #menu="mrdMenu"><button mrd-menu-item icon="download">Exportieren</button></mrd-menu>`
 */
export class MrdMenuComponent {
    panelTemplate;
    eintraege;
    xPosition = 'after';
    yPosition = 'below';
    /** Zusaetzliche CSS-Klasse(n) am Panel, z. B. fuer eine Mindestbreite */
    panelClass;
    opened = new EventEmitter();
    closed = new EventEmitter();
    /** Der Trigger entscheidet ueber das Schliessen, weil ihm das Overlay gehoert */
    schliessenAngefordert = new Subject();
    ngOnDestroy() {
        this.schliessenAngefordert.complete();
    }
    eintragGewaehlt() {
        this.schliessenAngefordert.next('eintrag');
    }
    fokusErsterEintrag() {
        this.aktiveEintraege()[0]?.fokussieren();
    }
    tasteGedrueckt(event) {
        const aktive = this.aktiveEintraege();
        const aktuell = aktive.findIndex((eintrag) => eintrag.hatFokus());
        let ziel;
        switch (event.key) {
            case 'ArrowDown':
                ziel = aktuell < 0 || aktuell === aktive.length - 1 ? 0 : aktuell + 1;
                break;
            case 'ArrowUp':
                ziel = aktuell <= 0 ? aktive.length - 1 : aktuell - 1;
                break;
            case 'Home':
                ziel = 0;
                break;
            case 'End':
                ziel = aktive.length - 1;
                break;
            case 'Tab':
                this.schliessenAngefordert.next('tab');
                return;
            default:
                return;
        }
        event.preventDefault();
        aktive[ziel]?.fokussieren();
    }
    aktiveEintraege() {
        return this.eintraege ? this.eintraege.filter((eintrag) => !eintrag.disabled) : [];
    }
    /** @nocollapse */ static ɵfac = function MrdMenuComponent_Factory(t) { return new (t || MrdMenuComponent)(); };
    /** @nocollapse */ static ɵcmp = /** @pureOrBreakMyCode */ i0.ɵɵdefineComponent({ type: MrdMenuComponent, selectors: [["mrd-menu"]], contentQueries: function MrdMenuComponent_ContentQueries(rf, ctx, dirIndex) { if (rf & 1) {
            i0.ɵɵcontentQuery(dirIndex, MrdMenuItemComponent, 5);
        } if (rf & 2) {
            let _t;
            i0.ɵɵqueryRefresh(_t = i0.ɵɵloadQuery()) && (ctx.eintraege = _t);
        } }, viewQuery: function MrdMenuComponent_Query(rf, ctx) { if (rf & 1) {
            i0.ɵɵviewQuery(TemplateRef, 7);
        } if (rf & 2) {
            let _t;
            i0.ɵɵqueryRefresh(_t = i0.ɵɵloadQuery()) && (ctx.panelTemplate = _t.first);
        } }, inputs: { xPosition: "xPosition", yPosition: "yPosition", panelClass: "panelClass" }, outputs: { opened: "opened", closed: "closed" }, exportAs: ["mrdMenu"], features: [i0.ɵɵProvidersFeature([{ provide: MRD_MENU, useExisting: MrdMenuComponent }])], ngContentSelectors: _c0, decls: 1, vars: 0, consts: [["role", "menu", 1, "mrd-menu-panel", 3, "ngClass", "keydown"]], template: function MrdMenuComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵprojectionDef();
            i0.ɵɵtemplate(0, MrdMenuComponent_ng_template_0_Template, 2, 1, "ng-template");
        } }, dependencies: [i1.NgClass], styles: [".mrd-menu-panel[_ngcontent-%COMP%]{display:flex;flex-direction:column;min-width:180px;max-width:320px;max-height:calc(100vh - 48px);overflow-y:auto;padding:8px 0;background-color:#fff;color:#293d4f;border-radius:8px;box-shadow:0 4px 16px #16222e33;outline:none}"], changeDetection: 0 });
}
(function () { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(MrdMenuComponent, [{
        type: Component,
        args: [{ selector: 'mrd-menu', exportAs: 'mrdMenu', providers: [{ provide: MRD_MENU, useExisting: MrdMenuComponent }], changeDetection: ChangeDetectionStrategy.OnPush, template: "<ng-template>\r\n  <div class=\"mrd-menu-panel\" [ngClass]=\"panelClass\" role=\"menu\" (keydown)=\"tasteGedrueckt($event)\">\r\n    <ng-content></ng-content>\r\n  </div>\r\n</ng-template>\r\n", styles: [".mrd-menu-panel{display:flex;flex-direction:column;min-width:180px;max-width:320px;max-height:calc(100vh - 48px);overflow-y:auto;padding:8px 0;background-color:#fff;color:#293d4f;border-radius:8px;box-shadow:0 4px 16px #16222e33;outline:none}\n"] }]
    }], null, { panelTemplate: [{
            type: ViewChild,
            args: [TemplateRef, { static: true }]
        }], eintraege: [{
            type: ContentChildren,
            args: [MrdMenuItemComponent, { descendants: true }]
        }], xPosition: [{
            type: Input
        }], yPosition: [{
            type: Input
        }], panelClass: [{
            type: Input
        }], opened: [{
            type: Output
        }], closed: [{
            type: Output
        }] }); })();
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibXJkLW1lbnUuY29tcG9uZW50LmpzIiwic291cmNlUm9vdCI6IiIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vcHJvamVjdHMvbXJkLWNvcmUtdWkvc3JjL2xpYi9tb2R1bGVzL21yZC1tZW51L2NvbXBvbmVudHMvbXJkLW1lbnUvbXJkLW1lbnUuY29tcG9uZW50LnRzIiwiLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vcHJvamVjdHMvbXJkLWNvcmUtdWkvc3JjL2xpYi9tb2R1bGVzL21yZC1tZW51L2NvbXBvbmVudHMvbXJkLW1lbnUvbXJkLW1lbnUuY29tcG9uZW50Lmh0bWwiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUEsT0FBTyxFQUFFLHVCQUF1QixFQUFFLFNBQVMsRUFBRSxlQUFlLEVBQUUsWUFBWSxFQUFFLEtBQUssRUFBYSxNQUFNLEVBQWEsV0FBVyxFQUFFLFNBQVMsRUFBRSxNQUFNLGVBQWUsQ0FBQztBQUMvSixPQUFPLEVBQUUsT0FBTyxFQUFFLE1BQU0sTUFBTSxDQUFDO0FBQy9CLE9BQU8sRUFBRSxvQkFBb0IsRUFBRSxNQUFNLDBDQUEwQyxDQUFDO0FBQ2hGLE9BQU8sRUFBRSxRQUFRLEVBQStFLE1BQU0sbUNBQW1DLENBQUM7Ozs7O0lDRnhJLDhCQUFrRztJQUFuQyw0S0FBVyxlQUFBLDZCQUFzQixDQUFBLElBQUM7SUFDL0Ysa0JBQXlCO0lBQzNCLGlCQUFNOzs7SUFGc0IsMkNBQXNCOzs7QURJcEQ7Ozs7O0dBS0c7QUFTSCxNQUFNLE9BQU8sZ0JBQWdCO0lBRW9CLGFBQWEsQ0FBdUI7SUFFaEIsU0FBUyxDQUFrQztJQUU5RixTQUFTLEdBQXFCLE9BQU8sQ0FBQztJQUV0QyxTQUFTLEdBQXFCLE9BQU8sQ0FBQztJQUV0RCx5RUFBeUU7SUFDekQsVUFBVSxDQUFTO0lBRVQsTUFBTSxHQUF1QixJQUFJLFlBQVksRUFBUSxDQUFDO0lBQ3RELE1BQU0sR0FBdUIsSUFBSSxZQUFZLEVBQVEsQ0FBQztJQUVoRixpRkFBaUY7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cmF0ZWd5LCBDb21wb25lbnQsIENvbnRlbnRDaGlsZHJlbiwgRXZlbnRFbWl0dGVyLCBJbnB1dCwgT25EZXN0cm95LCBPdXRwdXQsIFF1ZXJ5TGlzdCwgVGVtcGxhdGVSZWYsIFZpZXdDaGlsZCB9IGZyb20gJ0Bhbmd1bGFyL2NvcmUnO1xyXG5pbXBvcnQgeyBTdWJqZWN0IH0gZnJvbSAncnhqcyc7XHJcbmltcG9ydCB7IE1yZE1lbnVJdGVtQ29tcG9uZW50IH0gZnJvbSAnLi4vbXJkLW1lbnUtaXRlbS9tcmQtbWVudS1pdGVtLmNvbXBvbmVudCc7XHJcbmltcG9ydCB7IE1SRF9NRU5VLCBNcmRNZW51RWx0ZXJudGVpbCwgTXJkTWVudVBvc2l0aW9uWCwgTXJkTWVudVBvc2l0aW9uWSwgTXJkTWVudVNjaGxpZXNzR3J1bmQgfSBmcm9tICcuLi8uLi9jb21tb24vbW9kZWwvbXJkLW1lbnUubW9kZWwnO1xyXG5cclxuLyoqXHJcbiAqIEF1ZmtsYXBwbWVudWUsIGRhcyB1ZWJlciBgW21yZE1lbnVUcmlnZ2VyRm9yXWAgZ2VvZWZmbmV0IHdpcmQuIERlciBJbmhhbHQgZXJzY2hlaW50IGVyc3QgYmVpbSBPZWZmbmVuIGltIE92ZXJsYXkuXHJcbiAqXHJcbiAqIGA8bXJkLXMtYnV0dG9uIFttcmRNZW51VHJpZ2dlckZvcl09XCJtZW51XCI+Li4uPC9tcmQtcy1idXR0b24+YFxyXG4gKiBgPG1yZC1tZW51ICNtZW51PVwibXJkTWVudVwiPjxidXR0b24gbXJkLW1lbnUtaXRlbSBpY29uPVwiZG93bmxvYWRcIj5FeHBvcnRpZXJlbjwvYnV0dG9uPjwvbXJkLW1lbnU+YFxyXG4gKi9cclxuQENvbXBvbmVudCh7XHJcbiAgc2VsZWN0b3I6ICdtcmQtbWVudScsXHJcbiAgdGVtcGxhdGVVcmw6ICcuL21yZC1tZW51LmNvbXBvbmVudC5odG1sJyxcclxuICBzdHlsZVVybHM6IFsnLi9tcmQtbWVudS5jb21wb25lbnQuc2NzcyddLFxyXG4gIGV4cG9ydEFzOiAnbXJkTWVudScsXHJcbiAgcHJvdmlkZXJzOiBbe3Byb3ZpZGU6IE1SRF9NRU5VLCB1c2VFeGlzdGluZzogTXJkTWVudUNvbXBvbmVudH1dLFxyXG4gIGNoYW5nZURldGVjdGlvbjogQ2hhbmdlRGV0ZWN0aW9uU3RyYXRlZ3kuT25QdXNoXHJcbn0pXHJcbmV4cG9ydCBjbGFzcyBNcmRNZW51Q29tcG9uZW50IGltcGxlbWVudHMgTXJkTWVudUVsdGVybnRlaWwsIE9uRGVzdHJveSB7XHJcblxyXG4gIEBWaWV3Q2hpbGQoVGVtcGxhdGVSZWYsIHtzdGF0aWM6IHRydWV9KSBwdWJsaWMgcGFuZWxUZW1wbGF0ZTogVGVtcGxhdGVSZWY8dW5rbm93bj47XHJcblxyXG4gIEBDb250ZW50Q2hpbGRyZW4oTXJkTWVudUl0ZW1Db21wb25lbnQsIHtkZXNjZW5kYW50czogdHJ1ZX0pIHB1YmxpYyBlaW50cmFlZ2U6IFF1ZXJ5TGlzdDxNcmRNZW51SXRlbUNvbXBvbmVudD47XHJcblxyXG4gIEBJbnB1dCgpIHB1YmxpYyB4UG9zaXRpb246IE1yZE1lbnVQb3NpdGlvblggPSAnYWZ0ZXInO1xyXG5cclxuICBASW5wdXQoKSBwdWJsaWMgeVBvc2l0aW9uOiBNcmRNZW51UG9zaXRpb25ZID0gJ2JlbG93JztcclxuXHJcbiAgLyoqIFp1c2FldHpsaWNoZSBDU1MtS2xhc3NlKG4pIGFtIFBhbmVsLCB6LiBCLiBmdWVyIGVpbmUgTWluZGVzdGJyZWl0ZSAqL1xyXG4gIEBJbnB1dCgpIHB1YmxpYyBwYW5lbENsYXNzOiBzdHJpbmc7XHJcblxyXG4gIEBPdXRwdXQoKSBwdWJsaWMgcmVhZG9ubHkgb3BlbmVkOiBFdmVudEVtaXR0ZXI8dm9pZD4gPSBuZXcgRXZlbnRFbWl0dGVyPHZvaWQ+KCk7XHJcbiAgQE91dHB1dCgpIHB1YmxpYyByZWFkb25seSBjbG9zZWQ6IEV2ZW50RW1pdHRlcjx2b2lkPiA9IG5ldyBFdmVudEVtaXR0ZXI8dm9pZD4oKTtcclxuXHJcbiAgLyoqIERlciBUcmlnZ2VyIGVudHNjaGVpZGV0IHVlYmVyIGRhcyBTY2hsaWVzc2VuLCB3ZWlsIGlobSBkYXMgT3ZlcmxheSBnZWhvZXJ0ICovXHJcbiAgcHVibGljIHJlYWRvbmx5IHNjaGxpZXNzZW5BbmdlZm9yZGVydDogU3ViamVjdDxNcmRNZW51U2NobGllc3NHcnVuZD4gPSBuZXcgU3ViamVjdDxNcmRNZW51U2NobGllc3NHcnVuZD4oKTtcclxuXHJcbiAgbmdPbkRlc3Ryb3koKTogdm9pZCB7XHJcbiAgICB0aGlzLnNjaGxpZXNzZW5BbmdlZm9yZGVydC5jb21wbGV0ZSgpO1xyXG4gIH1cclxuXHJcbiAgcHVibGljIGVpbnRyYWdHZXdhZWhsdCgpOiB2b2lkIHtcclxuICAgIHRoaXMuc2NobGllc3NlbkFuZ2Vmb3JkZXJ0Lm5leHQoJ2VpbnRyYWcnKTtcclxuICB9XHJcblxyXG4gIHB1YmxpYyBmb2t1c0Vyc3RlckVpbnRyYWcoKTogdm9pZCB7XHJcbiAgICB0aGlzLmFrdGl2ZUVpbnRyYWVnZSgpWzBdPy5mb2t1c3NpZXJlbigpO1xyXG4gIH1cclxuXHJcbiAgcHVibGljIHRhc3RlR2VkcnVlY2t0KGV2ZW50OiBLZXlib2FyZEV2ZW50KTogdm9pZCB7XHJcbiAgICBjb25zdCBha3RpdmUgPSB0aGlzLmFrdGl2ZUVpbnRyYWVnZSgpO1xyXG4gICAgY29uc3QgYWt0dWVsbCA9IGFrdGl2ZS5maW5kSW5kZXgoKGVpbnRyYWc6IE1yZE1lbnVJdGVtQ29tcG9uZW50KSA9PiBlaW50cmFnLmhhdEZva3VzKCkpO1xyXG4gICAgbGV0IHppZWw6IG51bWJlcjtcclxuICAgIHN3aXRjaCAoZXZlbnQua2V5KSB7XHJcbiAgICAgIGNhc2UgJ0Fycm93RG93bic6XHJcbiAgICAgICAgemllbCA9IGFrdHVlbGwgPCAwIHx8IGFrdHVlbGwgPT09IGFrdGl2ZS5sZW5ndGggLSAxID8gMCA6IGFrdHVlbGwgKyAxO1xyXG4gICAgICAgIGJyZWFrO1xyXG4gICAgICBjYXNlICdBcnJvd1VwJzpcclxuICAgICAgICB6aWVsID0gYWt0dWVsbCA8PSAwID8gYWt0aXZlLmxlbmd0aCAtIDEgOiBha3R1ZWxsIC0gMTtcclxuICAgICAgICBicmVhaztcclxuICAgICAgY2FzZSAnSG9tZSc6XHJcbiAgICAgICAgemllbCA9IDA7XHJcbiAgICAgICAgYnJlYWs7XHJcbiAgICAgIGNhc2UgJ0VuZCc6XHJcbiAgICAgICAgemllbCA9IGFrdGl2ZS5sZW5ndGggLSAxO1xyXG4gICAgICAgIGJyZWFrO1xyXG4gICAgICBjYXNlICdUYWInOlxyXG4gICAgICAgIHRoaXMuc2NobGllc3NlbkFuZ2Vmb3JkZXJ0Lm5leHQoJ3RhYicpO1xyXG4gICAgICAgIHJldHVybjtcclxuICAgICAgZGVmYXVsdDpcclxuICAgICAgICByZXR1cm47XHJcbiAgICB9XHJcbiAgICBldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xyXG4gICAgYWt0aXZlW3ppZWxdPy5mb2t1c3NpZXJlbigpO1xyXG4gIH1cclxuXHJcbiAgcHJpdmF0ZSBha3RpdmVFaW50cmFlZ2UoKTogTXJkTWVudUl0ZW1Db21wb25lbnRbXSB7XHJcbiAgICByZXR1cm4gdGhpcy5laW50cmFlZ2UgPyB0aGlzLmVpbnRyYWVnZS5maWx0ZXIoKGVpbnRyYWc6IE1yZE1lbnVJdGVtQ29tcG9uZW50KSA9PiAhZWludHJhZy5kaXNhYmxlZCkgOiBbXTtcclxuICB9XHJcbn1cclxuIiwiPG5nLXRlbXBsYXRlPlxyXG4gIDxkaXYgY2xhc3M9XCJtcmQtbWVudS1wYW5lbFwiIFtuZ0NsYXNzXT1cInBhbmVsQ2xhc3NcIiByb2xlPVwibWVudVwiIChrZXlkb3duKT1cInRhc3RlR2VkcnVlY2t0KCRldmVudClcIj5cclxuICAgIDxuZy1jb250ZW50PjwvbmctY29udGVudD5cclxuICA8L2Rpdj5cclxuPC9uZy10ZW1wbGF0ZT5cclxuIl19