import { MrdTooltipComponent } from './../../../components/mrd-tooltip/mrd-tooltip.component';
import { Directive, HostListener, Input, RendererStyleFlags2, booleanAttribute, numberAttribute } from '@angular/core';
import { ComponentPortal } from '@angular/cdk/portal';
import * as i0 from "@angular/core";
import * as i1 from "@angular/cdk/overlay";
/** `line-clamp` ohne Wert steht fuer eine Zeile; null, 0 oder ungueltige Werte heben die Begrenzung auf */
export function zeilenAnzahlAttribute(value) {
    if (value === '') {
        return 1;
    }
    const anzahl = Number(value);
    return value !== null && value !== undefined && anzahl > 0 ? Math.floor(anzahl) : null;
}
export class ToolTipRendererDirective {
    _overlay;
    _overlayPositionBuilder;
    _elementRef;
    renderer;
    /**
     * Gibt an, ob der Tooltip angezeigt werden soll
     *
     * @memberof ToolTipRendererDirective
     */
    set showToolTip(value) {
        this._showToolTip = value;
        this.ngOnInit();
    }
    ;
    _showToolTip = true;
    /**
     * Der Text, der im Tooltip angezeigt werden soll
     *
     * @type {string}
     * @memberof ToolTipRendererDirective
     */
    text;
    /**
     * Ein eigenes Template, das im Tooltip angezeigt werden soll
     *
     * @type {TemplateRef<any>}
     * @memberof ToolTipRendererDirective
     */
    contentTemplate;
    /**
     * Gibt an, ob der Standard-Style des Tooltips verwendet werden soll.
     *
     * Standard: true
     *
     * @type {boolean}
     * @memberof ToolTipRendererDirective
     */
    defaultStyle = true;
    /**
     * Die Position, an der der Tooltip angezeigt werden soll.
     *
     * Standard: 'bottom'
     *
     * @type {('top' | 'bottom' | 'left' | 'right')}
     * @memberof ToolTipRendererDirective
     */
    position = 'bottom';
    /**
     * Gibt an, ob der Tooltip nur angezeigt werden soll, wenn der Text abgeschnitten wird.
     *
     * Standard: false
     *
     * @type {boolean}
     * @memberof ToolTipRendererDirective
     */
    showIfTruncated = false;
    /**
     * Wenn gesetzt, wird der Tooltip nur angezeigt, wenn der Inhalt des Elements abgeschnitten wird
     *
     * @type {HTMLElement}
     * @memberof ToolTipRendererDirective
     */
    showOnTruncatedElement;
    /**
     * Begrenzt den Inhalt auf hoechstens so viele Zeilen und kuerzt ihn mit "…".
     * Zusammen mit `showIfTruncated` erscheint der Tooltip nur, wenn Text abgeschnitten ist.
     * Die Direktive setzt dafuer `display: -webkit-box` am Element.
     *
     * Beispiel: `<span [mrdToolTip]="text" showIfTruncated [line-clamp]="2">{{text}}</span>`
     */
    set lineClamp(value) {
        this._lineClamp = value;
        this.zeilenbegrenzungAnwenden();
    }
    get lineClamp() {
        return this._lineClamp;
    }
    _lineClamp = null;
    zeilenbegrenzungGesetzt = false;
    /**
     * Gibt an, ob der Tooltip geöffnet bleiben soll, wenn der Mauszeiger über dem Tooltip ist.
     *
     * Standard: false
     *
     * @type {boolean}
     * @memberof ToolTipRendererDirective
     */
    keepOnTooltipHover = false;
    /**
     * Gibt an, wie lange gewartet werden soll, bevor der Tooltip angezeigt wird.
     *
     * Wert in Millisekunden
     *
     * Standard: 0
     *
     * @type {number}
     * @memberof ToolTipRendererDirective
     */
    showDelay = 0;
    /**
     * Gibt an, wie lange gewartet werden soll, bevor der Tooltip geschlossen wird.
     *
     * Wert in Millisekunden
     *
     * Standard: 0
     *
     * @type {number}
     * @memberof ToolTipRendererDirective
     */
    hideDelay = 0;
    /**
     * Zeigt den Tooltip auch, wenn das Element per Tastatur fokussiert wird (nicht bei Fokus durch Mausklick).
     * Wirkt nur, wenn das Element selbst fokussierbar ist.
     *
     * Standard: true
     *
     * @type {boolean}
     * @memberof ToolTipRendererDirective
     */
    showOnFocus = true;
    _overlayRef;
    disabled = true;
    tooltipRef;
    origin;
    constructor(_overlay, _overlayPositionBuilder, _elementRef, renderer) {
        this._overlay = _overlay;
        this._overlayPositionBuilder = _overlayPositionBuilder;
        this._elementRef = _elementRef;
        this.renderer = renderer;
    }
    ngOnInit() {
        if (!this._showToolTip) {
            this.closeToolTip();
            return;
        }
        // Standardwerte sind für Position 'bottom'
        let overlayY = "top";
        let offsetY = 5;
        let originY = "bottom";
        let originX = "center";
        let overlayX = "center";
        let offsetX = 0;
        if (this.position === "top") {
            originY = "top";
            overlayY = "bottom";
            offsetY = -5;
        }
        if (this.position === "left") {
            originY = "center";
            overlayY = "center";
            offsetY = 0;
            originX = "start";
            overlayX = "end";
            offsetX = -5;
        }
        if (this.position === "right") {
            originY = "center";
            overlayY = "center";
            offsetY = 0;
            originX = "end";
            overlayX = "start";
            offsetX = 5;
        }
        this.origin = {
            originX: originX,
            originY: originY,
            overlayX: overlayX,
            overlayY: overlayY,
            offsetY: offsetY,
            offsetX: offsetX
        };
        // const positionStrategy = this._overlayPositionBuilder
        //                               .flexibleConnectedTo(this._elementRef)
        //                               .withPositions([{
        //                                                 originX: originX,
        //                                                 originY: originY,
        //                                                 overlayX: overlayX,
        //                                                 overlayY: overlayY,
        //                                                 offsetY: offsetY,
        //                                                 offsetX: offsetX
        //                                             }]);
        // this._overlayRef = this._overlay.create({ positionStrategy });
    }
    /**
     * This method will be called whenever the mouse enters in the Host element
     * i.e. where this directive is applied
     * This method will show the tooltip by instantiating the CustomToolTipComponent and attaching to the overlay
     */
    show() {
        if (!this._showToolTip || !this.text || this.text === '') {
            return;
        }
        if (this.showIfTruncated) {
            const element = this._elementRef.nativeElement;
            // Bisheriger Weg ohne line-clamp-Input: Klasse mit "ellipsis" plus -webkit-line-clamp als Inline-Style
            const altesZeilenMuster = element.style.webkitLineClamp !== '' && element.classList?.value?.includes('ellipsis');
            this.disabled = this._lineClamp || altesZeilenMuster
                ? element.scrollHeight <= element.clientHeight
                : element.scrollWidth <= element.clientWidth;
        }
        else if (this.showOnTruncatedElement) {
            this.disabled = this.showOnTruncatedElement.scrollWidth <= this.showOnTruncatedElement.clientWidth;
        }
        else {
            this.disabled = false;
        }
        if (!this.disabled && !this._overlayRef) {
            const positionStrategy = this._overlayPositionBuilder
                .flexibleConnectedTo(this._elementRef)
                .withPositions([this.origin]);
            this._overlayRef = this._overlay.create({ positionStrategy });
        }
        //attach the component if it has not already attached to the overlay
        if (!this.disabled && this._overlayRef && !this._overlayRef.hasAttached()) {
            setTimeout(() => {
                this.tooltipRef = this._overlayRef.attach(new ComponentPortal(MrdTooltipComponent));
                this.tooltipRef.instance.text = this.text;
                this.tooltipRef.instance.contentTemplate = this.contentTemplate;
                this.tooltipRef.instance.defaultStyle = this.defaultStyle;
                if (this.keepOnTooltipHover) {
                    this.tooltipRef.location.nativeElement.onmouseleave = () => {
                        this.closeToolTip();
                    };
                }
            }, this.showDelay);
        }
    }
    isMouseOverTooltip(event) {
        // Überprüfe, ob der Mauszeiger sich über dem Tooltip befindet
        if (!this.tooltipRef) {
            return false;
        }
        const tooltipRect = this.tooltipRef.location.nativeElement.getBoundingClientRect();
        return (event.clientX + 10 >= tooltipRect.left &&
            event.clientX - 10 <= tooltipRect.right &&
            event.clientY + 10 >= tooltipRect.top &&
            event.clientY - 10 <= tooltipRect.bottom);
    }
    /**
     * This method will be called when the mouse goes out of the host element
     * i.e. where this directive is applied
     * This method will close the tooltip by detaching the overlay from the view
     */
    hide(event) {
        if (this.tooltipRef && this.keepOnTooltipHover && event) {
            setTimeout(() => {
                if (!this.isMouseOverTooltip(event)) {
                    this.closeToolTip();
                }
                else {
                    this.tooltipRef.location.nativeElement.onmouseleave = () => {
                        this.closeToolTip();
                    };
                }
            }, 200);
        }
        else {
            this.closeToolTip();
        }
    }
    zeigenBeiFokus() {
        // :focus-visible nur bei Tastaturfokus; nach einem Mausklick bliebe der Tooltip sonst bis zum Blur stehen
        if (this.showOnFocus && this.istTastaturFokus()) {
            this.show();
        }
    }
    schliessenBeiBlur() {
        // Ohne showOnFocus bleibt ein per Maus geöffneter Tooltip unberührt
        if (this.showOnFocus) {
            this.closeToolTip();
        }
    }
    /** Escape schließt den Tooltip, ohne den Fokus zu verschieben */
    schliessenBeiEscape() {
        this.closeToolTip();
    }
    istTastaturFokus() {
        try {
            return this._elementRef.nativeElement.matches(':focus-visible');
        }
        catch {
            // Browser ohne :focus-visible
            return false;
        }
    }
    /**
     * Destroy lifecycle event handler
     * This method will make sure to close the tooltip
     */
    ngOnDestroy() {
        this.closeToolTip();
    }
    zeilenbegrenzungAnwenden() {
        const element = this._elementRef.nativeElement;
        if (this._lineClamp) {
            this.renderer.setStyle(element, 'display', '-webkit-box');
            this.renderer.setStyle(element, '-webkit-box-orient', 'vertical', RendererStyleFlags2.DashCase);
            this.renderer.setStyle(element, '-webkit-line-clamp', String(this._lineClamp), RendererStyleFlags2.DashCase);
            this.renderer.setStyle(element, 'overflow', 'hidden');
            this.zeilenbegrenzungGesetzt = true;
        }
        else if (this.zeilenbegrenzungGesetzt) {
            this.renderer.removeStyle(element, 'display');
            this.renderer.removeStyle(element, '-webkit-box-orient', RendererStyleFlags2.DashCase);
            this.renderer.removeStyle(element, '-webkit-line-clamp', RendererStyleFlags2.DashCase);
            this.renderer.removeStyle(element, 'overflow');
            this.zeilenbegrenzungGesetzt = false;
        }
    }
    /**
     * This method will close the tooltip by detaching the component from the overlay
     */
    closeToolTip() {
        if (this._overlayRef) {
            const overlayRef = this._overlayRef;
            setTimeout(() => {
                // Mehrfaches Schließen (z. B. Blur und Mouseleave) darf nicht auf ein schon entferntes Overlay zugreifen
                if (this._overlayRef !== overlayRef) {
                    return;
                }
                overlayRef.detach();
                overlayRef.dispose();
                this._overlayRef = null;
            }, this.hideDelay);
        }
    }
    /** @nocollapse */ static ɵfac = function ToolTipRendererDirective_Factory(t) { return new (t || ToolTipRendererDirective)(i0.ɵɵdirectiveInject(i1.Overlay), i0.ɵɵdirectiveInject(i1.OverlayPositionBuilder), i0.ɵɵdirectiveInject(i0.ElementRef), i0.ɵɵdirectiveInject(i0.Renderer2)); };
    /** @nocollapse */ static ɵdir = /** @pureOrBreakMyCode */ i0.ɵɵdefineDirective({ type: ToolTipRendererDirective, selectors: [["", "mrdToolTip", ""]], hostBindings: function ToolTipRendererDirective_HostBindings(rf, ctx) { if (rf & 1) {
            i0.ɵɵlistener("mouseenter", function ToolTipRendererDirective_mouseenter_HostBindingHandler() { return ctx.show(); })("mouseleave", function ToolTipRendererDirective_mouseleave_HostBindingHandler($event) { return ctx.hide($event); })("focus", function ToolTipRendererDirective_focus_HostBindingHandler() { return ctx.zeigenBeiFokus(); })("blur", function ToolTipRendererDirective_blur_HostBindingHandler() { return ctx.schliessenBeiBlur(); })("keydown.escape", function ToolTipRendererDirective_keydown_escape_HostBindingHandler() { return ctx.schliessenBeiEscape(); });
        } }, inputs: { showToolTip: "showToolTip", text: ["mrdToolTip", "text"], contentTemplate: "contentTemplate", defaultStyle: "defaultStyle", position: "position", showIfTruncated: ["showIfTruncated", "showIfTruncated", booleanAttribute], showOnTruncatedElement: "showOnTruncatedElement", lineClamp: ["line-clamp", "lineClamp", zeilenAnzahlAttribute], keepOnTooltipHover: ["keepOnTooltipHover", "keepOnTooltipHover", booleanAttribute], showDelay: ["showDelay", "showDelay", numberAttribute], hideDelay: ["hideDelay", "hideDelay", numberAttribute], showOnFocus: ["showOnFocus", "showOnFocus", booleanAttribute] }, exportAs: ["mrdToolTip"], features: [i0.ɵɵInputTransformsFeature] });
}
(function () { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(ToolTipRendererDirective, [{
        type: Directive,
        args: [{
                selector: '[mrdToolTip]',
                exportAs: 'mrdToolTip'
            }]
    }], function () { return [{ type: i1.Overlay }, { type: i1.OverlayPositionBuilder }, { type: i0.ElementRef }, { type: i0.Renderer2 }]; }, { showToolTip: [{
            type: Input
        }], text: [{
            type: Input,
            args: [`mrdToolTip`]
        }], contentTemplate: [{
            type: Input
        }], defaultStyle: [{
            type: Input
        }], position: [{
            type: Input
        }], showIfTruncated: [{
            type: Input,
            args: [{ transform: booleanAttribute }]
        }], showOnTruncatedElement: [{
            type: Input
        }], lineClamp: [{
            type: Input,
            args: [{ alias: 'line-clamp', transform: zeilenAnzahlAttribute }]
        }], keepOnTooltipHover: [{
            type: Input,
            args: [{ transform: booleanAttribute }]
        }], showDelay: [{
            type: Input,
            args: [{ transform: numberAttribute }]
        }], hideDelay: [{
            type: Input,
            args: [{ transform: numberAttribute }]
        }], showOnFocus: [{
            type: Input,
            args: [{ transform: booleanAttribute }]
        }], show: [{
            type: HostListener,
            args: ['mouseenter']
        }], hide: [{
            type: HostListener,
            args: ['mouseleave', ['$event']]
        }], zeigenBeiFokus: [{
            type: HostListener,
            args: ['focus']
        }], schliessenBeiBlur: [{
            type: HostListener,
            args: ['blur']
        }], schliessenBeiEscape: [{
            type: HostListener,
            args: ['keydown.escape']
        }] }); })();
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidG9vbC10aXAtcmVuZGVyZXIuZGlyZWN0aXZlLmpzIiwic291cmNlUm9vdCI6IiIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vcHJvamVjdHMvbXJkLWNvcmUtdWkvc3JjL2xpYi9tb2R1bGVzL21yZC10b29sdGlwL2NvbW1vbi9kaXJlY3RpdmUvdG9vbC10aXAtcmVuZGVyZXIvdG9vbC10aXAtcmVuZGVyZXIuZGlyZWN0aXZlLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBLE9BQU8sRUFBRSxtQkFBbUIsRUFBRSxNQUFNLHlEQUF5RCxDQUFDO0FBQzlGLE9BQU8sRUFBZ0IsU0FBUyxFQUFFLFlBQVksRUFBRSxLQUFLLEVBQXNDLG1CQUFtQixFQUFFLGdCQUFnQixFQUFFLGVBQWUsRUFBRSxNQUFNLGVBQWUsQ0FBQztBQUN6SyxPQUFPLEVBQUUsZUFBZSxFQUFFLE1BQU0scUJBQXFCLENBQUM7OztBQUd0RCwyR0FBMkc7QUFDM0csTUFBTSxVQUFVLHFCQUFxQixDQUFDLEtBQXlDO0lBQzdFLElBQUksS0FBSyxLQUFLLEVBQUUsRUFBRTtRQUNoQixPQUFPLENBQUMsQ0FBQztLQUNWO0lBQ0QsTUFBTSxNQUFNLEdBQUcsTUFBTSxDQUFDLEtBQUssQ0FBQyxDQUFDO0lBQzdCLE9BQU8sS0FBSyxLQUFLLElBQUksSUFBSSxLQUFLLEtBQUssU0FBUyxJQUFJLE1BQU0sR0FBRyxDQUFDLENBQUMsQ0FBQyxDQUFDLElBQUksQ0FBQyxLQUFLLENBQUMsTUFBTSxDQUFDLENBQUMsQ0FBQyxDQUFDLElBQUksQ0FBQztBQUN6RixDQUFDO0FBTUQsTUFBTSxPQUFPLHdCQUF3QjtJQTBJekI7SUFDQTtJQUNBO0lBQ0E7SUEzSVY7Ozs7T0FJRztJQUNILElBQWEsV0FBVyxDQUFDLEtBQUs7UUFDNUIsSUFBSSxDQUFDLFlBQVksR0FBRyxLQUFLLENBQUM7UUFDMUIsSUFBSSxDQUFDLFFBQVEsRUFBRSxDQUFDO0lBQ2xCLENBQUM7SUFBQSxDQUFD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WyJpbXBvcnQgeyBNcmRUb29sdGlwQ29tcG9uZW50IH0gZnJvbSAnLi8uLi8uLi8uLi9jb21wb25lbnRzL21yZC10b29sdGlwL21yZC10b29sdGlwLmNvbXBvbmVudCc7XHJcbmltcG9ydCB7IENvbXBvbmVudFJlZiwgRGlyZWN0aXZlLCBIb3N0TGlzdGVuZXIsIElucHV0LCBUZW1wbGF0ZVJlZiwgRWxlbWVudFJlZiwgUmVuZGVyZXIyLCBSZW5kZXJlclN0eWxlRmxhZ3MyLCBib29sZWFuQXR0cmlidXRlLCBudW1iZXJBdHRyaWJ1dGUgfSBmcm9tICdAYW5ndWxhci9jb3JlJztcclxuaW1wb3J0IHsgQ29tcG9uZW50UG9ydGFsIH0gZnJvbSAnQGFuZ3VsYXIvY2RrL3BvcnRhbCc7XHJcbmltcG9ydCB7IENvbm5lY3RlZFBvc2l0aW9uLCBGbGV4aWJsZUNvbm5lY3RlZFBvc2l0aW9uU3RyYXRlZ3ksIE92ZXJsYXksIE92ZXJsYXlQb3NpdGlvbkJ1aWxkZXIsIE92ZXJsYXlSZWYgfSBmcm9tICdAYW5ndWxhci9jZGsvb3ZlcmxheSc7XHJcblxyXG4vKiogYGxpbmUtY2xhbXBgIG9obmUgV2VydCBzdGVodCBmdWVyIGVpbmUgWmVpbGU7IG51bGwsIDAgb2RlciB1bmd1ZWx0aWdlIFdlcnRlIGhlYmVuIGRpZSBCZWdyZW56dW5nIGF1ZiAqL1xyXG5leHBvcnQgZnVuY3Rpb24gemVpbGVuQW56YWhsQXR0cmlidXRlKHZhbHVlOiBudW1iZXIgfCBzdHJpbmcgfCBudWxsIHwgdW5kZWZpbmVkKTogbnVtYmVyIHwgbnVsbCB7XHJcbiAgaWYgKHZhbHVlID09PSAnJykge1xyXG4gICAgcmV0dXJuIDE7XHJcbiAgfVxyXG4gIGNvbnN0IGFuemFobCA9IE51bWJlcih2YWx1ZSk7XHJcbiAgcmV0dXJuIHZhbHVlICE9PSBudWxsICYmIHZhbHVlICE9PSB1bmRlZmluZWQgJiYgYW56YWhsID4gMCA/IE1hdGguZmxvb3IoYW56YWhsKSA6IG51bGw7XHJcbn1cclxuXHJcbkBEaXJlY3RpdmUoe1xyXG4gIHNlbGVjdG9yOiAnW21yZFRvb2xUaXBdJyxcclxuICBleHBvcnRBczogJ21yZFRvb2xUaXAnXHJcbn0pXHJcbmV4cG9ydCBjbGFzcyBUb29sVGlwUmVuZGVyZXJEaXJlY3RpdmUge1xyXG5cclxuICAvKipcclxuICAgKiBHaWJ0IGFuLCBvYiBkZXIgVG9vbHRpcCBhbmdlemVpZ3Qgd2VyZGVuIHNvbGxcclxuICAgKlxyXG4gICAqIEBtZW1iZXJvZiBUb29sVGlwUmVuZGVyZXJEaXJlY3RpdmVcclxuICAgKi9cclxuICBASW5wdXQoKSBzZXQgc2hvd1Rvb2xUaXAodmFsdWUpIHtcclxuICAgIHRoaXMuX3Nob3dUb29sVGlwID0gdmFsdWU7XHJcbiAgICB0aGlzLm5nT25Jbml0KCk7XHJcbiAgfTtcclxuICBwcml2YXRlIF9zaG93VG9vbFRpcDogYm9vbGVhbiA9IHRydWU7XHJcblxyXG4gIC8qKlxyXG4gICAqIERlciBUZXh0LCBkZXIgaW0gVG9vbHRpcCBhbmdlemVpZ3Qgd2VyZGVuIHNvbGxcclxuICAgKlxyXG4gICAqIEB0eXBlIHtzdHJpbmd9XHJcbiAgICogQG1lbWJlcm9mIFRvb2xUaXBSZW5kZXJlckRpcmVjdGl2ZVxyXG4gICAqL1xyXG4gIEBJbnB1dChgbXJkVG9vbFRpcGApIHRleHQ6IHN0cmluZ3x1bmRlZmluZWQ7XHJcblxyXG4gIC8qKlxyXG4gICAqIEVpbiBlaWdlbmVzIFRlbXBsYXRlLCBkYXMgaW0gVG9vbHRpcCBhbmdlemVpZ3Qgd2VyZGVuIHNvbGxcclxuICAgKlxyXG4gICAqIEB0eXBlIHtUZW1wbGF0ZVJlZjxhbnk+fVxyXG4gICAqIEBtZW1iZXJvZiBUb29sVGlwUmVuZGVyZXJEaXJlY3RpdmVcclxuICAgKi9cclxuICBASW5wdXQoKSBjb250ZW50VGVtcGxhdGU6IFRlbXBsYXRlUmVmPGFueT47XHJcblxyXG4gIC8qKlxyXG4gICAqIEdpYnQgYW4sIG9iIGRlciBTdGFuZGFyZC1TdHlsZSBkZXMgVG9vbHRpcHMgdmVyd2VuZGV0IHdlcmRlbiBzb2xsLlxyXG4gICAqXHJcbiAgICogU3RhbmRhcmQ6IHRydWVcclxuICAgKlxyXG4gICAqIEB0eXBlIHtib29sZWFufVxyXG4gICAqIEBtZW1iZXJvZiBUb29sVGlwUmVuZGVyZXJEaXJlY3RpdmVcclxuICAgKi9cclxuICBASW5wdXQoKSBkZWZhdWx0U3R5bGU6IGJvb2xlYW4gPSB0cnVlO1xyXG5cclxuICAvKipcclxuICAgKiBEaWUgUG9zaXRpb24sIGFuIGRlciBkZXIgVG9vbHRpcCBhbmdlemVpZ3Qgd2VyZGVuIHNvbGwuXHJcbiAgICpcclxuICAgKiBTdGFuZGFyZDogJ2JvdHRvbSdcclxuICAgKlxyXG4gICAqIEB0eXBlIHsoJ3RvcCcgfCAnYm90dG9tJyB8ICdsZWZ0JyB8ICdyaWdodCcpfVxyXG4gICAqIEBtZW1iZXJvZiBUb29sVGlwUmVuZGVyZXJEaXJlY3RpdmVcclxuICAgKi9cclxuICBASW5wdXQoKSBwb3NpdGlvbjogJ3RvcCcgfCAnYm90dG9tJyB8ICdsZWZ0JyB8ICdyaWdodCcgPSAnYm90dG9tJztcclxuXHJcbiAgLyoqXHJcbiAgICogR2lidCBhbiwgb2IgZGVyIFRvb2x0aXAgbnVyIGFuZ2V6ZWlndCB3ZXJkZW4gc29sbCwgd2VubiBkZXIgVGV4dCBhYmdlc2Nobml0dGVuIHdpcmQuXHJcbiAgICpcclxuICAgKiBTdGFuZGFyZDogZmFsc2VcclxuICAgKlxyXG4gICAqIEB0eXBlIHtib29sZWFufVxyXG4gICAqIEBtZW1iZXJvZiBUb29sVGlwUmVuZGVyZXJEaXJlY3RpdmVcclxuICAgKi9cclxuICBASW5wdXQoe3RyYW5zZm9ybTogYm9vbGVhbkF0dHJpYnV0ZX0pIHNob3dJZlRydW5jYXRlZDogYm9vbGVhbiA9IGZhbHNlO1xyXG5cclxuICAvKipcclxuICAgKiBXZW5uIGdlc2V0enQsIHdpcmQgZGVyIFRvb2x0aXAgbnVyIGFuZ2V6ZWlndCwgd2VubiBkZXIgSW5oYWx0IGRlcyBFbGVtZW50cyBhYmdlc2Nobml0dGVuIHdpcmRcclxuICAgKlxyXG4gICAqIEB0eXBlIHtIVE1MRWxlbWVudH1cclxuICAgKiBAbWVtYmVyb2YgVG9vbFRpcFJlbmRlcmVyRGlyZWN0aXZlXHJcbiAgICovXHJcbiAgQElucHV0KCkgc2hvd09uVHJ1bmNhdGVkRWxlbWVudDogSFRNTEVsZW1lbnQ7XHJcblxyXG4gIC8qKlxyXG4gICAqIEJlZ3Jlbnp0IGRlbiBJbmhhbHQgYXVmIGhvZWNoc3RlbnMgc28gdmllbGUgWmVpbGVuIHVuZCBrdWVyenQgaWhuIG1pdCBcIuKAplwiLlxyXG4gICAqIFp1c2FtbWVuIG1pdCBgc2hvd0lmVHJ1bmNhdGVkYCBlcnNjaGVpbnQgZGVyIFRvb2x0aXAgbnVyLCB3ZW5uIFRleHQgYWJnZXNjaG5pdHRlbiBpc3QuXHJcbiAgICogRGllIERpcmVrdGl2ZSBzZXR6dCBkYWZ1ZXIgYGRpc3BsYXk6IC13ZWJraXQtYm94YCBhbSBFbGVtZW50LlxyXG4gICAqXHJcbiAgICogQmVpc3BpZWw6IGA8c3BhbiBbbXJkVG9vbFRpcF09XCJ0ZXh0XCIgc2hvd0lmVHJ1bmNhdGVkIFtsaW5lLWNsYW1wXT1cIjJcIj57e3RleHR9fTwvc3Bhbj5gXHJcbiAgICovXHJcbiAgQElucHV0KHthbGlhczogJ2xpbmUtY2xhbXAnLCB0cmFuc2Zvcm06IHplaWxlbkFuemFobEF0dHJpYnV0ZX0pIHNldCBsaW5lQ2xhbXAodmFsdWU6IG51bWJlciB8IG51bGwpIHtcclxuICAgIHRoaXMuX2xpbmVDbGFtcCA9IHZhbHVlO1xyXG4gICAgdGhpcy56ZWlsZW5iZWdyZW56dW5nQW53ZW5kZW4oKTtcclxuICB9XHJcbiAgcHVibGljIGdldCBsaW5lQ2xhbXAoKTogbnVtYmVyIHwgbnVsbCB7XHJcbiAgICByZXR1cm4gdGhpcy5fbGluZUNsYW1wO1xyXG4gIH1cclxuICBwcml2YXRlIF9saW5lQ2xhbXA6IG51bWJlciB8IG51bGwgPSBudWxsO1xyXG5cclxuICBwcml2YXRlIHplaWxlbmJlZ3Jlbnp1bmdHZXNldHp0OiBib29sZWFuID0gZmFsc2U7XHJcblxyXG4gIC8qKlxyXG4gICAqIEdpYnQgYW4sIG9iIGRlciBUb29sdGlwIGdlw7ZmZm5ldCBibGVpYmVuIHNvbGwsIHdlbm4gZGVyIE1hdXN6ZWlnZXIgw7xiZXIgZGVtIFRvb2x0aXAgaXN0LlxyXG4gICAqXHJcbiAgICogU3RhbmRhcmQ6IGZhbHNlXHJcbiAgICpcclxuICAgKiBAdHlwZSB7Ym9vbGVhbn1cclxuICAgKiBAbWVtYmVyb2YgVG9vbFRpcFJlbmRlcmVyRGlyZWN0aXZlXHJcbiAgICovXHJcbiAgQElucHV0KHt0cmFuc2Zvcm06IGJvb2xlYW5BdHRyaWJ1dGV9KSBrZWVwT25Ub29sdGlwSG92ZXI6IGJvb2xlYW4gPSBmYWxzZTtcclxuXHJcbiAgLyoqXHJcbiAgICogR2lidCBhbiwgd2llIGxhbmdlIGdld2FydGV0IHdlcmRlbiBzb2xsLCBiZXZvciBkZXIgVG9vbHRpcCBhbmdlemVpZ3Qgd2lyZC5cclxuICAgKlxyXG4gICAqIFdlcnQgaW4gTWlsbGlzZWt1bmRlblxyXG4gICAqXHJcbiAgICogU3RhbmRhcmQ6IDBcclxuICAgKlxyXG4gICAqIEB0eXBlIHtudW1iZXJ9XHJcbiAgICogQG1lbWJlcm9mIFRvb2xUaXBSZW5kZXJlckRpcmVjdGl2ZVxyXG4gICAqL1xyXG4gIEBJbnB1dCh7dHJhbnNmb3JtOiBudW1iZXJBdHRyaWJ1dGV9KSBzaG93RGVsYXk6IG51bWJlciA9IDA7XHJcbiAgLyoqXHJcbiAgICogR2lidCBhbiwgd2llIGxhbmdlIGdld2FydGV0IHdlcmRlbiBzb2xsLCBiZXZvciBkZXIgVG9vbHRpcCBnZXNjaGxvc3NlbiB3aXJkLlxyXG4gICAqXHJcbiAgICogV2VydCBpbiBNaWxsaXNla3VuZGVuXHJcbiAgICpcclxuICAgKiBTdGFuZGFyZDogMFxyXG4gICAqXHJcbiAgICogQHR5cGUge251bWJlcn1cclxuICAgKiBAbWVtYmVyb2YgVG9vbFRpcFJlbmRlcmVyRGlyZWN0aXZlXHJcbiAgICovXHJcbiAgQElucHV0KHt0cmFuc2Zvcm06IG51bWJlckF0dHJpYnV0ZX0pIGhpZGVEZWxheTogbnVtYmVyID0gMDtcclxuXHJcbiAgLyoqXHJcbiAgICogWmVpZ3QgZGVuIFRvb2x0aXAgYXVjaCwgd2VubiBkYXMgRWxlbWVudCBwZXIgVGFzdGF0dXIgZm9rdXNzaWVydCB3aXJkIChuaWNodCBiZWkgRm9rdXMgZHVyY2ggTWF1c2tsaWNrKS5cclxuICAgKiBXaXJrdCBudXIsIHdlbm4gZGFzIEVsZW1lbnQgc2VsYnN0IGZva3Vzc2llcmJhciBpc3QuXHJcbiAgICpcclxuICAgKiBTdGFuZGFyZDogdHJ1ZVxyXG4gICAqXHJcbiAgICogQHR5cGUge2Jvb2xlYW59XHJcbiAgICogQG1lbWJlcm9mIFRvb2xUaXBSZW5kZXJlckRpcmVjdGl2ZVxyXG4gICAqL1xyXG4gIEBJbnB1dCh7dHJhbnNmb3JtOiBib29sZWFuQXR0cmlidXRlfSkgc2hvd09uRm9jdXM6IGJvb2xlYW4gPSB0cnVlO1xyXG5cclxuICBwcml2YXRlIF9vdmVybGF5UmVmOiBPdmVybGF5UmVmO1xyXG5cclxuICBwcml2YXRlIGRpc2FibGVkOiBib29sZWFuID0gdHJ1ZTtcclxuXHJcbiAgcHJpdmF0ZSB0b29sdGlwUmVmOiBDb21wb25lbnRSZWY8TXJkVG9vbHRpcENvbXBvbmVudD47XHJcblxyXG4gIHByaXZhdGUgb3JpZ2luOiBDb25uZWN0ZWRQb3NpdGlvbjtcclxuXHJcbiAgY29uc3RydWN0b3IoXHJcbiAgICBwcml2YXRlIF9vdmVybGF5OiBPdmVybGF5LFxyXG4gICAgcHJpdmF0ZSBfb3ZlcmxheVBvc2l0aW9uQnVpbGRlcjogT3ZlcmxheVBvc2l0aW9uQnVpbGRlcixcclxuICAgIHByaXZhdGUgX2VsZW1lbnRSZWY6IEVsZW1lbnRSZWYsXHJcbiAgICBwcml2YXRlIHJlbmRlcmVyOiBSZW5kZXJlcjJcclxuICApIHsgfVxyXG5cclxuICBuZ09uSW5pdCgpIHtcclxuXHJcbiAgICBpZiAoIXRoaXMuX3Nob3dUb29sVGlwKSB7XHJcbiAgICAgIHRoaXMuY2xvc2VUb29sVGlwKCk7XHJcbiAgICAgIHJldHVybjtcclxuICAgIH1cclxuXHJcbiAgICAvLyBTdGFuZGFyZHdlcnRlIHNpbmQgZsO8ciBQb3NpdGlvbiAnYm90dG9tJ1xyXG4gICAgbGV0IG92ZXJsYXlZOiBcInRvcFwiIHwgXCJib3R0b21cIiB8IFwiY2VudGVyXCIgPSBcInRvcFwiO1xyXG4gICAgbGV0IG9mZnNldFkgPSA1O1xyXG4gICAgbGV0IG9yaWdpblk6IFwidG9wXCIgfCBcImJvdHRvbVwiIHwgXCJjZW50ZXJcIiA9IFwiYm90dG9tXCI7XHJcbiAgICBsZXQgb3JpZ2luWDogXCJzdGFydFwiIHwgXCJlbmRcIiB8IFwiY2VudGVyXCIgPSBcImNlbnRlclwiO1xyXG4gICAgbGV0IG92ZXJsYXlYOiBcInN0YXJ0XCIgfCBcImVuZFwiIHwgXCJjZW50ZXJcIiA9IFwiY2VudGVyXCI7XHJcbiAgICBsZXQgb2Zmc2V0WCA9IDA7XHJcbiAgICBpZiAodGhpcy5wb3NpdGlvbiA9PT0gXCJ0b3BcIikge1xyXG4gICAgICBvcmlnaW5ZID0gXCJ0b3BcIjtcclxuICAgICAgb3ZlcmxheVkgPSBcImJvdHRvbVwiO1xyXG4gICAgICBvZmZzZXRZID0gLTU7XHJcbiAgICB9XHJcbiAgICBpZiAodGhpcy5wb3NpdGlvbiA9PT0gXCJsZWZ0XCIpIHtcclxuICAgICAgb3JpZ2luWSA9IFwiY2VudGVyXCI7XHJcbiAgICAgIG92ZXJsYXlZID0gXCJjZW50ZXJcIjtcclxuICAgICAgb2Zmc2V0WSA9IDA7XHJcbiAgICAgIG9yaWdpblggPSBcInN0YXJ0XCI7XHJcbiAgICAgIG92ZXJsYXlYID0gXCJlbmRcIjtcclxuICAgICAgb2Zmc2V0WCA9IC01O1xyXG4gICAgfVxyXG4gICAgaWYgKHRoaXMucG9zaXRpb24gPT09IFwicmlnaHRcIikge1xyXG4gICAgICBvcmlnaW5ZID0gXCJjZW50ZXJcIjtcclxuICAgICAgb3ZlcmxheVkgPSBcImNlbnRlclwiO1xyXG4gICAgICBvZmZzZXRZID0gMDtcclxuICAgICAgb3JpZ2luWCA9IFwiZW5kXCI7XHJcbiAgICAgIG92ZXJsYXlYID0gXCJzdGFydFwiO1xyXG4gICAgICBvZmZzZXRYID0gNTtcclxuICAgIH1cclxuXHJcbiAgICB0aGlzLm9yaWdpbiA9IHtcclxuICAgICAgb3JpZ2luWDogb3JpZ2luWCxcclxuICAgICAgb3JpZ2luWTogb3JpZ2luWSxcclxuICAgICAgb3ZlcmxheVg6IG92ZXJsYXlYLFxyXG4gICAgICBvdmVybGF5WTogb3ZlcmxheVksXHJcbiAgICAgIG9mZnNldFk6IG9mZnNldFksXHJcbiAgICAgIG9mZnNldFg6IG9mZnNldFhcclxuICAgIH07XHJcblxyXG4gICAgLy8gY29uc3QgcG9zaXRpb25TdHJhdGVneSA9IHRoaXMuX292ZXJsYXlQb3NpdGlvbkJ1aWxkZXJcclxuICAgIC8vICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIC5mbGV4aWJsZUNvbm5lY3RlZFRvKHRoaXMuX2VsZW1lbnRSZWYpXHJcbiAgICAvLyAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAud2l0aFBvc2l0aW9ucyhbe1xyXG4gICAgLy8gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgb3JpZ2luWDogb3JpZ2luWCxcclxuICAgIC8vICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIG9yaWdpblk6IG9yaWdpblksXHJcbiAgICAvLyAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBvdmVybGF5WDogb3ZlcmxheVgsXHJcbiAgICAvLyAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBvdmVybGF5WTogb3ZlcmxheVksXHJcbiAgICAvLyAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBvZmZzZXRZOiBvZmZzZXRZLFxyXG4gICAgLy8gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgb2Zmc2V0WDogb2Zmc2V0WFxyXG4gICAgLy8gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XSk7XHJcbiAgICAvLyB0aGlzLl9vdmVybGF5UmVmID0gdGhpcy5fb3ZlcmxheS5jcmVhdGUoeyBwb3NpdGlvblN0cmF0ZWd5IH0pO1xyXG4gIH1cclxuXHJcbiAgLyoqXHJcbiAgICogVGhpcyBtZXRob2Qgd2lsbCBiZSBjYWxsZWQgd2hlbmV2ZXIgdGhlIG1vdXNlIGVudGVycyBpbiB0aGUgSG9zdCBlbGVtZW50XHJcbiAgICogaS5lLiB3aGVyZSB0aGlzIGRpcmVjdGl2ZSBpcyBhcHBsaWVkXHJcbiAgICogVGhpcyBtZXRob2Qgd2lsbCBzaG93IHRoZSB0b29sdGlwIGJ5IGluc3RhbnRpYXRpbmcgdGhlIEN1c3RvbVRvb2xUaXBDb21wb25lbnQgYW5kIGF0dGFjaGluZyB0byB0aGUgb3ZlcmxheVxyXG4gICAqL1xyXG4gIEBIb3N0TGlzdGVuZXIoJ21vdXNlZW50ZXInKVxyXG4gIHNob3coKSB7XHJcbiAgICBpZiAoIXRoaXMuX3Nob3dUb29sVGlwIHx8ICF0aGlzLnRleHQgfHwgdGhpcy50ZXh0ID09PSAnJykge1xyXG4gICAgICByZXR1cm47XHJcbiAgICB9XHJcbiAgICBpZiAodGhpcy5zaG93SWZUcnVuY2F0ZWQpIHtcclxuICAgICAgY29uc3QgZWxlbWVudDogSFRNTEVsZW1lbnQgPSB0aGlzLl9lbGVtZW50UmVmLm5hdGl2ZUVsZW1lbnQ7XHJcbiAgICAgIC8vIEJpc2hlcmlnZXIgV2VnIG9obmUgbGluZS1jbGFtcC1JbnB1dDogS2xhc3NlIG1pdCBcImVsbGlwc2lzXCIgcGx1cyAtd2Via2l0LWxpbmUtY2xhbXAgYWxzIElubGluZS1TdHlsZVxyXG4gICAgICBjb25zdCBhbHRlc1plaWxlbk11c3RlciA9IGVsZW1lbnQuc3R5bGUud2Via2l0TGluZUNsYW1wICE9PSAnJyAmJiBlbGVtZW50LmNsYXNzTGlzdD8udmFsdWU/LmluY2x1ZGVzKCdlbGxpcHNpcycpO1xyXG4gICAgICB0aGlzLmRpc2FibGVkID0gdGhpcy5fbGluZUNsYW1wIHx8IGFsdGVzWmVpbGVuTXVzdGVyXHJcbiAgICAgICAgPyBlbGVtZW50LnNjcm9sbEhlaWdodCA8PSBlbGVtZW50LmNsaWVudEhlaWdodFxyXG4gICAgICAgIDogZWxlbWVudC5zY3JvbGxXaWR0aCA8PSBlbGVtZW50LmNsaWVudFdpZHRoO1xyXG4gICAgfSBlbHNlIGlmICh0aGlzLnNob3dPblRydW5jYXRlZEVsZW1lbnQpIHtcclxuICAgICAgdGhpcy5kaXNhYmxlZCA9IHRoaXMuc2hvd09uVHJ1bmNhdGVkRWxlbWVudC5zY3JvbGxXaWR0aCA8PSB0aGlzLnNob3dPblRydW5jYXRlZEVsZW1lbnQuY2xpZW50V2lkdGg7XHJcbiAgICB9IGVsc2Uge1xyXG4gICAgICB0aGlzLmRpc2FibGVkID0gZmFsc2U7XHJcbiAgICB9XHJcblxyXG4gICAgaWYgKCF0aGlzLmRpc2FibGVkICYmICF0aGlzLl9vdmVybGF5UmVmKSB7XHJcbiAgICAgIGNvbnN0IHBvc2l0aW9uU3RyYXRlZ3kgPSB0aGlzLl9vdmVybGF5UG9zaXRpb25CdWlsZGVyXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAuZmxleGlibGVDb25uZWN0ZWRUbyh0aGlzLl9lbGVtZW50UmVmKVxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgLndpdGhQb3NpdGlvbnMoW3RoaXMub3JpZ2luXSk7XHJcbiAgICAgIHRoaXMuX292ZXJsYXlSZWYgPSB0aGlzLl9vdmVybGF5LmNyZWF0ZSh7IHBvc2l0aW9uU3RyYXRlZ3kgfSk7XHJcbiAgICB9XHJcbiAgICBcclxuICAgIC8vYXR0YWNoIHRoZSBjb21wb25lbnQgaWYgaXQgaGFzIG5vdCBhbHJlYWR5IGF0dGFjaGVkIHRvIHRoZSBvdmVybGF5XHJcbiAgICBpZiAoIXRoaXMuZGlzYWJsZWQgJiYgdGhpcy5fb3ZlcmxheVJlZiAmJiAhdGhpcy5fb3ZlcmxheVJlZi5oYXNBdHRhY2hlZCgpKSB7XHJcbiAgICAgIFxyXG4gICAgICBzZXRUaW1lb3V0KCgpID0+IHtcclxuICAgICAgICB0aGlzLnRvb2x0aXBSZWYgPSB0aGlzLl9vdmVybGF5UmVmLmF0dGFjaChuZXcgQ29tcG9uZW50UG9ydGFsKE1yZFRvb2x0aXBDb21wb25lbnQpKTtcclxuICAgICAgICB0aGlzLnRvb2x0aXBSZWYuaW5zdGFuY2UudGV4dCA9IHRoaXMudGV4dDtcclxuICAgICAgICB0aGlzLnRvb2x0aXBSZWYuaW5zdGFuY2UuY29udGVudFRlbXBsYXRlID0gdGhpcy5jb250ZW50VGVtcGxhdGU7XHJcbiAgICAgICAgdGhpcy50b29sdGlwUmVmLmluc3RhbmNlLmRlZmF1bHRTdHlsZSA9IHRoaXMuZGVmYXVsdFN0eWxlO1xyXG5cclxuICAgICAgICBpZiAodGhpcy5rZWVwT25Ub29sdGlwSG92ZXIpIHtcclxuICAgICAgICAgIHRoaXMudG9vbHRpcFJlZi5sb2NhdGlvbi5uYXRpdmVFbGVtZW50Lm9ubW91c2VsZWF2ZSA9ICgpID0+IHtcclxuICAgICAgICAgICAgdGhpcy5jbG9zZVRvb2xUaXAoKTtcclxuICAgICAgICAgIH1cclxuICAgICAgICB9XHJcbiAgICAgIH0sIHRoaXMuc2hvd0RlbGF5KTtcclxuICAgIH1cclxuICB9XHJcblxyXG4gIHByaXZhdGUgaXNNb3VzZU92ZXJUb29sdGlwKGV2ZW50OiBNb3VzZUV2ZW50KTogYm9vbGVhbiB7XHJcbiAgICAvLyDDnGJlcnByw7xmZSwgb2IgZGVyIE1hdXN6ZWlnZXIgc2ljaCDDvGJlciBkZW0gVG9vbHRpcCBiZWZpbmRldFxyXG4gICAgaWYgKCF0aGlzLnRvb2x0aXBSZWYpIHtcclxuICAgICAgcmV0dXJuIGZhbHNlO1xyXG4gICAgfVxyXG4gICAgY29uc3QgdG9vbHRpcFJlY3QgPSB0aGlzLnRvb2x0aXBSZWYubG9jYXRpb24ubmF0aXZlRWxlbWVudC5nZXRCb3VuZGluZ0NsaWVudFJlY3QoKTtcclxuICAgIHJldHVybiAoXHJcbiAgICAgIGV2ZW50LmNsaWVudFggKyAxMCA+PSB0b29sdGlwUmVjdC5sZWZ0ICYmXHJcbiAgICAgIGV2ZW50LmNsaWVudFggLSAxMCA8PSB0b29sdGlwUmVjdC5yaWdodCAmJlxyXG4gICAgICBldmVudC5jbGllbnRZICsgMTAgPj0gdG9vbHRpcFJlY3QudG9wICYmXHJcbiAgICAgIGV2ZW50LmNsaWVudFkgLSAxMCA8PSB0b29sdGlwUmVjdC5ib3R0b21cclxuICAgICk7XHJcbiAgfVxyXG5cclxuICAvKipcclxuICAgKiBUaGlzIG1ldGhvZCB3aWxsIGJlIGNhbGxlZCB3aGVuIHRoZSBtb3VzZSBnb2VzIG91dCBvZiB0aGUgaG9zdCBlbGVtZW50XHJcbiAgICogaS5lLiB3aGVyZSB0aGlzIGRpcmVjdGl2ZSBpcyBhcHBsaWVkXHJcbiAgICogVGhpcyBtZXRob2Qgd2lsbCBjbG9zZSB0aGUgdG9vbHRpcCBieSBkZXRhY2hpbmcgdGhlIG92ZXJsYXkgZnJvbSB0aGUgdmlld1xyXG4gICAqL1xyXG4gIEBIb3N0TGlzdGVuZXIoJ21vdXNlbGVhdmUnLCBbJyRldmVudCddKVxyXG4gIGhpZGUoZXZlbnQ/OiBNb3VzZUV2ZW50KSB7XHJcbiAgICBpZiAodGhpcy50b29sdGlwUmVmICYmIHRoaXMua2VlcE9uVG9vbHRpcEhvdmVyICYmIGV2ZW50KSB7XHJcbiAgICAgIHNldFRpbWVvdXQoKCkgPT4ge1xyXG4gICAgICAgIGlmICghdGhpcy5pc01vdXNlT3ZlclRvb2x0aXAoZXZlbnQpKSB7XHJcbiAgICAgICAgICB0aGlzLmNsb3NlVG9vbFRpcCgpO1xyXG4gICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICB0aGlzLnRvb2x0aXBSZWYubG9jYXRpb24ubmF0aXZlRWxlbWVudC5vbm1vdXNlbGVhdmUgPSAoKSA9PiB7XHJcbiAgICAgICAgICAgIHRoaXMuY2xvc2VUb29sVGlwKCk7XHJcbiAgICAgICAgICB9XHJcbiAgICAgICAgfVxyXG4gICAgICB9LCAyMDApO1xyXG4gICAgfSBlbHNlIHtcclxuICAgICAgdGhpcy5jbG9zZVRvb2xUaXAoKTtcclxuICAgIH1cclxuICB9XHJcblxyXG4gIEBIb3N0TGlzdGVuZXIoJ2ZvY3VzJylcclxuICB6ZWlnZW5CZWlGb2t1cygpIHtcclxuICAgIC8vIDpmb2N1cy12aXNpYmxlIG51ciBiZWkgVGFzdGF0dXJmb2t1czsgbmFjaCBlaW5lbSBNYXVza2xpY2sgYmxpZWJlIGRlciBUb29sdGlwIHNvbnN0IGJpcyB6dW0gQmx1ciBzdGVoZW5cclxuICAgIGlmICh0aGlzLnNob3dPbkZvY3VzICYmIHRoaXMuaXN0VGFzdGF0dXJGb2t1cygpKSB7XHJcbiAgICAgIHRoaXMuc2hvdygpO1xyXG4gICAgfVxyXG4gIH1cclxuXHJcbiAgQEhvc3RMaXN0ZW5lcignYmx1cicpXHJcbiAgc2NobGllc3NlbkJlaUJsdXIoKSB7XHJcbiAgICAvLyBPaG5lIHNob3dPbkZvY3VzIGJsZWlidCBlaW4gcGVyIE1hdXMgZ2XDtmZmbmV0ZXIgVG9vbHRpcCB1bmJlcsO8aHJ0XHJcbiAgICBpZiAodGhpcy5zaG93T25Gb2N1cykge1xyXG4gICAgICB0aGlzLmNsb3NlVG9vbFRpcCgpO1xyXG4gICAgfVxyXG4gIH1cclxuXHJcbiAgLyoqIEVzY2FwZSBzY2hsaWXDn3QgZGVuIFRvb2x0aXAsIG9obmUgZGVuIEZva3VzIHp1IHZlcnNjaGllYmVuICovXHJcbiAgQEhvc3RMaXN0ZW5lcigna2V5ZG93bi5lc2NhcGUnKVxyXG4gIHNjaGxpZXNzZW5CZWlFc2NhcGUoKSB7XHJcbiAgICB0aGlzLmNsb3NlVG9vbFRpcCgpO1xyXG4gIH1cclxuXHJcbiAgcHJpdmF0ZSBpc3RUYXN0YXR1ckZva3VzKCk6IGJvb2xlYW4ge1xyXG4gICAgdHJ5IHtcclxuICAgICAgcmV0dXJuIHRoaXMuX2VsZW1lbnRSZWYubmF0aXZlRWxlbWVudC5tYXRjaGVzKCc6Zm9jdXMtdmlzaWJsZScpO1xyXG4gICAgfSBjYXRjaCB7XHJcbiAgICAgIC8vIEJyb3dzZXIgb2huZSA6Zm9jdXMtdmlzaWJsZVxyXG4gICAgICByZXR1cm4gZmFsc2U7XHJcbiAgICB9XHJcbiAgfVxyXG5cclxuICAvKipcclxuICAgKiBEZXN0cm95IGxpZmVjeWNsZSBldmVudCBoYW5kbGVyXHJcbiAgICogVGhpcyBtZXRob2Qgd2lsbCBtYWtlIHN1cmUgdG8gY2xvc2UgdGhlIHRvb2x0aXBcclxuICAgKi9cclxuICBuZ09uRGVzdHJveSgpIHtcclxuICAgIHRoaXMuY2xvc2VUb29sVGlwKCk7XHJcbiAgfVxyXG5cclxuICBwcml2YXRlIHplaWxlbmJlZ3Jlbnp1bmdBbndlbmRlbigpOiB2b2lkIHtcclxuICAgIGNvbnN0IGVsZW1lbnQ6IEhUTUxFbGVtZW50ID0gdGhpcy5fZWxlbWVudFJlZi5uYXRpdmVFbGVtZW50O1xyXG4gICAgaWYgKHRoaXMuX2xpbmVDbGFtcCkge1xyXG4gICAgICB0aGlzLnJlbmRlcmVyLnNldFN0eWxlKGVsZW1lbnQsICdkaXNwbGF5JywgJy13ZWJraXQtYm94Jyk7XHJcbiAgICAgIHRoaXMucmVuZGVyZXIuc2V0U3R5bGUoZWxlbWVudCwgJy13ZWJraXQtYm94LW9yaWVudCcsICd2ZXJ0aWNhbCcsIFJlbmRlcmVyU3R5bGVGbGFnczIuRGFzaENhc2UpO1xyXG4gICAgICB0aGlzLnJlbmRlcmVyLnNldFN0eWxlKGVsZW1lbnQsICctd2Via2l0LWxpbmUtY2xhbXAnLCBTdHJpbmcodGhpcy5fbGluZUNsYW1wKSwgUmVuZGVyZXJTdHlsZUZsYWdzMi5EYXNoQ2FzZSk7XHJcbiAgICAgIHRoaXMucmVuZGVyZXIuc2V0U3R5bGUoZWxlbWVudCwgJ292ZXJmbG93JywgJ2hpZGRlbicpO1xyXG4gICAgICB0aGlzLnplaWxlbmJlZ3Jlbnp1bmdHZXNldHp0ID0gdHJ1ZTtcclxuICAgIH0gZWxzZSBpZiAodGhpcy56ZWlsZW5iZWdyZW56dW5nR2VzZXR6dCkge1xyXG4gICAgICB0aGlzLnJlbmRlcmVyLnJlbW92ZVN0eWxlKGVsZW1lbnQsICdkaXNwbGF5Jyk7XHJcbiAgICAgIHRoaXMucmVuZGVyZXIucmVtb3ZlU3R5bGUoZWxlbWVudCwgJy13ZWJraXQtYm94LW9yaWVudCcsIFJlbmRlcmVyU3R5bGVGbGFnczIuRGFzaENhc2UpO1xyXG4gICAgICB0aGlzLnJlbmRlcmVyLnJlbW92ZVN0eWxlKGVsZW1lbnQsICctd2Via2l0LWxpbmUtY2xhbXAnLCBSZW5kZXJlclN0eWxlRmxhZ3MyLkRhc2hDYXNlKTtcclxuICAgICAgdGhpcy5yZW5kZXJlci5yZW1vdmVTdHlsZShlbGVtZW50LCAnb3ZlcmZsb3cnKTtcclxuICAgICAgdGhpcy56ZWlsZW5iZWdyZW56dW5nR2VzZXR6dCA9IGZhbHNlO1xyXG4gICAgfVxyXG4gIH1cclxuXHJcbiAgLyoqXHJcbiAgICogVGhpcyBtZXRob2Qgd2lsbCBjbG9zZSB0aGUgdG9vbHRpcCBieSBkZXRhY2hpbmcgdGhlIGNvbXBvbmVudCBmcm9tIHRoZSBvdmVybGF5XHJcbiAgICovXHJcbiAgcHJpdmF0ZSBjbG9zZVRvb2xUaXAoKSB7XHJcbiAgICBpZiAodGhpcy5fb3ZlcmxheVJlZikge1xyXG4gICAgICBjb25zdCBvdmVybGF5UmVmOiBPdmVybGF5UmVmID0gdGhpcy5fb3ZlcmxheVJlZjtcclxuICAgICAgc2V0VGltZW91dCgoKSA9PiB7XHJcbiAgICAgICAgLy8gTWVocmZhY2hlcyBTY2hsaWXDn2VuICh6LiBCLiBCbHVyIHVuZCBNb3VzZWxlYXZlKSBkYXJmIG5pY2h0IGF1ZiBlaW4gc2Nob24gZW50ZmVybnRlcyBPdmVybGF5IHp1Z3JlaWZlblxyXG4gICAgICAgIGlmICh0aGlzLl9vdmVybGF5UmVmICE9PSBvdmVybGF5UmVmKSB7XHJcbiAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG4gICAgICAgIG92ZXJsYXlSZWYuZGV0YWNoKCk7XHJcbiAgICAgICAgb3ZlcmxheVJlZi5kaXNwb3NlKCk7XHJcbiAgICAgICAgdGhpcy5fb3ZlcmxheVJlZiA9IG51bGw7XHJcbiAgICAgIH0sIHRoaXMuaGlkZURlbGF5KTtcclxuICAgIH1cclxuICB9XHJcbn1cclxuIl19