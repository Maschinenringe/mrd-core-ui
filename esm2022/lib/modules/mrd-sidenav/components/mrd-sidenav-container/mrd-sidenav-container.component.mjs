import { ChangeDetectionStrategy, Component, ContentChild, EventEmitter, Input, Output, numberAttribute } from '@angular/core';
import { ConfigUtil } from '../../../../common/util/config.util';
import { MrdSidenavComponent } from '../mrd-sidenav/mrd-sidenav.component';
import { MrdSidenavContentComponent } from '../mrd-sidenav-content/mrd-sidenav-content.component';
import * as i0 from "@angular/core";
const _c0 = [[["mrd-sidenav"]], [["mrd-sidenav-content"]]];
const _c1 = ["mrd-sidenav", "mrd-sidenav-content"];
/**
 * Seitenlayout aus `mrd-sidenav` (links) und `mrd-sidenav-content`.
 * Unterhalb von `breakpoint` ist die Ansicht mobil: die Sidenav nimmt die volle Breite ein und verdeckt den Inhalt, solange sie geoeffnet ist.
 */
export class MrdSidenavContainerComponent {
    cdr;
    sidenav;
    content;
    /** Fensterbreite in px, ab der die Desktop-Ansicht gilt (Standard wie Tailwind `lg`) */
    set breakpoint(value) {
        this._breakpoint = value > 0 ? value : ConfigUtil.getConfig().sidenav.breakpoint;
        if (this.initialisiert) {
            // Nicht waehrend der Change Detection des Aufrufers, weil dabei openedChange/mobileChange ausgegeben werden koennen
            Promise.resolve().then(() => this.mediaQueryEinrichten(false));
        }
    }
    get breakpoint() {
        return this._breakpoint;
    }
    _breakpoint = ConfigUtil.getConfig().sidenav.breakpoint;
    /** Wird beim Start und bei jedem Wechsel zwischen mobiler und Desktop-Ansicht ausgegeben */
    mobileChange = new EventEmitter();
    mobile = false;
    initialisiert = false;
    mediaQuery;
    sidenavSubscription;
    mediaQueryListener = (event) => this.mobilSetzen(event.matches, false);
    constructor(cdr) {
        this.cdr = cdr;
    }
    ngAfterContentInit() {
        this.initialisiert = true;
        this.sidenavSubscription = this.sidenav?.zustandGeaendert.subscribe(() => this.zustandAnwenden());
        this.mediaQueryEinrichten(true);
    }
    ngOnDestroy() {
        this.mediaQueryEntfernen();
        this.sidenavSubscription?.unsubscribe();
    }
    mediaQueryEinrichten(initial) {
        this.mediaQueryEntfernen();
        if (typeof window === 'undefined' || !window.matchMedia) {
            this.zustandAnwenden();
            return;
        }
        // -0.02px wie bei Tailwind/Bootstrap, damit sich mobil und Desktop genau am Breakpoint nicht ueberschneiden
        this.mediaQuery = window.matchMedia(`(max-width: ${this._breakpoint - 0.02}px)`);
        this.mediaQuery.addEventListener('change', this.mediaQueryListener);
        this.mobilSetzen(this.mediaQuery.matches, initial);
    }
    mediaQueryEntfernen() {
        this.mediaQuery?.removeEventListener('change', this.mediaQueryListener);
        this.mediaQuery = null;
    }
    mobilSetzen(mobil, initial) {
        if (!initial && mobil === this.mobile) {
            return;
        }
        const warMobil = this.mobile;
        this.mobile = mobil;
        if (!initial && warMobil && !mobil && this.sidenav?.autoOpen) {
            this.sidenav.open();
        }
        this.zustandAnwenden();
        this.cdr.markForCheck();
        if (initial) {
            // Nicht synchron waehrend der Change Detection des Aufrufers ausgeben
            Promise.resolve().then(() => this.mobileChange.emit(this.mobile));
        }
        else {
            this.mobileChange.emit(this.mobile);
        }
    }
    zustandAnwenden() {
        this.sidenav?.mobilSetzen(this.mobile);
        this.content?.verborgenSetzen(this.mobile && !!this.sidenav?.opened);
    }
    /** @nocollapse */ static ɵfac = function MrdSidenavContainerComponent_Factory(t) { return new (t || MrdSidenavContainerComponent)(i0.ɵɵdirectiveInject(i0.ChangeDetectorRef)); };
    /** @nocollapse */ static ɵcmp = /** @pureOrBreakMyCode */ i0.ɵɵdefineComponent({ type: MrdSidenavContainerComponent, selectors: [["mrd-sidenav-container"]], contentQueries: function MrdSidenavContainerComponent_ContentQueries(rf, ctx, dirIndex) { if (rf & 1) {
            i0.ɵɵcontentQuery(dirIndex, MrdSidenavComponent, 4);
            i0.ɵɵcontentQuery(dirIndex, MrdSidenavContentComponent, 4);
        } if (rf & 2) {
            let _t;
            i0.ɵɵqueryRefresh(_t = i0.ɵɵloadQuery()) && (ctx.sidenav = _t.first);
            i0.ɵɵqueryRefresh(_t = i0.ɵɵloadQuery()) && (ctx.content = _t.first);
        } }, hostVars: 2, hostBindings: function MrdSidenavContainerComponent_HostBindings(rf, ctx) { if (rf & 2) {
            i0.ɵɵclassProp("mrd-sidenav-container-mobile", ctx.mobile);
        } }, inputs: { breakpoint: ["breakpoint", "breakpoint", numberAttribute] }, outputs: { mobileChange: "mobileChange" }, features: [i0.ɵɵInputTransformsFeature], ngContentSelectors: _c1, decls: 2, vars: 0, template: function MrdSidenavContainerComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵprojectionDef(_c0);
            i0.ɵɵprojection(0);
            i0.ɵɵprojection(1, 1);
        } }, styles: ["[_nghost-%COMP%]{display:flex;flex-direction:row;box-sizing:border-box;position:relative;width:100%;height:100%;overflow:hidden}"], changeDetection: 0 });
}
(function () { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(MrdSidenavContainerComponent, [{
        type: Component,
        args: [{ selector: 'mrd-sidenav-container', host: {
                    '[class.mrd-sidenav-container-mobile]': 'mobile'
                }, changeDetection: ChangeDetectionStrategy.OnPush, template: "<ng-content select=\"mrd-sidenav\"></ng-content>\r\n<ng-content select=\"mrd-sidenav-content\"></ng-content>\r\n", styles: [":host{display:flex;flex-direction:row;box-sizing:border-box;position:relative;width:100%;height:100%;overflow:hidden}\n"] }]
    }], function () { return [{ type: i0.ChangeDetectorRef }]; }, { sidenav: [{
            type: ContentChild,
            args: [MrdSidenavComponent, { descendants: false }]
        }], content: [{
            type: ContentChild,
            args: [MrdSidenavContentComponent, { descendants: false }]
        }], breakpoint: [{
            type: Input,
            args: [{ transform: numberAttribute }]
        }], mobileChange: [{
            type: Output
        }] }); })();
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibXJkLXNpZGVuYXYtY29udGFpbmVyLmNvbXBvbmVudC5qcyIsInNvdXJjZVJvb3QiOiIiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uL3Byb2plY3RzL21yZC1jb3JlLXVpL3NyYy9saWIvbW9kdWxlcy9tcmQtc2lkZW5hdi9jb21wb25lbnRzL21yZC1zaWRlbmF2LWNvbnRhaW5lci9tcmQtc2lkZW5hdi1jb250YWluZXIuY29tcG9uZW50LnRzIiwiLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vcHJvamVjdHMvbXJkLWNvcmUtdWkvc3JjL2xpYi9tb2R1bGVzL21yZC1zaWRlbmF2L2NvbXBvbmVudHMvbXJkLXNpZGVuYXYtY29udGFpbmVyL21yZC1zaWRlbmF2LWNvbnRhaW5lci5jb21wb25lbnQuaHRtbCJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQSxPQUFPLEVBQW9CLHVCQUF1QixFQUFxQixTQUFTLEVBQUUsWUFBWSxFQUFFLFlBQVksRUFBRSxLQUFLLEVBQWEsTUFBTSxFQUFFLGVBQWUsRUFBRSxNQUFNLGVBQWUsQ0FBQztBQUUvSyxPQUFPLEVBQUUsVUFBVSxFQUFFLE1BQU0scUNBQXFDLENBQUM7QUFDakUsT0FBTyxFQUFFLG1CQUFtQixFQUFFLE1BQU0sc0NBQXNDLENBQUM7QUFDM0UsT0FBTyxFQUFFLDBCQUEwQixFQUFFLE1BQU0sc0RBQXNELENBQUM7Ozs7QUFFbEc7OztHQUdHO0FBVUgsTUFBTSxPQUFPLDRCQUE0QjtJQThCN0I7SUE1QnVELE9BQU8sQ0FBc0I7SUFFdEIsT0FBTyxDQUE2QjtJQUU1Ryx3RkFBd0Y7SUFDeEYsSUFBZ0QsVUFBVSxDQUFDLEtBQWE7UUFDdEUsSUFBSSxDQUFDLFdBQVcsR0FBRyxLQUFLLEdBQUcsQ0FBQyxDQUFDLENBQUMsQ0FBQyxLQUFLLENBQUMsQ0FBQyxDQUFDLFVBQVUsQ0FBQyxTQUFTLEVBQUUsQ0FBQyxPQUFPLENBQUMsVUFBVSxDQUFDO1FBQ2pGLElBQUksSUFBSSxDQUFDLGFBQWEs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T0FBTyxFQUFFO1lBQ1gsc0VBQXNFO1lBQ3RFLE9BQU8sQ0FBQyxPQUFPLEVBQUUsQ0FBQyxJQUFJLENBQUMsR0FBRyxFQUFFLENBQUMsSUFBSSxDQUFDLFlBQVksQ0FBQyxJQUFJLENBQUMsSUFBSSxDQUFDLE1BQU0sQ0FBQyxDQUFDLENBQUM7U0FDbkU7YUFBTTtZQUNMLElBQUksQ0FBQyxZQUFZLENBQUMsSUFBSSxDQUFDLElBQUksQ0FBQyxNQUFNLENBQUMsQ0FBQztTQUNyQztJQUNILENBQUM7SUFFTyxlQUFlO1FBQ3JCLElBQUksQ0FBQyxPQUFPLEVBQUUsV0FBVyxDQUFDLElBQUksQ0FBQyxNQUFNLENBQUMsQ0FBQztRQUN2QyxJQUFJLENBQUMsT0FBTyxFQUFFLGVBQWUsQ0FBQyxJQUFJLENBQUMsTUFBTSxJQUFJLENBQUMsQ0FBQyxJQUFJLENBQUMsT0FBTyxFQUFFLE1BQU0sQ0FBQyxDQUFDO0lBQ3ZFLENBQUM7eUdBbkZVLDRCQUE0Qjs0RkFBNUIsNEJBQTRCO3dDQUV6QixtQkFBbUI7d0NBRW5CLDBCQUEwQjs7Ozs7OztnRUFHckIsZUFBZTs7WUMxQnBDLGtCQUE4QztZQUM5QyxxQkFBc0Q7Ozt1RkRrQnpDLDRCQUE0QjtjQVR4QyxTQUFTOzJCQUNFLHVCQUF1QixRQUczQjtvQkFDSixzQ0FBc0MsRUFBRSxRQUFRO2lCQUNqRCxtQkFDZ0IsdUJBQXVCLENBQUMsTUFBTTtvRUFJa0IsT0FBTztrQkFBdkUsWUFBWTttQkFBQyxtQkFBbUIsRUFBRSxFQUFDLFdBQVcsRUFBRSxLQUFLLEVBQUM7WUFFaUIsT0FBTztrQkFBOUUsWUFBWTttQkFBQywwQkFBMEIsRUFBRSxFQUFDLFdBQVcsRUFBRSxLQUFLLEVBQUM7WUFHZCxVQUFVO2tCQUF6RCxLQUFLO21CQUFDLEVBQUMsU0FBUyxFQUFFLGVBQWUsRUFBQztZQWFsQixZQUFZO2tCQUE1QixNQUFNIiwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHsgQWZ0ZXJDb250ZW50SW5pdCwgQ2hhbmdlRGV0ZWN0aW9uU3RyYXRlZ3ksIENoYW5nZURldGVjdG9yUmVmLCBDb21wb25lbnQsIENvbnRlbnRDaGlsZCwgRXZlbnRFbWl0dGVyLCBJbnB1dCwgT25EZXN0cm95LCBPdXRwdXQsIG51bWJlckF0dHJpYnV0ZSB9IGZyb20gJ0Bhbmd1bGFyL2NvcmUnO1xyXG5pbXBvcnQgeyBTdWJzY3JpcHRpb24gfSBmcm9tICdyeGpzJztcclxuaW1wb3J0IHsgQ29uZmlnVXRpbCB9IGZyb20gJy4uLy4uLy4uLy4uL2NvbW1vbi91dGlsL2NvbmZpZy51dGlsJztcclxuaW1wb3J0IHsgTXJkU2lkZW5hdkNvbXBvbmVudCB9IGZyb20gJy4uL21yZC1zaWRlbmF2L21yZC1zaWRlbmF2LmNvbXBvbmVudCc7XHJcbmltcG9ydCB7IE1yZFNpZGVuYXZDb250ZW50Q29tcG9uZW50IH0gZnJvbSAnLi4vbXJkLXNpZGVuYXYtY29udGVudC9tcmQtc2lkZW5hdi1jb250ZW50LmNvbXBvbmVudCc7XHJcblxyXG4vKipcclxuICogU2VpdGVubGF5b3V0IGF1cyBgbXJkLXNpZGVuYXZgIChsaW5rcykgdW5kIGBtcmQtc2lkZW5hdi1jb250ZW50YC5cclxuICogVW50ZXJoYWxiIHZvbiBgYnJlYWtwb2ludGAgaXN0IGRpZSBBbnNpY2h0IG1vYmlsOiBkaWUgU2lkZW5hdiBuaW1tdCBkaWUgdm9sbGUgQnJlaXRlIGVpbiB1bmQgdmVyZGVja3QgZGVuIEluaGFsdCwgc29sYW5nZSBzaWUgZ2VvZWZmbmV0IGlzdC5cclxuICovXHJcbkBDb21wb25lbnQoe1xyXG4gIHNlbGVjdG9yOiAnbXJkLXNpZGVuYXYtY29udGFpbmVyJyxcclxuICB0ZW1wbGF0ZVVybDogJy4vbXJkLXNpZGVuYXYtY29udGFpbmVyLmNvbXBvbmVudC5odG1sJyxcclxuICBzdHlsZVVybHM6IFsnLi9tcmQtc2lkZW5hdi1jb250YWluZXIuY29tcG9uZW50LnNjc3MnXSxcclxuICBob3N0OiB7XHJcbiAgICAnW2NsYXNzLm1yZC1zaWRlbmF2LWNvbnRhaW5lci1tb2JpbGVdJzogJ21vYmlsZSdcclxuICB9LFxyXG4gIGNoYW5nZURldGVjdGlvbjogQ2hhbmdlRGV0ZWN0aW9uU3RyYXRlZ3kuT25QdXNoXHJcbn0pXHJcbmV4cG9ydCBjbGFzcyBNcmRTaWRlbmF2Q29udGFpbmVyQ29tcG9uZW50IGltcGxlbWVudHMgQWZ0ZXJDb250ZW50SW5pdCwgT25EZXN0cm95IHtcclxuXHJcbiAgQENvbnRlbnRDaGlsZChNcmRTaWRlbmF2Q29tcG9uZW50LCB7ZGVzY2VuZGFudHM6IGZhbHNlfSkgcHJpdmF0ZSBzaWRlbmF2OiBNcmRTaWRlbmF2Q29tcG9uZW50O1xyXG5cclxuICBAQ29udGVudENoaWxkKE1yZFNpZGVuYXZDb250ZW50Q29tcG9uZW50LCB7ZGVzY2VuZGFudHM6IGZhbHNlfSkgcHJpdmF0ZSBjb250ZW50OiBNcmRTaWRlbmF2Q29udGVudENvbXBvbmVudDtcclxuXHJcbiAgLyoqIEZlbnN0ZXJicmVpdGUgaW4gcHgsIGFiIGRlciBkaWUgRGVza3RvcC1BbnNpY2h0IGdpbHQgKFN0YW5kYXJkIHdpZSBUYWlsd2luZCBgbGdgKSAqL1xyXG4gIEBJbnB1dCh7dHJhbnNmb3JtOiBudW1iZXJBdHRyaWJ1dGV9KSBwdWJsaWMgc2V0IGJyZWFrcG9pbnQodmFsdWU6IG51bWJlcikge1xyXG4gICAgdGhpcy5fYnJlYWtwb2ludCA9IHZhbHVlID4gMCA/IHZhbHVlIDogQ29uZmlnVXRpbC5nZXRDb25maWcoKS5zaWRlbmF2LmJyZWFrcG9pbnQ7XHJcbiAgICBpZiAodGhpcy5pbml0aWFsaXNpZXJ0KSB7XHJcbiAgICAgIC8vIE5pY2h0IHdhZWhyZW5kIGRlciBDaGFuZ2UgRGV0ZWN0aW9uIGRlcyBBdWZydWZlcnMsIHdlaWwgZGFiZWkgb3BlbmVkQ2hhbmdlL21vYmlsZUNoYW5nZSBhdXNnZWdlYmVuIHdlcmRlbiBrb2VubmVuXHJcbiAgICAgIFByb21pc2UucmVzb2x2ZSgpLnRoZW4oKCkgPT4gdGhpcy5tZWRpYVF1ZXJ5RWlucmljaHRlbihmYWxzZSkpO1xyXG4gICAgfVxyXG4gIH1cclxuICBwdWJsaWMgZ2V0IGJyZWFrcG9pbnQoKTogbnVtYmVyIHtcclxuICAgIHJldHVybiB0aGlzLl9icmVha3BvaW50O1xyXG4gIH1cclxuICBwcml2YXRlIF9icmVha3BvaW50OiBudW1iZXIgPSBDb25maWdVdGlsLmdldENvbmZpZygpLnNpZGVuYXYuYnJlYWtwb2ludDtcclxuXHJcbiAgLyoqIFdpcmQgYmVpbSBTdGFydCB1bmQgYmVpIGplZGVtIFdlY2hzZWwgendpc2NoZW4gbW9iaWxlciB1bmQgRGVza3RvcC1BbnNpY2h0IGF1c2dlZ2ViZW4gKi9cclxuICBAT3V0cHV0KCkgcHVibGljIG1vYmlsZUNoYW5nZTogRXZlbnRFbWl0dGVyPGJvb2xlYW4+ID0gbmV3IEV2ZW50RW1pdHRlcjxib29sZWFuPigpO1xyXG5cclxuICBwdWJsaWMgbW9iaWxlOiBib29sZWFuID0gZmFsc2U7XHJcblxyXG4gIHByaXZhdGUgaW5pdGlhbGlzaWVydDogYm9vbGVhbiA9IGZhbHNlO1xyXG4gIHByaXZhdGUgbWVkaWFRdWVyeTogTWVkaWFRdWVyeUxpc3Q7XHJcbiAgcHJpdmF0ZSBzaWRlbmF2U3Vic2NyaXB0aW9uOiBTdWJzY3JpcHRpb247XHJcbiAgcHJpdmF0ZSByZWFkb25seSBtZWRpYVF1ZXJ5TGlzdGVuZXIgPSAoZXZlbnQ6IE1lZGlhUXVlcnlMaXN0RXZlbnQpOiB2b2lkID0+IHRoaXMubW9iaWxTZXR6ZW4oZXZlbnQubWF0Y2hlcywgZmFsc2UpO1xyXG5cclxuICBjb25zdHJ1Y3RvcihcclxuICAgIHByaXZhdGUgY2RyOiBDaGFuZ2VEZXRlY3RvclJlZlxyXG4gICkge31cclxuXHJcbiAgbmdBZnRlckNvbnRlbnRJbml0KCk6IHZvaWQge1xyXG4gICAgdGhpcy5pbml0aWFsaXNpZXJ0ID0gdHJ1ZTtcclxuICAgIHRoaXMuc2lkZW5hdlN1YnNjcmlwdGlvbiA9IHRoaXMuc2lkZW5hdj8uenVzdGFuZEdlYWVuZGVydC5zdWJzY3JpYmUoKCkgPT4gdGhpcy56dXN0YW5kQW53ZW5kZW4oKSk7XHJcbiAgICB0aGlzLm1lZGlhUXVlcnlFaW5yaWNodGVuKHRydWUpO1xyXG4gIH1cclxuXHJcbiAgbmdPbkRlc3Ryb3koKTogdm9pZCB7XHJcbiAgICB0aGlzLm1lZGlhUXVlcnlFbnRmZXJuZW4oKTtcclxuICAgIHRoaXMuc2lkZW5hdlN1YnNjcmlwdGlvbj8udW5zdWJzY3JpYmUoKTtcclxuICB9XHJcblxyXG4gIHByaXZhdGUgbWVkaWFRdWVyeUVpbnJpY2h0ZW4oaW5pdGlhbDogYm9vbGVhbik6IHZvaWQge1xyXG4gICAgdGhpcy5tZWRpYVF1ZXJ5RW50ZmVybmVuKCk7XHJcbiAgICBpZiAodHlwZW9mIHdpbmRvdyA9PT0gJ3VuZGVmaW5lZCcgfHwgIXdpbmRvdy5tYXRjaE1lZGlhKSB7XHJcbiAgICAgIHRoaXMuenVzdGFuZEFud2VuZGVuKCk7XHJcbiAgICAgIHJldHVybjtcclxuICAgIH1cclxuICAgIC8vIC0wLjAycHggd2llIGJlaSBUYWlsd2luZC9Cb290c3RyYXAsIGRhbWl0IHNpY2ggbW9iaWwgdW5kIERlc2t0b3AgZ2VuYXUgYW0gQnJlYWtwb2ludCBuaWNodCB1ZWJlcnNjaG5laWRlblxyXG4gICAgdGhpcy5tZWRpYVF1ZXJ5ID0gd2luZG93Lm1hdGNoTWVkaWEoYChtYXgtd2lkdGg6ICR7dGhpcy5fYnJlYWtwb2ludCAtIDAuMDJ9cHgpYCk7XHJcbiAgICB0aGlzLm1lZGlhUXVlcnkuYWRkRXZlbnRMaXN0ZW5lcignY2hhbmdlJywgdGhpcy5tZWRpYVF1ZXJ5TGlzdGVuZXIpO1xyXG4gICAgdGhpcy5tb2JpbFNldHplbih0aGlzLm1lZGlhUXVlcnkubWF0Y2hlcywgaW5pdGlhbCk7XHJcbiAgfVxyXG5cclxuICBwcml2YXRlIG1lZGlhUXVlcnlFbnRmZXJuZW4oKTogdm9pZCB7XHJcbiAgICB0aGlzLm1lZGlhUXVlcnk/LnJlbW92ZUV2ZW50TGlzdGVuZXIoJ2NoYW5nZScsIHRoaXMubWVkaWFRdWVyeUxpc3RlbmVyKTtcclxuICAgIHRoaXMubWVkaWFRdWVyeSA9IG51bGw7XHJcbiAgfVxyXG5cclxuICBwcml2YXRlIG1vYmlsU2V0emVuKG1vYmlsOiBib29sZWFuLCBpbml0aWFsOiBib29sZWFuKTogdm9pZCB7XHJcbiAgICBpZiAoIWluaXRpYWwgJiYgbW9iaWwgPT09IHRoaXMubW9iaWxlKSB7XHJcbiAgICAgIHJldHVybjtcclxuICAgIH1cclxuICAgIGNvbnN0IHdhck1vYmlsID0gdGhpcy5tb2JpbGU7XHJcbiAgICB0aGlzLm1vYmlsZSA9IG1vYmlsO1xyXG4gICAgaWYgKCFpbml0aWFsICYmIHdhck1vYmlsICYmICFtb2JpbCAmJiB0aGlzLnNpZGVuYXY/LmF1dG9PcGVuKSB7XHJcbiAgICAgIHRoaXMuc2lkZW5hdi5vcGVuKCk7XHJcbiAgICB9XHJcbiAgICB0aGlzLnp1c3RhbmRBbndlbmRlbigpO1xyXG4gICAgdGhpcy5jZHIubWFya0ZvckNoZWNrKCk7XHJcbiAgICBpZiAoaW5pdGlhbCkge1xyXG4gICAgICAvLyBOaWNodCBzeW5jaHJvbiB3YWVocmVuZCBkZXIgQ2hhbmdlIERldGVjdGlvbiBkZXMgQXVmcnVmZXJzIGF1c2dlYmVuXHJcbiAgICAgIFByb21pc2UucmVzb2x2ZSgpLnRoZW4oKCkgPT4gdGhpcy5tb2JpbGVDaGFuZ2UuZW1pdCh0aGlzLm1vYmlsZSkpO1xyXG4gICAgfSBlbHNlIHtcclxuICAgICAgdGhpcy5tb2JpbGVDaGFuZ2UuZW1pdCh0aGlzLm1vYmlsZSk7XHJcbiAgICB9XHJcbiAgfVxyXG5cclxuICBwcml2YXRlIHp1c3RhbmRBbndlbmRlbigpOiB2b2lkIHtcclxuICAgIHRoaXMuc2lkZW5hdj8ubW9iaWxTZXR6ZW4odGhpcy5tb2JpbGUpO1xyXG4gICAgdGhpcy5jb250ZW50Py52ZXJib3JnZW5TZXR6ZW4odGhpcy5tb2JpbGUgJiYgISF0aGlzLnNpZGVuYXY/Lm9wZW5lZCk7XHJcbiAgfVxyXG59XHJcbiIsIjxuZy1jb250ZW50IHNlbGVjdD1cIm1yZC1zaWRlbmF2XCI+PC9uZy1jb250ZW50PlxyXG48bmctY29udGVudCBzZWxlY3Q9XCJtcmQtc2lkZW5hdi1jb250ZW50XCI+PC9uZy1jb250ZW50PlxyXG4iXX0=