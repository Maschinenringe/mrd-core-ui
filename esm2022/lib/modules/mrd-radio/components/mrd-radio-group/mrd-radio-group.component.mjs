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
                }, providers: [{ provide: MRD_RADIO_GROUP, useExisting: forwardRef((() => MrdRadioGroupComponent)) }], changeDetection: ChangeDetectionStrategy.OnPush, template: "<ng-content></ng-content>\n", styles: [":host{display:flex;flex-direction:row;flex-wrap:wrap;align-items:center;-moz-column-gap:1.5em;column-gap:1.5em;row-gap:.25em}:host.vertical{flex-direction:column;align-items:flex-start}\n"] }]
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
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibXJkLXJhZGlvLWdyb3VwLmNvbXBvbmVudC5qcyIsInNvdXJjZVJvb3QiOiIiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uL3Byb2plY3RzL21yZC1jb3JlLXVpL3NyYy9saWIvbW9kdWxlcy9tcmQtcmFkaW8vY29tcG9uZW50cy9tcmQtcmFkaW8tZ3JvdXAvbXJkLXJhZGlvLWdyb3VwLmNvbXBvbmVudC50cyIsIi4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uL3Byb2plY3RzL21yZC1jb3JlLXVpL3NyYy9saWIvbW9kdWxlcy9tcmQtcmFkaW8vY29tcG9uZW50cy9tcmQtcmFkaW8tZ3JvdXAvbXJkLXJhZGlvLWdyb3VwLmNvbXBvbmVudC5odG1sIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBLE9BQU8sRUFBRSxnQkFBZ0IsRUFBRSx1QkFBdUIsRUFBcUIsU0FBUyxFQUFFLGVBQWUsRUFBRSxZQUFZLEVBQUUsVUFBVSxFQUFFLEtBQUssRUFBRSxNQUFNLEVBQWEsTUFBTSxlQUFlLENBQUM7QUFDN0ssT0FBTyxFQUF5QixVQUFVLEVBQUUsbUJBQW1CLEVBQUUsSUFBSSxFQUFFLE1BQU0sVUFBVSxDQUFDO0FBQ3hGLE9BQU8sRUFBRSxLQUFLLEVBQWMsT0FBTyxFQUFnQixNQUFNLE1BQU0sQ0FBQztBQUNoRSxPQUFPLEVBQUUsZUFBZSxFQUF3QixNQUFNLG9DQUFvQyxDQUFDO0FBQzNGLE9BQU8sRUFBRSx1QkFBdUIsRUFBRSxNQUFNLGdEQUFnRCxDQUFDO0FBQ3pGLE9BQU8sRUFBRSxpQkFBaUIsRUFBRSxNQUFNLDRDQUE0QyxDQUFDOzs7QUFFL0U7Ozs7Ozs7OztHQVNHO0FBYUgsTUFBTSxPQUFPLHNCQUF1QixTQUFRLFVBQVU7SUFtRGhDO0lBakRvRCxPQUFPLENBQXFDO0lBRXBILDRIQUE0SDtJQUM1SCxJQUFvQyxXQUFXLENBQUMsT0FBOEI7UUFDNUUsSUFBSSxDQUFDLFdBQVcsRUFBRSxXQUFXLEVBQUUsQ0FBQztRQUNoQyxJQUFJLENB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Y0FabEMsU0FBUzsyQkFDRSxpQkFBaUIsUUFHckI7b0JBQ0osTUFBTSxFQUFFLFlBQVk7b0JBQ3BCLGtCQUFrQixFQUFFLFVBQVU7b0JBQzlCLHNCQUFzQixFQUFFLFVBQVU7aUJBQ25DLGFBQ1UsQ0FBQyxFQUFFLE9BQU8sRUFBRSxlQUFlLEVBQUUsV0FBVyxFQUFFLFVBQVUsRUFBQyxHQUFHLEVBQUUsdUJBQXVCLEVBQUMsRUFBRSxDQUFDLG1CQUMvRSx1QkFBdUIsQ0FBQyxNQUFNO29FQUl5QixPQUFPO2tCQUE5RSxlQUFlO21CQUFDLHVCQUF1QixFQUFFLEVBQUUsV0FBVyxFQUFFLElBQUksRUFBRTtZQUczQixXQUFXO2tCQUE5QyxLQUFLO21CQUFDLGdCQUFnQjtZQW9CSCxLQUFLO2tCQUF4QixLQUFLO1lBUTJDLFFBQVE7a0JBQXhELEtBQUs7bUJBQUMsRUFBQyxTQUFTLEVBQUUsZ0JBQWdCLEVBQUM7WUFVUyxRQUFRO2tCQUFwRCxLQUFLO21CQUFDLEVBQUMsU0FBUyxFQUFFLGdCQUFnQixFQUFDO1lBR25CLFdBQVc7a0JBQTNCLE1BQU0iLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgeyBib29sZWFuQXR0cmlidXRlLCBDaGFuZ2VEZXRlY3Rpb25TdHJhdGVneSwgQ2hhbmdlRGV0ZWN0b3JSZWYsIENvbXBvbmVudCwgQ29udGVudENoaWxkcmVuLCBFdmVudEVtaXR0ZXIsIGZvcndhcmRSZWYsIElucHV0LCBPdXRwdXQsIFF1ZXJ5TGlzdCB9IGZyb20gJ0Bhbmd1bGFyL2NvcmUnO1xuaW1wb3J0IHsgQWNjZXNzYWJsZUZvcm1Db250cm9sLCBCYXNlT2JqZWN0LCBTdWJzY3JpcHRpb25IYW5kbGVyLCBVdGlsIH0gZnJvbSAnbXJkLWNvcmUnO1xuaW1wb3J0IHsgbWVyZ2UsIE9ic2VydmFibGUsIFN1YmplY3QsIFN1YnNjcmlwdGlvbiB9IGZyb20gJ3J4anMnO1xuaW1wb3J0IHsgTVJEX1JBRElPX0dST1VQLCBNcmRSYWRpb0dyb3VwS29udGV4dCB9IGZyb20gJy4uLy4uL2NvbW1vbi9tcmQtcmFkaW8tZ3JvdXAudG9rZW4nO1xuaW1wb3J0IHsgTXJkUmFkaW9CdXR0b25Db21wb25lbnQgfSBmcm9tICcuLi9tcmQtcmFkaW8tYnV0dG9uL21yZC1yYWRpby1idXR0b24uY29tcG9uZW50JztcbmltcG9ydCB7IGNvbnRyb2xCZW9iYWNodGVuIH0gZnJvbSAnLi4vLi4vLi4vLi4vY29tbW9uL3V0aWwvY29udHJvbC1iZW9iYWNodGVyJztcblxuLyoqXG4gKiBHcnVwcGUgdm9uIFJhZGlvLUJ1dHRvbnM6IGdlbmF1IGVpbiBXZXJ0IGlzdCBnZXdhZWhsdC4gQmluZHVuZyB1ZWJlciBgWyh2YWx1ZSldYCBvZGVyIGBbbXJkRm9ybUNvbnRyb2xdYC5cbiAqXG4gKiBgYGBodG1sXG4gKiA8bXJkLXJhZGlvLWdyb3VwIFsodmFsdWUpXT1cInNvcnRpZXJ1bmdcIiB2ZXJ0aWNhbD5cbiAqICAgPG1yZC1yYWRpby1idXR0b24gdmFsdWU9XCJkYXR1bVwiPkRhdHVtPC9tcmQtcmFkaW8tYnV0dG9uPlxuICogICA8bXJkLXJhZGlvLWJ1dHRvbiB2YWx1ZT1cInNjaGxhZ1wiPlNjaGxhZ25hbWU8L21yZC1yYWRpby1idXR0b24+XG4gKiA8L21yZC1yYWRpby1ncm91cD5cbiAqIGBgYFxuICovXG5AQ29tcG9uZW50KHtcbiAgc2VsZWN0b3I6ICdtcmQtcmFkaW8tZ3JvdXAnLFxuICB0ZW1wbGF0ZVVybDogJy4vbXJkLXJhZGlvLWdyb3VwLmNvbXBvbmVudC5odG1sJyxcbiAgc3R5bGVVcmxzOiBbJy4vbXJkLXJhZGlvLWdyb3VwLmNvbXBvbmVudC5zY3NzJ10sXG4gIGhvc3Q6IHtcbiAgICAncm9sZSc6ICdyYWRpb2dyb3VwJyxcbiAgICAnW2NsYXNzLnZlcnRpY2FsXSc6ICd2ZXJ0aWNhbCcsXG4gICAgJ1thdHRyLmFyaWEtZGlzYWJsZWRdJzogJ2Rpc2FibGVkJ1xuICB9LFxuICBwcm92aWRlcnM6IFt7IHByb3ZpZGU6IE1SRF9SQURJT19HUk9VUCwgdXNlRXhpc3Rpbmc6IGZvcndhcmRSZWYoKCkgPT4gTXJkUmFkaW9Hcm91cENvbXBvbmVudCkgfV0sXG4gIGNoYW5nZURldGVjdGlvbjogQ2hhbmdlRGV0ZWN0aW9uU3RyYXRlZ3kuT25QdXNoXG59KVxuZXhwb3J0IGNsYXNzIE1yZFJhZGlvR3JvdXBDb21wb25lbnQgZXh0ZW5kcyBCYXNlT2JqZWN0IGltcGxlbWVudHMgTXJkUmFkaW9Hcm91cEtvbnRleHQge1xuXG4gIEBDb250ZW50Q2hpbGRyZW4oTXJkUmFkaW9CdXR0b25Db21wb25lbnQsIHsgZGVzY2VuZGFudHM6IHRydWUgfSkgcHVibGljIGJ1dHRvbnM6IFF1ZXJ5TGlzdDxNcmRSYWRpb0J1dHRvbkNvbXBvbmVudD47XG5cbiAgLyoqIFdlcnQgdW5kIERlYWt0aXZpZXJ1bmcgZGVzIENvbnRyb2xzIHdlcmRlbiBsYXVmZW5kIHVlYmVybm9tbWVuLCBhdWNoIG5hY2ggc2V0VmFsdWUoKSwgcmVzZXQoKSwgZGlzYWJsZSgpIHVuZCBlbmFibGUoKSAqL1xuICBASW5wdXQoJ21yZEZvcm1Db250cm9sJykgcHVibGljIHNldCBmb3JtQ29udHJvbChjb250cm9sOiBBY2Nlc3NhYmxlRm9ybUNvbnRyb2wpIHtcbiAgICB0aGlzLmZvcm11bGFyQWJvPy51bnN1YnNjcmliZSgpO1xuICAgIHRoaXMuY29udHJvbEFibWVsZGVuPy4oKTtcbiAgICB0aGlzLmNvbnRyb2xBYm1lbGRlbiA9IHVuZGVmaW5lZDtcbiAgICB0aGlzLl9mb3JtQ29udHJvbCA9IGNvbnRyb2w7XG4gICAgaWYgKFV0aWwuaXNEZWZpbmVkKGNvbnRyb2wpKSB7XG4gICAgICB0aGlzLndlcnRTZXR6ZW4oY29udHJvbC52YWx1ZSk7XG4gICAgICBjb25zdCB1ZWJlcm5laG1lbiA9ICgpOiB2b2lkID0+IHRoaXMud2VydFNldHplbihjb250cm9sLnZhbHVlKTtcbiAgICAgIHRoaXMuZm9ybXVsYXJBYm8gPSB0aGlzLndhdGNoKG1lcmdlKGNvbnRyb2wudmFsdWVDaGFuZ2VzLCBjb250cm9sLmNvbnRyb2wuc3RhdHVzQ2hhbmdlcyksIG5ldyBTdWJzY3JpcHRpb25IYW5kbGVyKHVlYmVybmVobWVuKSk7XG4gICAgICAvLyBBdWNoIEFlbmRlcnVuZ2VuIG9obmUgRXZlbnQgKGVtaXRFdmVudDogZmFsc2UpXG4gICAgICB0aGlzLmNvbnRyb2xBYm1lbGRlbiA9IGNvbnRyb2xCZW9iYWNodGVuKGNvbnRyb2wuY29udHJvbCwgdWViZXJuZWhtZW4sIHVlYmVybmVobWVuKTtcbiAgICB9XG4gIH1cbiAgcHVibGljIGdldCBmb3JtQ29udHJvbCgpOiBBY2Nlc3NhYmxlRm9ybUNvbnRyb2wge1xuICAgIHJldHVybiB0aGlzLl9mb3JtQ29udHJvbDtcbiAgfVxuICBwcml2YXRlIF9mb3JtQ29udHJvbDogQWNjZXNzYWJsZUZvcm1Db250cm9sO1xuICBwcml2YXRlIGZvcm11bGFyQWJvOiBTdWJzY3JpcHRpb247XG4gIHByaXZhdGUgY29udHJvbEFibWVsZGVuPzogKCkgPT4gdm9pZDtcblxuICBASW5wdXQoKSBwdWJsaWMgc2V0IHZhbHVlKHZhbHVlOiB1bmtub3duKSB7XG4gICAgdGhpcy53ZXJ0U2V0emVuKHZhbHVlKTtcbiAgfVxuICBwdWJsaWMgZ2V0IHZhbHVlKCk6IHVua25vd24ge1xuICAgIHJldHVybiB0aGlzLl92YWx1ZTtcbiAgfVxuICBwcml2YXRlIF92YWx1ZTogdW5rbm93bjtcblxuICBASW5wdXQoe3RyYW5zZm9ybTogYm9vbGVhbkF0dHJpYnV0ZX0pIHB1YmxpYyBzZXQgZGlzYWJsZWQodmFsdWU6IGJvb2xlYW4pIHtcbiAgICB0aGlzLl9kaXNhYmxlZCA9IHZhbHVlO1xuICAgIHRoaXMuZ2VhZW5kZXJ0JC5uZXh0KCk7XG4gIH1cbiAgcHVibGljIGdldCBkaXNhYmxlZCgpOiBib29sZWFuIHtcbiAgICByZXR1cm4gdGhpcy5fZGlzYWJsZWQgfHwgKFV0aWwuaXNEZWZpbmVkKHRoaXMuZm9ybUNvbnRyb2wpICYmIHRoaXMuZm9ybUNvbnRyb2wuZGlzYWJsZWQpO1xuICB9XG4gIHByaXZhdGUgX2Rpc2FibGVkOiBib29sZWFuID0gZmFsc2U7XG5cbiAgLyoqIEJ1dHRvbnMgdW50ZXJlaW5hbmRlciBzdGF0dCBuZWJlbmVpbmFuZGVyICovXG4gIEBJbnB1dCh7dHJhbnNmb3JtOiBib29sZWFuQXR0cmlidXRlfSkgcHVibGljIHZlcnRpY2FsOiBib29sZWFuID0gZmFsc2U7XG5cbiAgLyoqIE51ciBiZWkgQXVzd2FobCBkdXJjaCBkZW4gQmVudXR6ZXIsIG5pY2h0IGJlaW0gU2V0emVuIHZvbiBhdXNzZW4gKi9cbiAgQE91dHB1dCgpIHB1YmxpYyB2YWx1ZUNoYW5nZTogRXZlbnRFbWl0dGVyPHVua25vd24+ID0gbmV3IEV2ZW50RW1pdHRlcjx1bmtub3duPigpO1xuXG4gIHByaXZhdGUgcmVhZG9ubHkgZ2VhZW5kZXJ0JDogU3ViamVjdDx2b2lkPiA9IG5ldyBTdWJqZWN0KCk7XG4gIHB1YmxpYyByZWFkb25seSBnZWFlbmRlcnQ6IE9ic2VydmFibGU8dm9pZD4gPSB0aGlzLmdlYWVuZGVydCQuYXNPYnNlcnZhYmxlKCk7XG5cbiAgY29uc3RydWN0b3IocHJpdmF0ZSBjZHI6IENoYW5nZURldGVjdG9yUmVmKSB7XG4gICAgc3VwZXIoKTtcbiAgfVxuXG4gIG5nT25EZXN0cm95KCk6IHZvaWQge1xuICAgIHRoaXMuY29udHJvbEFibWVsZGVuPy4oKTtcbiAgICBzdXBlci5uZ09uRGVzdHJveSgpO1xuICB9XG5cbiAgcHVibGljIGF1c3dhZWhsZW4odmFsdWU6IHVua25vd24pOiB2b2lkIHtcbiAgICBpZiAodGhpcy5kaXNhYmxlZCB8fCB2YWx1ZSA9PT0gdGhpcy5fdmFsdWUpIHtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgdGhpcy53ZXJ0U2V0emVuKHZhbHVlKTtcbiAgICBpZiAoVXRpbC5pc0RlZmluZWQodGhpcy5mb3JtQ29udHJvbCkpIHtcbiAgICAgIC8vIGRpcnR5IHZvciBzZXRWYWx1ZSwgZGFtaXQgdmFsdWVDaGFuZ2VzLUFib25uZW50ZW4gZGFzIENvbnRyb2wgc2Nob24gYWxzIGdlYWVuZGVydCBzZWhlblxuICAgICAgdGhpcy5mb3JtQ29udHJvbC5tYXJrQXNEaXJ0eSgpO1xuICAgICAgdGhpcy5mb3JtQ29udHJvbC5zZXRWYWx1ZSh2YWx1ZSk7XG4gICAgICB0aGlzLmZvcm1Db250cm9sLm1hcmtBc1RvdWNoZWQoKTtcbiAgICB9XG4gICAgdGhpcy52YWx1ZUNoYW5nZS5lbWl0KHZhbHVlKTtcbiAgfVxuXG4gIHB1YmxpYyB3ZWl0ZXIodm9uOiB1bmtub3duLCByaWNodHVuZzogMSB8IC0xKTogdm9pZCB7XG4gICAgY29uc3Qgd2FlaGxiYXI6IE1yZFJhZGlvQnV0dG9uQ29tcG9uZW50W10gPSAodGhpcy5idXR0b25zPy50b0FycmF5KCkgPz8gW10pLmZpbHRlcigoYnV0dG9uOiBNcmRSYWRpb0J1dHRvbkNvbXBvbmVudCkgPT4gIWJ1dHRvbi5kaXNhYmxlZCk7XG4gICAgaWYgKHdhZWhsYmFyLmxlbmd0aCA9PT0gMCkge1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBjb25zdCBpbmRleDogbnVtYmVyID0gd2FlaGxiYXIuZmluZEluZGV4KChidXR0b246IE1yZFJhZGlvQnV0dG9uQ29tcG9uZW50KSA9PiBidXR0b24udmFsdWUgPT09IHZvbik7XG4gICAgY29uc3QgemllbDogTXJkUmFkaW9CdXR0b25Db21wb25lbnQgPSB3YWVobGJhclsoaW5kZXggKyByaWNodHVuZyArIHdhZWhsYmFyLmxlbmd0aCkgJSB3YWVobGJhci5sZW5ndGhdO1xuICAgIHRoaXMuYXVzd2FlaGxlbih6aWVsLnZhbHVlKTtcbiAgICB6aWVsLmZva3Vzc2llcmVuKCk7XG4gIH1cblxuICBwcml2YXRlIHdlcnRTZXR6ZW4odmFsdWU6IHVua25vd24pOiB2b2lkIHtcbiAgICB0aGlzLl92YWx1ZSA9IHZhbHVlO1xuICAgIHRoaXMuZ2VhZW5kZXJ0JC5uZXh0KCk7XG4gICAgdGhpcy5jZHIubWFya0ZvckNoZWNrKCk7XG4gIH1cbn1cbiIsIjxuZy1jb250ZW50PjwvbmctY29udGVudD5cbiJdfQ==