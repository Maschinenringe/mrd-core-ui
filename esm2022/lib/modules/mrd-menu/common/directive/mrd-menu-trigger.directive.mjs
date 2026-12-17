import { TemplatePortal } from '@angular/cdk/portal';
import { Directive, EventEmitter, Input, Output, booleanAttribute } from '@angular/core';
import { Subscription, filter, merge } from 'rxjs';
import * as i0 from "@angular/core";
import * as i1 from "@angular/cdk/overlay";
/**
 * Oeffnet ein `mrd-menu` beim Klick auf das Element (auch auf `mrd-s-button`) in einem Overlay.
 * Geschlossen wird per Eintrag, Klick daneben, Escape oder Tab; danach geht der Fokus zurueck an den Trigger.
 */
export class MrdMenuTriggerDirective {
    overlay;
    elementRef;
    viewContainerRef;
    menu;
    /** Sperrt das Oeffnen; ein deaktivierter Button als Trigger (auch der innere eines `mrd-s-button`) sperrt automatisch */
    disabled = false;
    menuOpened = new EventEmitter();
    menuClosed = new EventEmitter();
    overlayRef;
    abos = Subscription.EMPTY;
    constructor(overlay, elementRef, viewContainerRef) {
        this.overlay = overlay;
        this.elementRef = elementRef;
        this.viewContainerRef = viewContainerRef;
    }
    ngOnDestroy() {
        this.abos.unsubscribe();
        this.overlayRef?.dispose();
        this.overlayRef = null;
    }
    get offen() {
        return !!this.overlayRef?.hasAttached();
    }
    toggle() {
        if (this.offen) {
            this.close();
        }
        else {
            this.open();
        }
    }
    get gesperrt() {
        if (this.disabled) {
            return true;
        }
        const element = this.elementRef.nativeElement;
        const button = element instanceof HTMLButtonElement ? element : element.querySelector('button');
        return !!button?.disabled;
    }
    open() {
        if (this.offen || !this.menu || this.gesperrt) {
            return;
        }
        if (!this.overlayRef) {
            this.overlayRef = this.overlay.create({
                positionStrategy: this.overlay.position()
                    .flexibleConnectedTo(this.elementRef)
                    .withPositions(this.positionen())
                    .withPush(false),
                scrollStrategy: this.overlay.scrollStrategies.reposition(),
                hasBackdrop: true,
                backdropClass: 'cdk-overlay-transparent-backdrop'
            });
        }
        else {
            // Position kann sich seit dem letzten Oeffnen geaendert haben (xPosition/yPosition sind Inputs)
            this.overlayRef.updatePositionStrategy(this.overlay.position()
                .flexibleConnectedTo(this.elementRef)
                .withPositions(this.positionen())
                .withPush(false));
        }
        this.overlayRef.attach(new TemplatePortal(this.menu.panelTemplate, this.viewContainerRef));
        this.abos = merge(this.overlayRef.backdropClick(), this.overlayRef.keydownEvents().pipe(filter((event) => event.key === 'Escape')), this.menu.schliessenAngefordert).subscribe(() => this.close());
        this.menu.fokusErsterEintrag();
        this.menu.opened.emit();
        this.menuOpened.emit();
    }
    close() {
        if (!this.offen) {
            return;
        }
        this.abos.unsubscribe();
        this.overlayRef.detach();
        this.fokusZurueck();
        this.menu.closed.emit();
        this.menuClosed.emit();
    }
    /** Bei Komponenten wie `mrd-s-button` ist der Host selbst nicht fokussierbar, sondern der Button darin */
    fokusZurueck() {
        const element = this.elementRef.nativeElement;
        const ziel = element.matches('button, a, [tabindex]') ? element : element.querySelector('button, a, [tabindex]') ?? element;
        ziel.focus();
    }
    positionen() {
        const [originX, gegenOriginX] = this.menu.xPosition === 'before' ? ['end', 'start'] : ['start', 'end'];
        const unten = { originX, originY: 'bottom', overlayX: originX, overlayY: 'top' };
        const oben = { originX, originY: 'top', overlayX: originX, overlayY: 'bottom' };
        const [erst, dann] = this.menu.yPosition === 'above' ? [oben, unten] : [unten, oben];
        return [
            erst,
            dann,
            { ...erst, originX: gegenOriginX, overlayX: gegenOriginX },
            { ...dann, originX: gegenOriginX, overlayX: gegenOriginX }
        ];
    }
    /** @nocollapse */ static ɵfac = function MrdMenuTriggerDirective_Factory(t) { return new (t || MrdMenuTriggerDirective)(i0.ɵɵdirectiveInject(i1.Overlay), i0.ɵɵdirectiveInject(i0.ElementRef), i0.ɵɵdirectiveInject(i0.ViewContainerRef)); };
    /** @nocollapse */ static ɵdir = /** @pureOrBreakMyCode */ i0.ɵɵdefineDirective({ type: MrdMenuTriggerDirective, selectors: [["", "mrdMenuTriggerFor", ""]], hostAttrs: ["aria-haspopup", "menu"], hostVars: 2, hostBindings: function MrdMenuTriggerDirective_HostBindings(rf, ctx) { if (rf & 1) {
            i0.ɵɵlistener("click", function MrdMenuTriggerDirective_click_HostBindingHandler() { return ctx.toggle(); });
        } if (rf & 2) {
            i0.ɵɵattribute("aria-expanded", ctx.offen)("aria-disabled", ctx.disabled || null);
        } }, inputs: { menu: ["mrdMenuTriggerFor", "menu"], disabled: ["mrdMenuTriggerDisabled", "disabled", booleanAttribute] }, outputs: { menuOpened: "menuOpened", menuClosed: "menuClosed" }, exportAs: ["mrdMenuTrigger"], features: [i0.ɵɵInputTransformsFeature] });
}
(function () { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(MrdMenuTriggerDirective, [{
        type: Directive,
        args: [{
                selector: '[mrdMenuTriggerFor]',
                exportAs: 'mrdMenuTrigger',
                host: {
                    'aria-haspopup': 'menu',
                    '[attr.aria-expanded]': 'offen',
                    '[attr.aria-disabled]': 'disabled || null',
                    '(click)': 'toggle()'
                }
            }]
    }], function () { return [{ type: i1.Overlay }, { type: i0.ElementRef }, { type: i0.ViewContainerRef }]; }, { menu: [{
            type: Input,
            args: [{ alias: 'mrdMenuTriggerFor', required: true }]
        }], disabled: [{
            type: Input,
            args: [{ alias: 'mrdMenuTriggerDisabled', transform: booleanAttribute }]
        }], menuOpened: [{
            type: Output
        }], menuClosed: [{
            type: Output
        }] }); })();
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibXJkLW1lbnUtdHJpZ2dlci5kaXJlY3RpdmUuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9wcm9qZWN0cy9tcmQtY29yZS11aS9zcmMvbGliL21vZHVsZXMvbXJkLW1lbnUvY29tbW9uL2RpcmVjdGl2ZS9tcmQtbWVudS10cmlnZ2VyLmRpcmVjdGl2ZS50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFDQSxPQUFPLEVBQUUsY0FBYyxFQUFFLE1BQU0scUJBQXFCLENBQUM7QUFDckQsT0FBTyxFQUFFLFNBQVMsRUFBYyxZQUFZLEVBQUUsS0FBSyxFQUFhLE1BQU0sRUFBb0IsZ0JBQWdCLEVBQUUsTUFBTSxlQUFlLENBQUM7QUFDbEksT0FBTyxFQUFFLFlBQVksRUFBRSxNQUFNLEVBQUUsS0FBSyxFQUFFLE1BQU0sTUFBTSxDQUFDOzs7QUFHbkQ7OztHQUdHO0FBV0gsTUFBTSxPQUFPLHVCQUF1QjtJQWN4QjtJQUNBO0lBQ0E7SUFka0QsSUFBSSxDQUFtQjtJQUVuRix5SEFBeUg7SUFDM0MsUUFBUSxHQUFZLEtBQUssQ0FBQztJQUU5RSxVQUFVLEdBQXVCLElBQUksWUFBWSxFQUFRLENBQUM7SUFDMUQsVUFBVSxHQUF1QixJQUFJLFlBQVksRUFBUSxDQUFDO0lBRTVFLFVBQVUsQ0FBYTtJQUN2QixJQUFJLEdBQWlCLFlBQVksQ0FBQyxLQUFLLENBQUM7SUFFaEQsWUFDVSxPQUFnQixFQUNoQixVQUFtQyxFQUNuQyxnQkFBa0M7UUFGbEMsWUFBTyxHQUFQLE9BQU8sQ0FBUztRQUNoQixlQUFVLEdBQVYsVUFBVSxDQUF5QjtRQUNuQyxxQkFBZ0IsR0FBaEIsZ0JBQWdCLENBQWtCO0lBQ3pDLENBQUM7SUFFSixXQUFXO1FBQ1QsSUFBSSxDQUFDLElBQUksQ0FBQyxXQUFXLEVBQUUsQ0FBQztRQUN4QixJQUFJLENBQUMsVUFBVSxFQUFFLE9BQU8sRUFBRSxDQUFDO1FBQzNCLElBQUksQ0FBQyxVQUFVLEdBQUcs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QyxTQUFTLEtBQUssT0FBTyxDQUFDLENBQUMsQ0FBQyxDQUFDLElBQUksRUFBRSxLQUFLLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxLQUFLLEVBQUUsSUFBSSxDQUFDLENBQUM7UUFDckYsT0FBTztZQUNMLElBQUk7WUFDSixJQUFJO1lBQ0osRUFBQyxHQUFHLElBQUksRUFBRSxPQUFPLEVBQUUsWUFBWSxFQUFFLFFBQVEsRUFBRSxZQUFZLEVBQUM7WUFDeEQsRUFBQyxHQUFHLElBQUksRUFBRSxPQUFPLEVBQUUsWUFBWSxFQUFFLFFBQVEsRUFBRSxZQUFZLEVBQUM7U0FDekQsQ0FBQztJQUNKLENBQUM7b0dBM0dVLHVCQUF1Qjs0RkFBdkIsdUJBQXVCO3dHQUF2QixZQUFROzs7NkdBS2lDLGdCQUFnQjs7dUZBTHpELHVCQUF1QjtjQVZuQyxTQUFTO2VBQUM7Z0JBQ1QsUUFBUSxFQUFFLHFCQUFxQjtnQkFDL0IsUUFBUSxFQUFFLGdCQUFnQjtnQkFDMUIsSUFBSSxFQUFFO29CQUNKLGVBQWUsRUFBRSxNQUFNO29CQUN2QixzQkFBc0IsRUFBRSxPQUFPO29CQUMvQixzQkFBc0IsRUFBRSxrQkFBa0I7b0JBQzFDLFNBQVMsRUFBRSxVQUFVO2lCQUN0QjthQUNGO2tIQUc2RCxJQUFJO2tCQUEvRCxLQUFLO21CQUFDLEVBQUMsS0FBSyxFQUFFLG1CQUFtQixFQUFFLFFBQVEsRUFBRSxJQUFJLEVBQUM7WUFHMkIsUUFBUTtrQkFBckYsS0FBSzttQkFBQyxFQUFDLEtBQUssRUFBRSx3QkFBd0IsRUFBRSxTQUFTLEVBQUUsZ0JBQWdCLEVBQUM7WUFFM0MsVUFBVTtrQkFBbkMsTUFBTTtZQUNtQixVQUFVO2tCQUFuQyxNQUFNIiwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHsgQ29ubmVjdGVkUG9zaXRpb24sIE92ZXJsYXksIE92ZXJsYXlSZWYgfSBmcm9tICdAYW5ndWxhci9jZGsvb3ZlcmxheSc7XHJcbmltcG9ydCB7IFRlbXBsYXRlUG9ydGFsIH0gZnJvbSAnQGFuZ3VsYXIvY2RrL3BvcnRhbCc7XHJcbmltcG9ydCB7IERpcmVjdGl2ZSwgRWxlbWVudFJlZiwgRXZlbnRFbWl0dGVyLCBJbnB1dCwgT25EZXN0cm95LCBPdXRwdXQsIFZpZXdDb250YWluZXJSZWYsIGJvb2xlYW5BdHRyaWJ1dGUgfSBmcm9tICdAYW5ndWxhci9jb3JlJztcclxuaW1wb3J0IHsgU3Vic2NyaXB0aW9uLCBmaWx0ZXIsIG1lcmdlIH0gZnJvbSAncnhqcyc7XHJcbmltcG9ydCB7IE1yZE1lbnVDb21wb25lbnQgfSBmcm9tICcuLi8uLi9jb21wb25lbnRzL21yZC1tZW51L21yZC1tZW51LmNvbXBvbmVudCc7XHJcblxyXG4vKipcclxuICogT2VmZm5ldCBlaW4gYG1yZC1tZW51YCBiZWltIEtsaWNrIGF1ZiBkYXMgRWxlbWVudCAoYXVjaCBhdWYgYG1yZC1zLWJ1dHRvbmApIGluIGVpbmVtIE92ZXJsYXkuXHJcbiAqIEdlc2NobG9zc2VuIHdpcmQgcGVyIEVpbnRyYWcsIEtsaWNrIGRhbmViZW4sIEVzY2FwZSBvZGVyIFRhYjsgZGFuYWNoIGdlaHQgZGVyIEZva3VzIHp1cnVlY2sgYW4gZGVuIFRyaWdnZXIuXHJcbiAqL1xyXG5ARGlyZWN0aXZlKHtcclxuICBzZWxlY3RvcjogJ1ttcmRNZW51VHJpZ2dlckZvcl0nLFxyXG4gIGV4cG9ydEFzOiAnbXJkTWVudVRyaWdnZXInLFxyXG4gIGhvc3Q6IHtcclxuICAgICdhcmlhLWhhc3BvcHVwJzogJ21lbnUnLFxyXG4gICAgJ1thdHRyLmFyaWEtZXhwYW5kZWRdJzogJ29mZmVuJyxcclxuICAgICdbYXR0ci5hcmlhLWRpc2FibGVkXSc6ICdkaXNhYmxlZCB8fCBudWxsJyxcclxuICAgICcoY2xpY2spJzogJ3RvZ2dsZSgpJ1xyXG4gIH1cclxufSlcclxuZXhwb3J0IGNsYXNzIE1yZE1lbnVUcmlnZ2VyRGlyZWN0aXZlIGltcGxlbWVudHMgT25EZXN0cm95IHtcclxuXHJcbiAgQElucHV0KHthbGlhczogJ21yZE1lbnVUcmlnZ2VyRm9yJywgcmVxdWlyZWQ6IHRydWV9KSBwdWJsaWMgbWVudTogTXJkTWVudUNvbXBvbmVudDtcclxuXHJcbiAgLyoqIFNwZXJydCBkYXMgT2VmZm5lbjsgZWluIGRlYWt0aXZpZXJ0ZXIgQnV0dG9uIGFscyBUcmlnZ2VyIChhdWNoIGRlciBpbm5lcmUgZWluZXMgYG1yZC1zLWJ1dHRvbmApIHNwZXJydCBhdXRvbWF0aXNjaCAqL1xyXG4gIEBJbnB1dCh7YWxpYXM6ICdtcmRNZW51VHJpZ2dlckRpc2FibGVkJywgdHJhbnNmb3JtOiBib29sZWFuQXR0cmlidXRlfSkgcHVibGljIGRpc2FibGVkOiBib29sZWFuID0gZmFsc2U7XHJcblxyXG4gIEBPdXRwdXQoKSBwdWJsaWMgcmVhZG9ubHkgbWVudU9wZW5lZDogRXZlbnRFbWl0dGVyPHZvaWQ+ID0gbmV3IEV2ZW50RW1pdHRlcjx2b2lkPigpO1xyXG4gIEBPdXRwdXQoKSBwdWJsaWMgcmVhZG9ubHkgbWVudUNsb3NlZDogRXZlbnRFbWl0dGVyPHZvaWQ+ID0gbmV3IEV2ZW50RW1pdHRlcjx2b2lkPigpO1xyXG5cclxuICBwcml2YXRlIG92ZXJsYXlSZWY6IE92ZXJsYXlSZWY7XHJcbiAgcHJpdmF0ZSBhYm9zOiBTdWJzY3JpcHRpb24gPSBTdWJzY3JpcHRpb24uRU1QVFk7XHJcblxyXG4gIGNvbnN0cnVjdG9yKFxyXG4gICAgcHJpdmF0ZSBvdmVybGF5OiBPdmVybGF5LFxyXG4gICAgcHJpdmF0ZSBlbGVtZW50UmVmOiBFbGVtZW50UmVmPEhUTUxFbGVtZW50PixcclxuICAgIHByaXZhdGUgdmlld0NvbnRhaW5lclJlZjogVmlld0NvbnRhaW5lclJlZlxyXG4gICkge31cclxuXHJcbiAgbmdPbkRlc3Ryb3koKTogdm9pZCB7XHJcbiAgICB0aGlzLmFib3MudW5zdWJzY3JpYmUoKTtcclxuICAgIHRoaXMub3ZlcmxheVJlZj8uZGlzcG9zZSgpO1xyXG4gICAgdGhpcy5vdmVybGF5UmVmID0gbnVsbDtcclxuICB9XHJcblxyXG4gIHB1YmxpYyBnZXQgb2ZmZW4oKTogYm9vbGVhbiB7XHJcbiAgICByZXR1cm4gISF0aGlzLm92ZXJsYXlSZWY/Lmhhc0F0dGFjaGVkKCk7XHJcbiAgfVxyXG5cclxuICBwdWJsaWMgdG9nZ2xlKCk6IHZvaWQge1xyXG4gICAgaWYgKHRoaXMub2ZmZW4pIHtcclxuICAgICAgdGhpcy5jbG9zZSgpO1xyXG4gICAgfSBlbHNlIHtcclxuICAgICAgdGhpcy5vcGVuKCk7XHJcbiAgICB9XHJcbiAgfVxyXG5cclxuICBwdWJsaWMgZ2V0IGdlc3BlcnJ0KCk6IGJvb2xlYW4ge1xyXG4gICAgaWYgKHRoaXMuZGlzYWJsZWQpIHtcclxuICAgICAgcmV0dXJuIHRydWU7XHJcbiAgICB9XHJcbiAgICBjb25zdCBlbGVtZW50OiBIVE1MRWxlbWVudCA9IHRoaXMuZWxlbWVudFJlZi5uYXRpdmVFbGVtZW50O1xyXG4gICAgY29uc3QgYnV0dG9uOiBIVE1MQnV0dG9uRWxlbWVudCA9IGVsZW1lbnQgaW5zdGFuY2VvZiBIVE1MQnV0dG9uRWxlbWVudCA/IGVsZW1lbnQgOiBlbGVtZW50LnF1ZXJ5U2VsZWN0b3IoJ2J1dHRvbicpO1xyXG4gICAgcmV0dXJuICEhYnV0dG9uPy5kaXNhYmxlZDtcclxuICB9XHJcblxyXG4gIHB1YmxpYyBvcGVuKCk6IHZvaWQge1xyXG4gICAgaWYgKHRoaXMub2ZmZW4gfHwgIXRoaXMubWVudSB8fCB0aGlzLmdlc3BlcnJ0KSB7XHJcbiAgICAgIHJldHVybjtcclxuICAgIH1cclxuICAgIGlmICghdGhpcy5vdmVybGF5UmVmKSB7XHJcbiAgICAgIHRoaXMub3ZlcmxheVJlZiA9IHRoaXMub3ZlcmxheS5jcmVhdGUoe1xyXG4gICAgICAgIHBvc2l0aW9uU3RyYXRlZ3k6IHRoaXMub3ZlcmxheS5wb3NpdGlvbigpXHJcbiAgICAgICAgICAuZmxleGlibGVDb25uZWN0ZWRUbyh0aGlzLmVsZW1lbnRSZWYpXHJcbiAgICAgICAgICAud2l0aFBvc2l0aW9ucyh0aGlzLnBvc2l0aW9uZW4oKSlcclxuICAgICAgICAgIC53aXRoUHVzaChmYWxzZSksXHJcbiAgICAgICAgc2Nyb2xsU3RyYXRlZ3k6IHRoaXMub3ZlcmxheS5zY3JvbGxTdHJhdGVnaWVzLnJlcG9zaXRpb24oKSxcclxuICAgICAgICBoYXNCYWNrZHJvcDogdHJ1ZSxcclxuICAgICAgICBiYWNrZHJvcENsYXNzOiAnY2RrLW92ZXJsYXktdHJhbnNwYXJlbnQtYmFja2Ryb3AnXHJcbiAgICAgIH0pO1xyXG4gICAgfSBlbHNlIHtcclxuICAgICAgLy8gUG9zaXRpb24ga2FubiBzaWNoIHNlaXQgZGVtIGxldHp0ZW4gT2VmZm5lbiBnZWFlbmRlcnQgaGFiZW4gKHhQb3NpdGlvbi95UG9zaXRpb24gc2luZCBJbnB1dHMpXHJcbiAgICAgIHRoaXMub3ZlcmxheVJlZi51cGRhdGVQb3NpdGlvblN0cmF0ZWd5KHRoaXMub3ZlcmxheS5wb3NpdGlvbigpXHJcbiAgICAgICAgLmZsZXhpYmxlQ29ubmVjdGVkVG8odGhpcy5lbGVtZW50UmVmKVxyXG4gICAgICAgIC53aXRoUG9zaXRpb25zKHRoaXMucG9zaXRpb25lbigpKVxyXG4gICAgICAgIC53aXRoUHVzaChmYWxzZSkpO1xyXG4gICAgfVxyXG4gICAgdGhpcy5vdmVybGF5UmVmLmF0dGFjaChuZXcgVGVtcGxhdGVQb3J0YWwodGhpcy5tZW51LnBhbmVsVGVtcGxhdGUsIHRoaXMudmlld0NvbnRhaW5lclJlZikpO1xyXG4gICAgdGhpcy5hYm9zID0gbWVyZ2UoXHJcbiAgICAgIHRoaXMub3ZlcmxheVJlZi5iYWNrZHJvcENsaWNrKCksXHJcbiAgICAgIHRoaXMub3ZlcmxheVJlZi5rZXlkb3duRXZlbnRzKCkucGlwZShmaWx0ZXIoKGV2ZW50OiBLZXlib2FyZEV2ZW50KSA9PiBldmVudC5rZXkgPT09ICdFc2NhcGUnKSksXHJcbiAgICAgIHRoaXMubWVudS5zY2hsaWVzc2VuQW5nZWZvcmRlcnRcclxuICAgICkuc3Vic2NyaWJlKCgpID0+IHRoaXMuY2xvc2UoKSk7XHJcbiAgICB0aGlzLm1lbnUuZm9rdXNFcnN0ZXJFaW50cmFnKCk7XHJcbiAgICB0aGlzLm1lbnUub3BlbmVkLmVtaXQoKTtcclxuICAgIHRoaXMubWVudU9wZW5lZC5lbWl0KCk7XHJcbiAgfVxyXG5cclxuICBwdWJsaWMgY2xvc2UoKTogdm9pZCB7XHJcbiAgICBpZiAoIXRoaXMub2ZmZW4pIHtcclxuICAgICAgcmV0dXJuO1xyXG4gICAgfVxyXG4gICAgdGhpcy5hYm9zLnVuc3Vic2NyaWJlKCk7XHJcbiAgICB0aGlzLm92ZXJsYXlSZWYuZGV0YWNoKCk7XHJcbiAgICB0aGlzLmZva3VzWnVydWVjaygpO1xyXG4gICAgdGhpcy5tZW51LmNsb3NlZC5lbWl0KCk7XHJcbiAgICB0aGlzLm1lbnVDbG9zZWQuZW1pdCgpO1xyXG4gIH1cclxuXHJcbiAgLyoqIEJlaSBLb21wb25lbnRlbiB3aWUgYG1yZC1zLWJ1dHRvbmAgaXN0IGRlciBIb3N0IHNlbGJzdCBuaWNodCBmb2t1c3NpZXJiYXIsIHNvbmRlcm4gZGVyIEJ1dHRvbiBkYXJpbiAqL1xyXG4gIHByaXZhdGUgZm9rdXNadXJ1ZWNrKCk6IHZvaWQge1xyXG4gICAgY29uc3QgZWxlbWVudCA9IHRoaXMuZWxlbWVudFJlZi5uYXRpdmVFbGVtZW50O1xyXG4gICAgY29uc3QgemllbCA9IGVsZW1lbnQubWF0Y2hlcygnYnV0dG9uLCBhLCBbdGFiaW5kZXhdJykgPyBlbGVtZW50IDogZWxlbWVudC5xdWVyeVNlbGVjdG9yPEhUTUxFbGVtZW50PignYnV0dG9uLCBhLCBbdGFiaW5kZXhdJykgPz8gZWxlbWVudDtcclxuICAgIHppZWwuZm9jdXMoKTtcclxuICB9XHJcblxyXG4gIHByaXZhdGUgcG9zaXRpb25lbigpOiBDb25uZWN0ZWRQb3NpdGlvbltdIHtcclxuICAgIGNvbnN0IFtvcmlnaW5YLCBnZWdlbk9yaWdpblhdOiAoJ3N0YXJ0JyB8ICdlbmQnKVtdID0gdGhpcy5tZW51LnhQb3NpdGlvbiA9PT0gJ2JlZm9yZScgPyBbJ2VuZCcsICdzdGFydCddIDogWydzdGFydCcsICdlbmQnXTtcclxuICAgIGNvbnN0IHVudGVuOiBDb25uZWN0ZWRQb3NpdGlvbiA9IHtvcmlnaW5YLCBvcmlnaW5ZOiAnYm90dG9tJywgb3ZlcmxheVg6IG9yaWdpblgsIG92ZXJsYXlZOiAndG9wJ307XHJcbiAgICBjb25zdCBvYmVuOiBDb25uZWN0ZWRQb3NpdGlvbiA9IHtvcmlnaW5YLCBvcmlnaW5ZOiAndG9wJywgb3ZlcmxheVg6IG9yaWdpblgsIG92ZXJsYXlZOiAnYm90dG9tJ307XHJcbiAgICBjb25zdCBbZXJzdCwgZGFubl0gPSB0aGlzLm1lbnUueVBvc2l0aW9uID09PSAnYWJvdmUnID8gW29iZW4sIHVudGVuXSA6IFt1bnRlbiwgb2Jlbl07XHJcbiAgICByZXR1cm4gW1xyXG4gICAgICBlcnN0LFxyXG4gICAgICBkYW5uLFxyXG4gICAgICB7Li4uZXJzdCwgb3JpZ2luWDogZ2VnZW5PcmlnaW5YLCBvdmVybGF5WDogZ2VnZW5PcmlnaW5YfSxcclxuICAgICAgey4uLmRhbm4sIG9yaWdpblg6IGdlZ2VuT3JpZ2luWCwgb3ZlcmxheVg6IGdlZ2VuT3JpZ2luWH1cclxuICAgIF07XHJcbiAgfVxyXG59XHJcbiJdfQ==