import { booleanAttribute, ChangeDetectionStrategy, Component, ContentChildren, EventEmitter, forwardRef, Input, Output } from '@angular/core';
import { BaseObject, SubscriptionHandler, Util } from 'mrd-core';
import { merge, Subject } from 'rxjs';
import { MRD_RADIO_GROUP } from '../../common/mrd-radio-group.token';
import { MrdRadioButtonComponent } from '../mrd-radio-button/mrd-radio-button.component';
import { controlBeobachten } from '../../../../common/util/control-beobachter';
import * as i0 from "@angular/core";
const _c0 = ["*"];
/**
 * Gruppe von Radio-Buttons: genau ein Wert ist gewaehlt. Bindung ueber `[(value)]` oder `[mrdFormControl]`.
 *
 * ```html
 * <mrd-radio-group [(value)]="sortierung" vertical>
 *   <mrd-radio-button value="datum">Datum</mrd-radio-button>
 *   <mrd-radio-button value="schlag">Schlagname</mrd-radio-button>
 * </mrd-radio-group>
 * ```
 */
export class MrdRadioGroupComponent extends BaseObject {
    cdr;
    buttons;
    /** Wert und Deaktivierung des Controls werden laufend uebernommen, auch nach setValue(), reset(), disable() und enable() */
    set formControl(control) {
        this.formularAbo?.unsubscribe();
        this.controlAbmelden?.();
        this.controlAbmelden = undefined;
        this._formControl = control;
        if (Util.isDefined(control)) {
            this.wertSetzen(control.value);
            const uebernehmen = () => this.wertSetzen(control.value);
            this.formularAbo = this.watch(merge(control.valueChanges, control.control.statusChanges), new SubscriptionHandler(uebernehmen));
            // Auch Aenderungen ohne Event (emitEvent: false)
            this.controlAbmelden = controlBeobachten(control.control, uebernehmen, uebernehmen);
        }
    }
    get formControl() {
        return this._formControl;
    }
    _formControl;
    formularAbo;
    controlAbmelden;
    set value(value) {
        this.wertSetzen(value);
    }
    get value() {
        return this._value;
    }
    _value;
    set disabled(value) {
        this._disabled = value;
        this.geaendert$.next();
    }
    get disabled() {
        return this._disabled || (Util.isDefined(this.formControl) && this.formControl.disabled);
    }
    _disabled = false;
    /** Buttons untereinander statt nebeneinander */
    vertical = false;
    /** Nur bei Auswahl durch den Benutzer, nicht beim Setzen von aussen */
    valueChange = new EventEmitter();
    geaendert$ = new Subject();
    geaendert = this.geaendert$.asObservable();
    constructor(cdr) {
        super();
        this.cdr = cdr;
    }
    ngOnDestroy() {
        this.controlAbmelden?.();
        super.ngOnDestroy();
    }
    auswaehlen(value) {
        if (this.disabled || value === this._value) {
            return;
        }
        this.wertSetzen(value);
        if (Util.isDefined(this.formControl)) {
            // dirty vor setValue, damit valueChanges-Abonnenten das Control schon als geaendert sehen
            this.formControl.markAsDirty();
            this.formControl.setValue(value);
            this.formControl.markAsTouched();
        }
        this.valueChange.emit(value);
    }
    weiter(von, richtung) {
        const waehlbar = (this.buttons?.toArray() ?? []).filter((button) => !button.disabled);
        if (waehlbar.length === 0) {
            return;
        }
        const index = waehlbar.findIndex((button) => button.value === von);
        const ziel = waehlbar[(index + richtung + waehlbar.length) % waehlbar.length];
        this.auswaehlen(ziel.value);
        ziel.fokussieren();
    }
    wertSetzen(value) {
        this._value = value;
        this.geaendert$.next();
        this.cdr.markForCheck();
    }
    /** @nocollapse */ static ɵfac = function MrdRadioGroupComponent_Factory(t) { return new (t || MrdRadioGroupComponent)(i0.ɵɵdirectiveInject(i0.ChangeDetectorRef)); };
    /** @nocollapse */ static ɵcmp = /** @pureOrBreakMyCode */ i0.ɵɵdefineComponent({ type: MrdRadioGroupComponent, selectors: [["mrd-radio-group"]], contentQueries: function MrdRadioGroupComponent_ContentQueries(rf, ctx, dirIndex) { if (rf & 1) {
            i0.ɵɵcontentQuery(dirIndex, MrdRadioButtonComponent, 5);
        } if (rf & 2) {
            let _t;
            i0.ɵɵqueryRefresh(_t = i0.ɵɵloadQuery()) && (ctx.buttons = _t);
        } }, hostAttrs: ["role", "radiogroup"], hostVars: 3, hostBindings: function MrdRadioGroupComponent_HostBindings(rf, ctx) { if (rf & 2) {
            i0.ɵɵattribute("aria-disabled", ctx.disabled);
            i0.ɵɵclassProp("vertical", ctx.vertical);
        } }, inputs: { formControl: ["mrdFormControl", "formControl"], value: "value", disabled: ["disabled", "disabled", booleanAttribute], vertical: ["vertical", "vertical", booleanAttribute] }, outputs: { valueChange: "valueChange" }, features: [i0.ɵɵProvidersFeature([{ provide: MRD_RADIO_GROUP, useExisting: forwardRef((() => MrdRadioGroupComponent)) }]), i0.ɵɵInputTransformsFeature, i0.ɵɵInheritDefinitionFeature], ngContentSelectors: _c0, decls: 1, vars: 0, template: function MrdRadioGroupComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵprojectionDef();
            i0.ɵɵprojection(0);
        } }, styles: ["[_nghost-%COMP%]{display:flex;flex-direction:row;flex-wrap:wrap;align-items:center;-moz-column-gap:1.5em;column-gap:1.5em;row-gap:.25em}.vertical[_nghost-%COMP%]{flex-direction:column;align-items:flex-start}"], changeDetection: 0 });
}
(function () { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(MrdRadioGroupComponent, [{
        type: Component,
        args: [{ selector: 'mrd-radio-group', host: {
                    'role': 'radiogroup',
                    '[class.vertical]': 'vertical',
                    '[attr.aria-disabled]': 'disabled'
                }, providers: [{ provide: MRD_RADIO_GROUP, useExisting: forwardRef((() => MrdRadioGroupComponent)) }], changeDetection: ChangeDetectionStrategy.OnPush, template: "<ng-content></ng-content>\r\n", styles: [":host{display:flex;flex-direction:row;flex-wrap:wrap;align-items:center;-moz-column-gap:1.5em;column-gap:1.5em;row-gap:.25em}:host.vertical{flex-direction:column;align-items:flex-start}\n"] }]
    }], function () { return [{ type: i0.ChangeDetectorRef }]; }, { buttons: [{
            type: ContentChildren,
            args: [MrdRadioButtonComponent, { descendants: true }]
        }], formControl: [{
            type: Input,
            args: ['mrdFormControl']
        }], value: [{
            type: Input
        }], disabled: [{
            type: Input,
            args: [{ transform: booleanAttribute }]
        }], vertical: [{
            type: Input,
            args: [{ transform: booleanAttribute }]
        }], valueChange: [{
            type: Output
        }] }); })();
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibXJkLXJhZGlvLWdyb3VwLmNvbXBvbmVudC5qcyIsInNvdXJjZVJvb3QiOiIiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uL3Byb2plY3RzL21yZC1jb3JlLXVpL3NyYy9saWIvbW9kdWxlcy9tcmQtcmFkaW8vY29tcG9uZW50cy9tcmQtcmFkaW8tZ3JvdXAvbXJkLXJhZGlvLWdyb3VwLmNvbXBvbmVudC50cyIsIi4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uL3Byb2plY3RzL21yZC1jb3JlLXVpL3NyYy9saWIvbW9kdWxlcy9tcmQtcmFkaW8vY29tcG9uZW50cy9tcmQtcmFkaW8tZ3JvdXAvbXJkLXJhZGlvLWdyb3VwLmNvbXBvbmVudC5odG1sIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBLE9BQU8sRUFBRSxnQkFBZ0IsRUFBRSx1QkFBdUIsRUFBcUIsU0FBUyxFQUFFLGVBQWUsRUFBRSxZQUFZLEVBQUUsVUFBVSxFQUFFLEtBQUssRUFBRSxNQUFNLEVBQWEsTUFBTSxlQUFlLENBQUM7QUFDN0ssT0FBTyxFQUF5QixVQUFVLEVBQUUsbUJBQW1CLEVBQUUsSUFBSSxFQUFFLE1BQU0sVUFBVSxDQUFDO0FBQ3hGLE9BQU8sRUFBRSxLQUFLLEVBQWMsT0FBTyxFQUFnQixNQUFNLE1BQU0sQ0FBQztBQUNoRSxPQUFPLEVBQUUsZUFBZSxFQUF3QixNQUFNLG9DQUFvQyxDQUFDO0FBQzNGLE9BQU8sRUFBRSx1QkFBdUIsRUFBRSxNQUFNLGdEQUFnRCxDQUFDO0FBQ3pGLE9BQU8sRUFBRSxpQkFBaUIsRUFBRSxNQUFNLDRDQUE0QyxDQUFDOzs7QUFFL0U7Ozs7Ozs7OztHQVNHO0FBYUgsTUFBTSxPQUFPLHNCQUF1QixTQUFRLFVBQVU7SUFtRGhDO0lBakRvRCxPQUFPLENBQXFDO0lBRXBILDRIQUE0SDtJQUM1SCxJQUFvQyxXQUFXLENBQUMsT0FBOEI7UUFDNUUsSUFBSSxDQUFDLFdBQVcsRUFBRSxXQUFXLEVBQUUsQ0FBQztRQUNoQyxJQUFJLENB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Y0FabEMsU0FBUzsyQkFDRSxpQkFBaUIsUUFHckI7b0JBQ0osTUFBTSxFQUFFLFlBQVk7b0JBQ3BCLGtCQUFrQixFQUFFLFVBQVU7b0JBQzlCLHNCQUFzQixFQUFFLFVBQVU7aUJBQ25DLGFBQ1UsQ0FBQyxFQUFFLE9BQU8sRUFBRSxlQUFlLEVBQUUsV0FBVyxFQUFFLFVBQVUsRUFBQyxHQUFHLEVBQUUsdUJBQXVCLEVBQUMsRUFBRSxDQUFDLG1CQUMvRSx1QkFBdUIsQ0FBQyxNQUFNO29FQUl5QixPQUFPO2tCQUE5RSxlQUFlO21CQUFDLHVCQUF1QixFQUFFLEVBQUUsV0FBVyxFQUFFLElBQUksRUFBRTtZQUczQixXQUFXO2tCQUE5QyxLQUFLO21CQUFDLGdCQUFnQjtZQW9CSCxLQUFLO2tCQUF4QixLQUFLO1lBUTJDLFFBQVE7a0JBQXhELEtBQUs7bUJBQUMsRUFBQyxTQUFTLEVBQUUsZ0JBQWdCLEVBQUM7WUFVUyxRQUFRO2tCQUFwRCxLQUFLO21CQUFDLEVBQUMsU0FBUyxFQUFFLGdCQUFnQixFQUFDO1lBR25CLFdBQVc7a0JBQTNCLE1BQU0iLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgeyBib29sZWFuQXR0cmlidXRlLCBDaGFuZ2VEZXRlY3Rpb25TdHJhdGVneSwgQ2hhbmdlRGV0ZWN0b3JSZWYsIENvbXBvbmVudCwgQ29udGVudENoaWxkcmVuLCBFdmVudEVtaXR0ZXIsIGZvcndhcmRSZWYsIElucHV0LCBPdXRwdXQsIFF1ZXJ5TGlzdCB9IGZyb20gJ0Bhbmd1bGFyL2NvcmUnO1xyXG5pbXBvcnQgeyBBY2Nlc3NhYmxlRm9ybUNvbnRyb2wsIEJhc2VPYmplY3QsIFN1YnNjcmlwdGlvbkhhbmRsZXIsIFV0aWwgfSBmcm9tICdtcmQtY29yZSc7XHJcbmltcG9ydCB7IG1lcmdlLCBPYnNlcnZhYmxlLCBTdWJqZWN0LCBTdWJzY3JpcHRpb24gfSBmcm9tICdyeGpzJztcclxuaW1wb3J0IHsgTVJEX1JBRElPX0dST1VQLCBNcmRSYWRpb0dyb3VwS29udGV4dCB9IGZyb20gJy4uLy4uL2NvbW1vbi9tcmQtcmFkaW8tZ3JvdXAudG9rZW4nO1xyXG5pbXBvcnQgeyBNcmRSYWRpb0J1dHRvbkNvbXBvbmVudCB9IGZyb20gJy4uL21yZC1yYWRpby1idXR0b24vbXJkLXJhZGlvLWJ1dHRvbi5jb21wb25lbnQnO1xyXG5pbXBvcnQgeyBjb250cm9sQmVvYmFjaHRlbiB9IGZyb20gJy4uLy4uLy4uLy4uL2NvbW1vbi91dGlsL2NvbnRyb2wtYmVvYmFjaHRlcic7XHJcblxyXG4vKipcclxuICogR3J1cHBlIHZvbiBSYWRpby1CdXR0b25zOiBnZW5hdSBlaW4gV2VydCBpc3QgZ2V3YWVobHQuIEJpbmR1bmcgdWViZXIgYFsodmFsdWUpXWAgb2RlciBgW21yZEZvcm1Db250cm9sXWAuXHJcbiAqXHJcbiAqIGBgYGh0bWxcclxuICogPG1yZC1yYWRpby1ncm91cCBbKHZhbHVlKV09XCJzb3J0aWVydW5nXCIgdmVydGljYWw+XHJcbiAqICAgPG1yZC1yYWRpby1idXR0b24gdmFsdWU9XCJkYXR1bVwiPkRhdHVtPC9tcmQtcmFkaW8tYnV0dG9uPlxyXG4gKiAgIDxtcmQtcmFkaW8tYnV0dG9uIHZhbHVlPVwic2NobGFnXCI+U2NobGFnbmFtZTwvbXJkLXJhZGlvLWJ1dHRvbj5cclxuICogPC9tcmQtcmFkaW8tZ3JvdXA+XHJcbiAqIGBgYFxyXG4gKi9cclxuQENvbXBvbmVudCh7XHJcbiAgc2VsZWN0b3I6ICdtcmQtcmFkaW8tZ3JvdXAnLFxyXG4gIHRlbXBsYXRlVXJsOiAnLi9tcmQtcmFkaW8tZ3JvdXAuY29tcG9uZW50Lmh0bWwnLFxyXG4gIHN0eWxlVXJsczogWycuL21yZC1yYWRpby1ncm91cC5jb21wb25lbnQuc2NzcyddLFxyXG4gIGhvc3Q6IHtcclxuICAgICdyb2xlJzogJ3JhZGlvZ3JvdXAnLFxyXG4gICAgJ1tjbGFzcy52ZXJ0aWNhbF0nOiAndmVydGljYWwnLFxyXG4gICAgJ1thdHRyLmFyaWEtZGlzYWJsZWRdJzogJ2Rpc2FibGVkJ1xyXG4gIH0sXHJcbiAgcHJvdmlkZXJzOiBbeyBwcm92aWRlOiBNUkRfUkFESU9fR1JPVVAsIHVzZUV4aXN0aW5nOiBmb3J3YXJkUmVmKCgpID0+IE1yZFJhZGlvR3JvdXBDb21wb25lbnQpIH1dLFxyXG4gIGNoYW5nZURldGVjdGlvbjogQ2hhbmdlRGV0ZWN0aW9uU3RyYXRlZ3kuT25QdXNoXHJcbn0pXHJcbmV4cG9ydCBjbGFzcyBNcmRSYWRpb0dyb3VwQ29tcG9uZW50IGV4dGVuZHMgQmFzZU9iamVjdCBpbXBsZW1lbnRzIE1yZFJhZGlvR3JvdXBLb250ZXh0IHtcclxuXHJcbiAgQENvbnRlbnRDaGlsZHJlbihNcmRSYWRpb0J1dHRvbkNvbXBvbmVudCwgeyBkZXNjZW5kYW50czogdHJ1ZSB9KSBwdWJsaWMgYnV0dG9uczogUXVlcnlMaXN0PE1yZFJhZGlvQnV0dG9uQ29tcG9uZW50PjtcclxuXHJcbiAgLyoqIFdlcnQgdW5kIERlYWt0aXZpZXJ1bmcgZGVzIENvbnRyb2xzIHdlcmRlbiBsYXVmZW5kIHVlYmVybm9tbWVuLCBhdWNoIG5hY2ggc2V0VmFsdWUoKSwgcmVzZXQoKSwgZGlzYWJsZSgpIHVuZCBlbmFibGUoKSAqL1xyXG4gIEBJbnB1dCgnbXJkRm9ybUNvbnRyb2wnKSBwdWJsaWMgc2V0IGZvcm1Db250cm9sKGNvbnRyb2w6IEFjY2Vzc2FibGVGb3JtQ29udHJvbCkge1xyXG4gICAgdGhpcy5mb3JtdWxhckFibz8udW5zdWJzY3JpYmUoKTtcclxuICAgIHRoaXMuY29udHJvbEFibWVsZGVuPy4oKTtcclxuICAgIHRoaXMuY29udHJvbEFibWVsZGVuID0gdW5kZWZpbmVkO1xyXG4gICAgdGhpcy5fZm9ybUNvbnRyb2wgPSBjb250cm9sO1xyXG4gICAgaWYgKFV0aWwuaXNEZWZpbmVkKGNvbnRyb2wpKSB7XHJcbiAgICAgIHRoaXMud2VydFNldHplbihjb250cm9sLnZhbHVlKTtcclxuICAgICAgY29uc3QgdWViZXJuZWhtZW4gPSAoKTogdm9pZCA9PiB0aGlzLndlcnRTZXR6ZW4oY29udHJvbC52YWx1ZSk7XHJcbiAgICAgIHRoaXMuZm9ybXVsYXJBYm8gPSB0aGlzLndhdGNoKG1lcmdlKGNvbnRyb2wudmFsdWVDaGFuZ2VzLCBjb250cm9sLmNvbnRyb2wuc3RhdHVzQ2hhbmdlcyksIG5ldyBTdWJzY3JpcHRpb25IYW5kbGVyKHVlYmVybmVobWVuKSk7XHJcbiAgICAgIC8vIEF1Y2ggQWVuZGVydW5nZW4gb2huZSBFdmVudCAoZW1pdEV2ZW50OiBmYWxzZSlcclxuICAgICAgdGhpcy5jb250cm9sQWJtZWxkZW4gPSBjb250cm9sQmVvYmFjaHRlbihjb250cm9sLmNvbnRyb2wsIHVlYmVybmVobWVuLCB1ZWJlcm5laG1lbik7XHJcbiAgICB9XHJcbiAgfVxyXG4gIHB1YmxpYyBnZXQgZm9ybUNvbnRyb2woKTogQWNjZXNzYWJsZUZvcm1Db250cm9sIHtcclxuICAgIHJldHVybiB0aGlzLl9mb3JtQ29udHJvbDtcclxuICB9XHJcbiAgcHJpdmF0ZSBfZm9ybUNvbnRyb2w6IEFjY2Vzc2FibGVGb3JtQ29udHJvbDtcclxuICBwcml2YXRlIGZvcm11bGFyQWJvOiBTdWJzY3JpcHRpb247XHJcbiAgcHJpdmF0ZSBjb250cm9sQWJtZWxkZW4/OiAoKSA9PiB2b2lkO1xyXG5cclxuICBASW5wdXQoKSBwdWJsaWMgc2V0IHZhbHVlKHZhbHVlOiB1bmtub3duKSB7XHJcbiAgICB0aGlzLndlcnRTZXR6ZW4odmFsdWUpO1xyXG4gIH1cclxuICBwdWJsaWMgZ2V0IHZhbHVlKCk6IHVua25vd24ge1xyXG4gICAgcmV0dXJuIHRoaXMuX3ZhbHVlO1xyXG4gIH1cclxuICBwcml2YXRlIF92YWx1ZTogdW5rbm93bjtcclxuXHJcbiAgQElucHV0KHt0cmFuc2Zvcm06IGJvb2xlYW5BdHRyaWJ1dGV9KSBwdWJsaWMgc2V0IGRpc2FibGVkKHZhbHVlOiBib29sZWFuKSB7XHJcbiAgICB0aGlzLl9kaXNhYmxlZCA9IHZhbHVlO1xyXG4gICAgdGhpcy5nZWFlbmRlcnQkLm5leHQoKTtcclxuICB9XHJcbiAgcHVibGljIGdldCBkaXNhYmxlZCgpOiBib29sZWFuIHtcclxuICAgIHJldHVybiB0aGlzLl9kaXNhYmxlZCB8fCAoVXRpbC5pc0RlZmluZWQodGhpcy5mb3JtQ29udHJvbCkgJiYgdGhpcy5mb3JtQ29udHJvbC5kaXNhYmxlZCk7XHJcbiAgfVxyXG4gIHByaXZhdGUgX2Rpc2FibGVkOiBib29sZWFuID0gZmFsc2U7XHJcblxyXG4gIC8qKiBCdXR0b25zIHVudGVyZWluYW5kZXIgc3RhdHQgbmViZW5laW5hbmRlciAqL1xyXG4gIEBJbnB1dCh7dHJhbnNmb3JtOiBib29sZWFuQXR0cmlidXRlfSkgcHVibGljIHZlcnRpY2FsOiBib29sZWFuID0gZmFsc2U7XHJcblxyXG4gIC8qKiBOdXIgYmVpIEF1c3dhaGwgZHVyY2ggZGVuIEJlbnV0emVyLCBuaWNodCBiZWltIFNldHplbiB2b24gYXVzc2VuICovXHJcbiAgQE91dHB1dCgpIHB1YmxpYyB2YWx1ZUNoYW5nZTogRXZlbnRFbWl0dGVyPHVua25vd24+ID0gbmV3IEV2ZW50RW1pdHRlcjx1bmtub3duPigpO1xyXG5cclxuICBwcml2YXRlIHJlYWRvbmx5IGdlYWVuZGVydCQ6IFN1YmplY3Q8dm9pZD4gPSBuZXcgU3ViamVjdCgpO1xyXG4gIHB1YmxpYyByZWFkb25seSBnZWFlbmRlcnQ6IE9ic2VydmFibGU8dm9pZD4gPSB0aGlzLmdlYWVuZGVydCQuYXNPYnNlcnZhYmxlKCk7XHJcblxyXG4gIGNvbnN0cnVjdG9yKHByaXZhdGUgY2RyOiBDaGFuZ2VEZXRlY3RvclJlZikge1xyXG4gICAgc3VwZXIoKTtcclxuICB9XHJcblxyXG4gIG5nT25EZXN0cm95KCk6IHZvaWQge1xyXG4gICAgdGhpcy5jb250cm9sQWJtZWxkZW4/LigpO1xyXG4gICAgc3VwZXIubmdPbkRlc3Ryb3koKTtcclxuICB9XHJcblxyXG4gIHB1YmxpYyBhdXN3YWVobGVuKHZhbHVlOiB1bmtub3duKTogdm9pZCB7XHJcbiAgICBpZiAodGhpcy5kaXNhYmxlZCB8fCB2YWx1ZSA9PT0gdGhpcy5fdmFsdWUpIHtcclxuICAgICAgcmV0dXJuO1xyXG4gICAgfVxyXG4gICAgdGhpcy53ZXJ0U2V0emVuKHZhbHVlKTtcclxuICAgIGlmIChVdGlsLmlzRGVmaW5lZCh0aGlzLmZvcm1Db250cm9sKSkge1xyXG4gICAgICAvLyBkaXJ0eSB2b3Igc2V0VmFsdWUsIGRhbWl0IHZhbHVlQ2hhbmdlcy1BYm9ubmVudGVuIGRhcyBDb250cm9sIHNjaG9uIGFscyBnZWFlbmRlcnQgc2VoZW5cclxuICAgICAgdGhpcy5mb3JtQ29udHJvbC5tYXJrQXNEaXJ0eSgpO1xyXG4gICAgICB0aGlzLmZvcm1Db250cm9sLnNldFZhbHVlKHZhbHVlKTtcclxuICAgICAgdGhpcy5mb3JtQ29udHJvbC5tYXJrQXNUb3VjaGVkKCk7XHJcbiAgICB9XHJcbiAgICB0aGlzLnZhbHVlQ2hhbmdlLmVtaXQodmFsdWUpO1xyXG4gIH1cclxuXHJcbiAgcHVibGljIHdlaXRlcih2b246IHVua25vd24sIHJpY2h0dW5nOiAxIHwgLTEpOiB2b2lkIHtcclxuICAgIGNvbnN0IHdhZWhsYmFyOiBNcmRSYWRpb0J1dHRvbkNvbXBvbmVudFtdID0gKHRoaXMuYnV0dG9ucz8udG9BcnJheSgpID8/IFtdKS5maWx0ZXIoKGJ1dHRvbjogTXJkUmFkaW9CdXR0b25Db21wb25lbnQpID0+ICFidXR0b24uZGlzYWJsZWQpO1xyXG4gICAgaWYgKHdhZWhsYmFyLmxlbmd0aCA9PT0gMCkge1xyXG4gICAgICByZXR1cm47XHJcbiAgICB9XHJcbiAgICBjb25zdCBpbmRleDogbnVtYmVyID0gd2FlaGxiYXIuZmluZEluZGV4KChidXR0b246IE1yZFJhZGlvQnV0dG9uQ29tcG9uZW50KSA9PiBidXR0b24udmFsdWUgPT09IHZvbik7XHJcbiAgICBjb25zdCB6aWVsOiBNcmRSYWRpb0J1dHRvbkNvbXBvbmVudCA9IHdhZWhsYmFyWyhpbmRleCArIHJpY2h0dW5nICsgd2FlaGxiYXIubGVuZ3RoKSAlIHdhZWhsYmFyLmxlbmd0aF07XHJcbiAgICB0aGlzLmF1c3dhZWhsZW4oemllbC52YWx1ZSk7XHJcbiAgICB6aWVsLmZva3Vzc2llcmVuKCk7XHJcbiAgfVxyXG5cclxuICBwcml2YXRlIHdlcnRTZXR6ZW4odmFsdWU6IHVua25vd24pOiB2b2lkIHtcclxuICAgIHRoaXMuX3ZhbHVlID0gdmFsdWU7XHJcbiAgICB0aGlzLmdlYWVuZGVydCQubmV4dCgpO1xyXG4gICAgdGhpcy5jZHIubWFya0ZvckNoZWNrKCk7XHJcbiAgfVxyXG59XHJcbiIsIjxuZy1jb250ZW50PjwvbmctY29udGVudD5cclxuIl19