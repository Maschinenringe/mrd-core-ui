import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output, booleanAttribute } from '@angular/core';
import { Subject } from 'rxjs';
import { colorAttribute } from '../../../../common/transforms/color-transform';
import { sizeAttribute } from '../../../../common/transforms/size-transform';
import { ConfigUtil } from '../../../../common/util/config.util';
import * as i0 from "@angular/core";
const _c0 = ["*"];
export class MrdSidenavComponent {
    elementRef;
    renderer;
    set opened(value) {
        this.geoeffnetSetzen(value, false);
    }
    get opened() {
        return this._opened;
    }
    _opened = false;
    /** Beim Wechsel von mobil auf Desktop automatisch oeffnen, damit die Navigation dort nicht verschwunden bleibt */
    autoOpen = true;
    width;
    maxWidth;
    /** Rahmen rechts, nur in der Desktop-Ansicht */
    borderWidth;
    borderColor;
    openedChange = new EventEmitter();
    /** Informiert den Container ueber Oeffnen und Schliessen */
    zustandGeaendert = new Subject();
    config = ConfigUtil.getConfig();
    mobil = false;
    constructor(elementRef, renderer) {
        this.elementRef = elementRef;
        this.renderer = renderer;
        this.klassenAktualisieren();
    }
    ngOnDestroy() {
        this.zustandGeaendert.complete();
    }
    open() {
        this.geoeffnetSetzen(true, true);
    }
    close() {
        this.geoeffnetSetzen(false, true);
    }
    toggle() {
        this.geoeffnetSetzen(!this._opened, true);
    }
    /** Wird vom Container gesetzt */
    mobilSetzen(mobil) {
        this.mobil = mobil;
        this.klassenAktualisieren();
    }
    geoeffnetSetzen(geoeffnet, ausgeben) {
        geoeffnet = !!geoeffnet;
        if (geoeffnet === this._opened) {
            return;
        }
        this._opened = geoeffnet;
        this.klassenAktualisieren();
        if (ausgeben) {
            this.openedChange.emit(geoeffnet);
        }
        this.zustandGeaendert.next();
    }
    // Direkt am Element statt per Host-Binding, damit der Zustand auch ohne Change Detection des Aufrufers (OnPush) sofort greift
    klassenAktualisieren() {
        const element = this.elementRef.nativeElement;
        if (this._opened) {
            this.renderer.removeClass(element, 'mrd-sidenav-geschlossen');
        }
        else {
            this.renderer.addClass(element, 'mrd-sidenav-geschlossen');
        }
        if (this.mobil) {
            this.renderer.addClass(element, 'mrd-sidenav-mobile');
        }
        else {
            this.renderer.removeClass(element, 'mrd-sidenav-mobile');
        }
    }
    /** @nocollapse */ static ɵfac = function MrdSidenavComponent_Factory(t) { return new (t || MrdSidenavComponent)(i0.ɵɵdirectiveInject(i0.ElementRef), i0.ɵɵdirectiveInject(i0.Renderer2)); };
    /** @nocollapse */ static ɵcmp = /** @pureOrBreakMyCode */ i0.ɵɵdefineComponent({ type: MrdSidenavComponent, selectors: [["mrd-sidenav"]], hostVars: 6, hostBindings: function MrdSidenavComponent_HostBindings(rf, ctx) { if (rf & 2) {
            i0.ɵɵstyleProp("--mrd-sidenav-width", ctx.width || ctx.config.sidenav.width)("--mrd-sidenav-max-width", ctx.maxWidth || ctx.config.sidenav.maxWidth)("--mrd-sidenav-border", ctx.borderWidth ? ctx.borderWidth + " solid " + (ctx.borderColor || "transparent") : "none");
        } }, inputs: { opened: ["opened", "opened", booleanAttribute], autoOpen: ["autoOpen", "autoOpen", booleanAttribute], width: ["width", "width", sizeAttribute], maxWidth: ["maxWidth", "maxWidth", sizeAttribute], borderWidth: ["borderWidth", "borderWidth", sizeAttribute], borderColor: ["borderColor", "borderColor", colorAttribute] }, outputs: { openedChange: "openedChange" }, features: [i0.ɵɵInputTransformsFeature], ngContentSelectors: _c0, decls: 1, vars: 0, template: function MrdSidenavComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵprojectionDef();
            i0.ɵɵprojection(0);
        } }, styles: ["[_nghost-%COMP%]{display:flex;flex-direction:column;flex:0 0 auto;box-sizing:border-box;height:100%;width:var(--mrd-sidenav-width);max-width:var(--mrd-sidenav-max-width);border-right:var(--mrd-sidenav-border);overflow:hidden}.mrd-sidenav-mobile[_nghost-%COMP%]{width:100%;max-width:none;border-right:none}.mrd-sidenav-geschlossen[_nghost-%COMP%]{display:none}"], changeDetection: 0 });
}
(function () { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(MrdSidenavComponent, [{
        type: Component,
        args: [{ selector: 'mrd-sidenav', host: {
                    '[style.--mrd-sidenav-width]': 'width || config.sidenav.width',
                    '[style.--mrd-sidenav-max-width]': 'maxWidth || config.sidenav.maxWidth',
                    '[style.--mrd-sidenav-border]': "borderWidth ? borderWidth + ' solid ' + (borderColor || 'transparent') : 'none'"
                }, changeDetection: ChangeDetectionStrategy.OnPush, template: "<ng-content></ng-content>\r\n", styles: [":host{display:flex;flex-direction:column;flex:0 0 auto;box-sizing:border-box;height:100%;width:var(--mrd-sidenav-width);max-width:var(--mrd-sidenav-max-width);border-right:var(--mrd-sidenav-border);overflow:hidden}:host(.mrd-sidenav-mobile){width:100%;max-width:none;border-right:none}:host(.mrd-sidenav-geschlossen){display:none}\n"] }]
    }], function () { return [{ type: i0.ElementRef }, { type: i0.Renderer2 }]; }, { opened: [{
            type: Input,
            args: [{ transform: booleanAttribute }]
        }], autoOpen: [{
            type: Input,
            args: [{ transform: booleanAttribute }]
        }], width: [{
            type: Input,
            args: [{ transform: sizeAttribute }]
        }], maxWidth: [{
            type: Input,
            args: [{ transform: sizeAttribute }]
        }], borderWidth: [{
            type: Input,
            args: [{ transform: sizeAttribute }]
        }], borderColor: [{
            type: Input,
            args: [{ transform: colorAttribute }]
        }], openedChange: [{
            type: Output
        }] }); })();
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibXJkLXNpZGVuYXYuY29tcG9uZW50LmpzIiwic291cmNlUm9vdCI6IiIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vcHJvamVjdHMvbXJkLWNvcmUtdWkvc3JjL2xpYi9tb2R1bGVzL21yZC1zaWRlbmF2L2NvbXBvbmVudHMvbXJkLXNpZGVuYXYvbXJkLXNpZGVuYXYuY29tcG9uZW50LnRzIiwiLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vcHJvamVjdHMvbXJkLWNvcmUtdWkvc3JjL2xpYi9tb2R1bGVzL21yZC1zaWRlbmF2L2NvbXBvbmVudHMvbXJkLXNpZGVuYXYvbXJkLXNpZGVuYXYuY29tcG9uZW50Lmh0bWwiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUEsT0FBTyxFQUFFLHVCQUF1QixFQUFFLFNBQVMsRUFBYyxZQUFZLEVBQUUsS0FBSyxFQUFhLE1BQU0sRUFBYSxnQkFBZ0IsRUFBRSxNQUFNLGVBQWUsQ0FBQztBQUNwSixPQUFPLEVBQUUsT0FBTyxFQUFFLE1BQU0sTUFBTSxDQUFDO0FBQy9CLE9BQU8sRUFBRSxjQUFjLEVBQUUsTUFBTSwrQ0FBK0MsQ0FBQztBQUMvRSxPQUFPLEVBQUUsYUFBYSxFQUFFLE1BQU0sOENBQThDLENBQUM7QUFFN0UsT0FBTyxFQUFFLFVBQVUsRUFBRSxNQUFNLHFDQUFxQyxDQUFDOzs7QUFhakUsTUFBTSxPQUFPLG1CQUFtQjtJQWdDcEI7SUFDQTtJQS9CVixJQUFpRCxNQUFNLENBQUMsS0FBYztRQUNwRSxJQUFJLENBQUMsZUFBZSxDQUFDLEtBQUssRUFBRSxLQUFLLENBQUMsQ0FBQztJQUNyQyxDQUFDO0lBQ0QsSUFBVyxNQUFNO1FBQ2YsT0FBTyxJQUFJLENBQUMsT0FBTyxDQUFDO0lBQ3RCLENBQUM7SUFDTyxPQUFPLEdBQVksS0FBSyxDQUFDO0lBRWpDLGtIQUFrSDtJQUNyRSxRQUFRLEdBQVksSUFBSSxDQUFDO0lBRTVCLEtBQUssQ0FBUztJQUVkLFFBQVEsQ0FBUztJQUUzRCxnREFBZ0Q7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UUFBUTtrQkFBcEQsS0FBSzttQkFBQyxFQUFDLFNBQVMsRUFBRSxnQkFBZ0IsRUFBQztZQUVNLEtBQUs7a0JBQTlDLEtBQUs7bUJBQUMsRUFBQyxTQUFTLEVBQUUsYUFBYSxFQUFDO1lBRVMsUUFBUTtrQkFBakQsS0FBSzttQkFBQyxFQUFDLFNBQVMsRUFBRSxhQUFhLEVBQUM7WUFHUyxXQUFXO2tCQUFwRCxLQUFLO21CQUFDLEVBQUMsU0FBUyxFQUFFLGFBQWEsRUFBQztZQUVVLFdBQVc7a0JBQXJELEtBQUs7bUJBQUMsRUFBQyxTQUFTLEVBQUUsY0FBYyxFQUFDO1lBRWpCLFlBQVk7a0JBQTVCLE1BQU0iLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgeyBDaGFuZ2VEZXRlY3Rpb25TdHJhdGVneSwgQ29tcG9uZW50LCBFbGVtZW50UmVmLCBFdmVudEVtaXR0ZXIsIElucHV0LCBPbkRlc3Ryb3ksIE91dHB1dCwgUmVuZGVyZXIyLCBib29sZWFuQXR0cmlidXRlIH0gZnJvbSAnQGFuZ3VsYXIvY29yZSc7XHJcbmltcG9ydCB7IFN1YmplY3QgfSBmcm9tICdyeGpzJztcclxuaW1wb3J0IHsgY29sb3JBdHRyaWJ1dGUgfSBmcm9tICcuLi8uLi8uLi8uLi9jb21tb24vdHJhbnNmb3Jtcy9jb2xvci10cmFuc2Zvcm0nO1xyXG5pbXBvcnQgeyBzaXplQXR0cmlidXRlIH0gZnJvbSAnLi4vLi4vLi4vLi4vY29tbW9uL3RyYW5zZm9ybXMvc2l6ZS10cmFuc2Zvcm0nO1xyXG5pbXBvcnQgeyBNcmRDb25maWdNb2RlbCB9IGZyb20gJy4uLy4uLy4uLy4uL2NvbW1vbi9tb2RlbC9jb25maWcubW9kZWwnO1xyXG5pbXBvcnQgeyBDb25maWdVdGlsIH0gZnJvbSAnLi4vLi4vLi4vLi4vY29tbW9uL3V0aWwvY29uZmlnLnV0aWwnO1xyXG5cclxuQENvbXBvbmVudCh7XHJcbiAgc2VsZWN0b3I6ICdtcmQtc2lkZW5hdicsXHJcbiAgdGVtcGxhdGVVcmw6ICcuL21yZC1zaWRlbmF2LmNvbXBvbmVudC5odG1sJyxcclxuICBzdHlsZVVybHM6IFsnLi9tcmQtc2lkZW5hdi5jb21wb25lbnQuc2NzcyddLFxyXG4gIGhvc3Q6IHtcclxuICAgICdbc3R5bGUuLS1tcmQtc2lkZW5hdi13aWR0aF0nOiAnd2lkdGggfHwgY29uZmlnLnNpZGVuYXYud2lkdGgnLFxyXG4gICAgJ1tzdHlsZS4tLW1yZC1zaWRlbmF2LW1heC13aWR0aF0nOiAnbWF4V2lkdGggfHwgY29uZmlnLnNpZGVuYXYubWF4V2lkdGgnLFxyXG4gICAgJ1tzdHlsZS4tLW1yZC1zaWRlbmF2LWJvcmRlcl0nOiBcImJvcmRlcldpZHRoID8gYm9yZGVyV2lkdGggKyAnIHNvbGlkICcgKyAoYm9yZGVyQ29sb3IgfHwgJ3RyYW5zcGFyZW50JykgOiAnbm9uZSdcIlxyXG4gIH0sXHJcbiAgY2hhbmdlRGV0ZWN0aW9uOiBDaGFuZ2VEZXRlY3Rpb25TdHJhdGVneS5PblB1c2hcclxufSlcclxuZXhwb3J0IGNsYXNzIE1yZFNpZGVuYXZDb21wb25lbnQgaW1wbGVtZW50cyBPbkRlc3Ryb3kge1xyXG5cclxuICBASW5wdXQoe3RyYW5zZm9ybTogYm9vbGVhbkF0dHJpYnV0ZX0pIHB1YmxpYyBzZXQgb3BlbmVkKHZhbHVlOiBib29sZWFuKSB7XHJcbiAgICB0aGlzLmdlb2VmZm5ldFNldHplbih2YWx1ZSwgZmFsc2UpO1xyXG4gIH1cclxuICBwdWJsaWMgZ2V0IG9wZW5lZCgpOiBib29sZWFuIHtcclxuICAgIHJldHVybiB0aGlzLl9vcGVuZWQ7XHJcbiAgfVxyXG4gIHByaXZhdGUgX29wZW5lZDogYm9vbGVhbiA9IGZhbHNlO1xyXG5cclxuICAvKiogQmVpbSBXZWNoc2VsIHZvbiBtb2JpbCBhdWYgRGVza3RvcCBhdXRvbWF0aXNjaCBvZWZmbmVuLCBkYW1pdCBkaWUgTmF2aWdhdGlvbiBkb3J0IG5pY2h0IHZlcnNjaHd1bmRlbiBibGVpYnQgKi9cclxuICBASW5wdXQoe3RyYW5zZm9ybTogYm9vbGVhbkF0dHJpYnV0ZX0pIHB1YmxpYyBhdXRvT3BlbjogYm9vbGVhbiA9IHRydWU7XHJcblxyXG4gIEBJbnB1dCh7dHJhbnNmb3JtOiBzaXplQXR0cmlidXRlfSkgcHVibGljIHdpZHRoOiBzdHJpbmc7XHJcblxyXG4gIEBJbnB1dCh7dHJhbnNmb3JtOiBzaXplQXR0cmlidXRlfSkgcHVibGljIG1heFdpZHRoOiBzdHJpbmc7XHJcblxyXG4gIC8qKiBSYWhtZW4gcmVjaHRzLCBudXIgaW4gZGVyIERlc2t0b3AtQW5zaWNodCAqL1xyXG4gIEBJbnB1dCh7dHJhbnNmb3JtOiBzaXplQXR0cmlidXRlfSkgcHVibGljIGJvcmRlcldpZHRoOiBzdHJpbmc7XHJcblxyXG4gIEBJbnB1dCh7dHJhbnNmb3JtOiBjb2xvckF0dHJpYnV0ZX0pIHB1YmxpYyBib3JkZXJDb2xvcjogc3RyaW5nO1xyXG5cclxuICBAT3V0cHV0KCkgcHVibGljIG9wZW5lZENoYW5nZTogRXZlbnRFbWl0dGVyPGJvb2xlYW4+ID0gbmV3IEV2ZW50RW1pdHRlcjxib29sZWFuPigpO1xyXG5cclxuICAvKiogSW5mb3JtaWVydCBkZW4gQ29udGFpbmVyIHVlYmVyIE9lZmZuZW4gdW5kIFNjaGxpZXNzZW4gKi9cclxuICBwdWJsaWMgcmVhZG9ubHkgenVzdGFuZEdlYWVuZGVydDogU3ViamVjdDx2b2lkPiA9IG5ldyBTdWJqZWN0PHZvaWQ+KCk7XHJcblxyXG4gIHB1YmxpYyByZWFkb25seSBjb25maWc6IE1yZENvbmZpZ01vZGVsID0gQ29uZmlnVXRpbC5nZXRDb25maWcoKTtcclxuXHJcbiAgcHJpdmF0ZSBtb2JpbDogYm9vbGVhbiA9IGZhbHNlO1xyXG5cclxuICBjb25zdHJ1Y3RvcihcclxuICAgIHByaXZhdGUgZWxlbWVudFJlZjogRWxlbWVudFJlZjxIVE1MRWxlbWVudD4sXHJcbiAgICBwcml2YXRlIHJlbmRlcmVyOiBSZW5kZXJlcjJcclxuICApIHtcclxuICAgIHRoaXMua2xhc3NlbkFrdHVhbGlzaWVyZW4oKTtcclxuICB9XHJcblxyXG4gIG5nT25EZXN0cm95KCk6IHZvaWQge1xyXG4gICAgdGhpcy56dXN0YW5kR2VhZW5kZXJ0LmNvbXBsZXRlKCk7XHJcbiAgfVxyXG5cclxuICBwdWJsaWMgb3BlbigpOiB2b2lkIHtcclxuICAgIHRoaXMuZ2VvZWZmbmV0U2V0emVuKHRydWUsIHRydWUpO1xyXG4gIH1cclxuXHJcbiAgcHVibGljIGNsb3NlKCk6IHZvaWQge1xyXG4gICAgdGhpcy5nZW9lZmZuZXRTZXR6ZW4oZmFsc2UsIHRydWUpO1xyXG4gIH1cclxuXHJcbiAgcHVibGljIHRvZ2dsZSgpOiB2b2lkIHtcclxuICAgIHRoaXMuZ2VvZWZmbmV0U2V0emVuKCF0aGlzLl9vcGVuZWQsIHRydWUpO1xyXG4gIH1cclxuXHJcbiAgLyoqIFdpcmQgdm9tIENvbnRhaW5lciBnZXNldHp0ICovXHJcbiAgcHVibGljIG1vYmlsU2V0emVuKG1vYmlsOiBib29sZWFuKTogdm9pZCB7XHJcbiAgICB0aGlzLm1vYmlsID0gbW9iaWw7XHJcbiAgICB0aGlzLmtsYXNzZW5Ba3R1YWxpc2llcmVuKCk7XHJcbiAgfVxyXG5cclxuICBwcml2YXRlIGdlb2VmZm5ldFNldHplbihnZW9lZmZuZXQ6IGJvb2xlYW4sIGF1c2dlYmVuOiBib29sZWFuKTogdm9pZCB7XHJcbiAgICBnZW9lZmZuZXQgPSAhIWdlb2VmZm5ldDtcclxuICAgIGlmIChnZW9lZmZuZXQgPT09IHRoaXMuX29wZW5lZCkge1xyXG4gICAgICByZXR1cm47XHJcbiAgICB9XHJcbiAgICB0aGlzLl9vcGVuZWQgPSBnZW9lZmZuZXQ7XHJcbiAgICB0aGlzLmtsYXNzZW5Ba3R1YWxpc2llcmVuKCk7XHJcbiAgICBpZiAoYXVzZ2ViZW4pIHtcclxuICAgICAgdGhpcy5vcGVuZWRDaGFuZ2UuZW1pdChnZW9lZmZuZXQpO1xyXG4gICAgfVxyXG4gICAgdGhpcy56dXN0YW5kR2VhZW5kZXJ0Lm5leHQoKTtcclxuICB9XHJcblxyXG4gIC8vIERpcmVrdCBhbSBFbGVtZW50IHN0YXR0IHBlciBIb3N0LUJpbmRpbmcsIGRhbWl0IGRlciBadXN0YW5kIGF1Y2ggb2huZSBDaGFuZ2UgRGV0ZWN0aW9uIGRlcyBBdWZydWZlcnMgKE9uUHVzaCkgc29mb3J0IGdyZWlmdFxyXG4gIHByaXZhdGUga2xhc3NlbkFrdHVhbGlzaWVyZW4oKTogdm9pZCB7XHJcbiAgICBjb25zdCBlbGVtZW50ID0gdGhpcy5lbGVtZW50UmVmLm5hdGl2ZUVsZW1lbnQ7XHJcbiAgICBpZiAodGhpcy5fb3BlbmVkKSB7XHJcbiAgICAgIHRoaXMucmVuZGVyZXIucmVtb3ZlQ2xhc3MoZWxlbWVudCwgJ21yZC1zaWRlbmF2LWdlc2NobG9zc2VuJyk7XHJcbiAgICB9IGVsc2Uge1xyXG4gICAgICB0aGlzLnJlbmRlcmVyLmFkZENsYXNzKGVsZW1lbnQsICdtcmQtc2lkZW5hdi1nZXNjaGxvc3NlbicpO1xyXG4gICAgfVxyXG4gICAgaWYgKHRoaXMubW9iaWwpIHtcclxuICAgICAgdGhpcy5yZW5kZXJlci5hZGRDbGFzcyhlbGVtZW50LCAnbXJkLXNpZGVuYXYtbW9iaWxlJyk7XHJcbiAgICB9IGVsc2Uge1xyXG4gICAgICB0aGlzLnJlbmRlcmVyLnJlbW92ZUNsYXNzKGVsZW1lbnQsICdtcmQtc2lkZW5hdi1tb2JpbGUnKTtcclxuICAgIH1cclxuICB9XHJcbn1cclxuIiwiPG5nLWNvbnRlbnQ+PC9uZy1jb250ZW50PlxyXG4iXX0=