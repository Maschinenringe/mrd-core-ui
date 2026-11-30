import { booleanAttribute, ChangeDetectionStrategy, Component, ContentChildren, EventEmitter, forwardRef, Input, Output } from '@angular/core';
import { BaseObject, SubscriptionHandler, Util } from 'mrd-core';
import { merge, Subject } from 'rxjs';
import { MRD_RADIO_GROUP } from '../../common/mrd-radio-group.token';
import { MrdRadioButtonComponent } from '../mrd-radio-button/mrd-radio-button.component';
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
        this._formControl = control;
        if (Util.isDefined(control)) {
            this.wertSetzen(control.value);
            this.formularAbo = this.watch(merge(control.valueChanges, control.control.statusChanges), new SubscriptionHandler(() => {
                this.wertSetzen(control.value);
            }));
        }
    }
    get formControl() {
        return this._formControl;
    }
    _formControl;
    formularAbo;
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
    auswaehlen(value) {
        if (this.disabled || value === this._value) {
            return;
        }
        this.wertSetzen(value);
        if (Util.isDefined(this.formControl)) {
            this.formControl.setValue(value);
            this.formControl.markAsDirty();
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
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibXJkLXJhZGlvLWdyb3VwLmNvbXBvbmVudC5qcyIsInNvdXJjZVJvb3QiOiIiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uL3Byb2plY3RzL21yZC1jb3JlLXVpL3NyYy9saWIvbW9kdWxlcy9tcmQtcmFkaW8vY29tcG9uZW50cy9tcmQtcmFkaW8tZ3JvdXAvbXJkLXJhZGlvLWdyb3VwLmNvbXBvbmVudC50cyIsIi4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uL3Byb2plY3RzL21yZC1jb3JlLXVpL3NyYy9saWIvbW9kdWxlcy9tcmQtcmFkaW8vY29tcG9uZW50cy9tcmQtcmFkaW8tZ3JvdXAvbXJkLXJhZGlvLWdyb3VwLmNvbXBvbmVudC5odG1sIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBLE9BQU8sRUFBRSxnQkFBZ0IsRUFBRSx1QkFBdUIsRUFBcUIsU0FBUyxFQUFFLGVBQWUsRUFBRSxZQUFZLEVBQUUsVUFBVSxFQUFFLEtBQUssRUFBRSxNQUFNLEVBQWEsTUFBTSxlQUFlLENBQUM7QUFDN0ssT0FBTyxFQUF5QixVQUFVLEVBQUUsbUJBQW1CLEVBQUUsSUFBSSxFQUFFLE1BQU0sVUFBVSxDQUFDO0FBQ3hGLE9BQU8sRUFBRSxLQUFLLEVBQWMsT0FBTyxFQUFnQixNQUFNLE1BQU0sQ0FBQztBQUNoRSxPQUFPLEVBQUUsZUFBZSxFQUF3QixNQUFNLG9DQUFvQyxDQUFDO0FBQzNGLE9BQU8sRUFBRSx1QkFBdUIsRUFBRSxNQUFNLGdEQUFnRCxDQUFDOzs7QUFFekY7Ozs7Ozs7OztHQVNHO0FBYUgsTUFBTSxPQUFPLHNCQUF1QixTQUFRLFVBQVU7SUErQ2hDO0lBN0NvRCxPQUFPLENBQXFDO0lBRXBILDRIQUE0SDtJQUM1SCxJQUFvQyxXQUFXLENBQUMsT0FBOEI7UUFDNUUsSUFBSSxDQUFDLFdBQVcsRUFBRSxXQUFXLEVBQUUsQ0FBQztRQUNoQyxJQUFJLENBQUMsWUFBWSxHQUFHLE9BQU8sQ0FBQztRQUM1QixJQUFJLElBQUksQ0FBQyxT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WUFRMkMsUUFBUTtrQkFBeEQsS0FBSzttQkFBQyxFQUFDLFNBQVMsRUFBRSxnQkFBZ0IsRUFBQztZQVVTLFFBQVE7a0JBQXBELEtBQUs7bUJBQUMsRUFBQyxTQUFTLEVBQUUsZ0JBQWdCLEVBQUM7WUFHbkIsV0FBVztrQkFBM0IsTUFBTSIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7IGJvb2xlYW5BdHRyaWJ1dGUsIENoYW5nZURldGVjdGlvblN0cmF0ZWd5LCBDaGFuZ2VEZXRlY3RvclJlZiwgQ29tcG9uZW50LCBDb250ZW50Q2hpbGRyZW4sIEV2ZW50RW1pdHRlciwgZm9yd2FyZFJlZiwgSW5wdXQsIE91dHB1dCwgUXVlcnlMaXN0IH0gZnJvbSAnQGFuZ3VsYXIvY29yZSc7XG5pbXBvcnQgeyBBY2Nlc3NhYmxlRm9ybUNvbnRyb2wsIEJhc2VPYmplY3QsIFN1YnNjcmlwdGlvbkhhbmRsZXIsIFV0aWwgfSBmcm9tICdtcmQtY29yZSc7XG5pbXBvcnQgeyBtZXJnZSwgT2JzZXJ2YWJsZSwgU3ViamVjdCwgU3Vic2NyaXB0aW9uIH0gZnJvbSAncnhqcyc7XG5pbXBvcnQgeyBNUkRfUkFESU9fR1JPVVAsIE1yZFJhZGlvR3JvdXBLb250ZXh0IH0gZnJvbSAnLi4vLi4vY29tbW9uL21yZC1yYWRpby1ncm91cC50b2tlbic7XG5pbXBvcnQgeyBNcmRSYWRpb0J1dHRvbkNvbXBvbmVudCB9IGZyb20gJy4uL21yZC1yYWRpby1idXR0b24vbXJkLXJhZGlvLWJ1dHRvbi5jb21wb25lbnQnO1xuXG4vKipcbiAqIEdydXBwZSB2b24gUmFkaW8tQnV0dG9uczogZ2VuYXUgZWluIFdlcnQgaXN0IGdld2FlaGx0LiBCaW5kdW5nIHVlYmVyIGBbKHZhbHVlKV1gIG9kZXIgYFttcmRGb3JtQ29udHJvbF1gLlxuICpcbiAqIGBgYGh0bWxcbiAqIDxtcmQtcmFkaW8tZ3JvdXAgWyh2YWx1ZSldPVwic29ydGllcnVuZ1wiIHZlcnRpY2FsPlxuICogICA8bXJkLXJhZGlvLWJ1dHRvbiB2YWx1ZT1cImRhdHVtXCI+RGF0dW08L21yZC1yYWRpby1idXR0b24+XG4gKiAgIDxtcmQtcmFkaW8tYnV0dG9uIHZhbHVlPVwic2NobGFnXCI+U2NobGFnbmFtZTwvbXJkLXJhZGlvLWJ1dHRvbj5cbiAqIDwvbXJkLXJhZGlvLWdyb3VwPlxuICogYGBgXG4gKi9cbkBDb21wb25lbnQoe1xuICBzZWxlY3RvcjogJ21yZC1yYWRpby1ncm91cCcsXG4gIHRlbXBsYXRlVXJsOiAnLi9tcmQtcmFkaW8tZ3JvdXAuY29tcG9uZW50Lmh0bWwnLFxuICBzdHlsZVVybHM6IFsnLi9tcmQtcmFkaW8tZ3JvdXAuY29tcG9uZW50LnNjc3MnXSxcbiAgaG9zdDoge1xuICAgICdyb2xlJzogJ3JhZGlvZ3JvdXAnLFxuICAgICdbY2xhc3MudmVydGljYWxdJzogJ3ZlcnRpY2FsJyxcbiAgICAnW2F0dHIuYXJpYS1kaXNhYmxlZF0nOiAnZGlzYWJsZWQnXG4gIH0sXG4gIHByb3ZpZGVyczogW3sgcHJvdmlkZTogTVJEX1JBRElPX0dST1VQLCB1c2VFeGlzdGluZzogZm9yd2FyZFJlZigoKSA9PiBNcmRSYWRpb0dyb3VwQ29tcG9uZW50KSB9XSxcbiAgY2hhbmdlRGV0ZWN0aW9uOiBDaGFuZ2VEZXRlY3Rpb25TdHJhdGVneS5PblB1c2hcbn0pXG5leHBvcnQgY2xhc3MgTXJkUmFkaW9Hcm91cENvbXBvbmVudCBleHRlbmRzIEJhc2VPYmplY3QgaW1wbGVtZW50cyBNcmRSYWRpb0dyb3VwS29udGV4dCB7XG5cbiAgQENvbnRlbnRDaGlsZHJlbihNcmRSYWRpb0J1dHRvbkNvbXBvbmVudCwgeyBkZXNjZW5kYW50czogdHJ1ZSB9KSBwdWJsaWMgYnV0dG9uczogUXVlcnlMaXN0PE1yZFJhZGlvQnV0dG9uQ29tcG9uZW50PjtcblxuICAvKiogV2VydCB1bmQgRGVha3RpdmllcnVuZyBkZXMgQ29udHJvbHMgd2VyZGVuIGxhdWZlbmQgdWViZXJub21tZW4sIGF1Y2ggbmFjaCBzZXRWYWx1ZSgpLCByZXNldCgpLCBkaXNhYmxlKCkgdW5kIGVuYWJsZSgpICovXG4gIEBJbnB1dCgnbXJkRm9ybUNvbnRyb2wnKSBwdWJsaWMgc2V0IGZvcm1Db250cm9sKGNvbnRyb2w6IEFjY2Vzc2FibGVGb3JtQ29udHJvbCkge1xuICAgIHRoaXMuZm9ybXVsYXJBYm8/LnVuc3Vic2NyaWJlKCk7XG4gICAgdGhpcy5fZm9ybUNvbnRyb2wgPSBjb250cm9sO1xuICAgIGlmIChVdGlsLmlzRGVmaW5lZChjb250cm9sKSkge1xuICAgICAgdGhpcy53ZXJ0U2V0emVuKGNvbnRyb2wudmFsdWUpO1xuICAgICAgdGhpcy5mb3JtdWxhckFibyA9IHRoaXMud2F0Y2gobWVyZ2UoY29udHJvbC52YWx1ZUNoYW5nZXMsIGNvbnRyb2wuY29udHJvbC5zdGF0dXNDaGFuZ2VzKSwgbmV3IFN1YnNjcmlwdGlvbkhhbmRsZXIoKCkgPT4ge1xuICAgICAgICB0aGlzLndlcnRTZXR6ZW4oY29udHJvbC52YWx1ZSk7XG4gICAgICB9KSk7XG4gICAgfVxuICB9XG4gIHB1YmxpYyBnZXQgZm9ybUNvbnRyb2woKTogQWNjZXNzYWJsZUZvcm1Db250cm9sIHtcbiAgICByZXR1cm4gdGhpcy5fZm9ybUNvbnRyb2w7XG4gIH1cbiAgcHJpdmF0ZSBfZm9ybUNvbnRyb2w6IEFjY2Vzc2FibGVGb3JtQ29udHJvbDtcbiAgcHJpdmF0ZSBmb3JtdWxhckFibzogU3Vic2NyaXB0aW9uO1xuXG4gIEBJbnB1dCgpIHB1YmxpYyBzZXQgdmFsdWUodmFsdWU6IHVua25vd24pIHtcbiAgICB0aGlzLndlcnRTZXR6ZW4odmFsdWUpO1xuICB9XG4gIHB1YmxpYyBnZXQgdmFsdWUoKTogdW5rbm93biB7XG4gICAgcmV0dXJuIHRoaXMuX3ZhbHVlO1xuICB9XG4gIHByaXZhdGUgX3ZhbHVlOiB1bmtub3duO1xuXG4gIEBJbnB1dCh7dHJhbnNmb3JtOiBib29sZWFuQXR0cmlidXRlfSkgcHVibGljIHNldCBkaXNhYmxlZCh2YWx1ZTogYm9vbGVhbikge1xuICAgIHRoaXMuX2Rpc2FibGVkID0gdmFsdWU7XG4gICAgdGhpcy5nZWFlbmRlcnQkLm5leHQoKTtcbiAgfVxuICBwdWJsaWMgZ2V0IGRpc2FibGVkKCk6IGJvb2xlYW4ge1xuICAgIHJldHVybiB0aGlzLl9kaXNhYmxlZCB8fCAoVXRpbC5pc0RlZmluZWQodGhpcy5mb3JtQ29udHJvbCkgJiYgdGhpcy5mb3JtQ29udHJvbC5kaXNhYmxlZCk7XG4gIH1cbiAgcHJpdmF0ZSBfZGlzYWJsZWQ6IGJvb2xlYW4gPSBmYWxzZTtcblxuICAvKiogQnV0dG9ucyB1bnRlcmVpbmFuZGVyIHN0YXR0IG5lYmVuZWluYW5kZXIgKi9cbiAgQElucHV0KHt0cmFuc2Zvcm06IGJvb2xlYW5BdHRyaWJ1dGV9KSBwdWJsaWMgdmVydGljYWw6IGJvb2xlYW4gPSBmYWxzZTtcblxuICAvKiogTnVyIGJlaSBBdXN3YWhsIGR1cmNoIGRlbiBCZW51dHplciwgbmljaHQgYmVpbSBTZXR6ZW4gdm9uIGF1c3NlbiAqL1xuICBAT3V0cHV0KCkgcHVibGljIHZhbHVlQ2hhbmdlOiBFdmVudEVtaXR0ZXI8dW5rbm93bj4gPSBuZXcgRXZlbnRFbWl0dGVyPHVua25vd24+KCk7XG5cbiAgcHJpdmF0ZSByZWFkb25seSBnZWFlbmRlcnQkOiBTdWJqZWN0PHZvaWQ+ID0gbmV3IFN1YmplY3QoKTtcbiAgcHVibGljIHJlYWRvbmx5IGdlYWVuZGVydDogT2JzZXJ2YWJsZTx2b2lkPiA9IHRoaXMuZ2VhZW5kZXJ0JC5hc09ic2VydmFibGUoKTtcblxuICBjb25zdHJ1Y3Rvcihwcml2YXRlIGNkcjogQ2hhbmdlRGV0ZWN0b3JSZWYpIHtcbiAgICBzdXBlcigpO1xuICB9XG5cbiAgcHVibGljIGF1c3dhZWhsZW4odmFsdWU6IHVua25vd24pOiB2b2lkIHtcbiAgICBpZiAodGhpcy5kaXNhYmxlZCB8fCB2YWx1ZSA9PT0gdGhpcy5fdmFsdWUpIHtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgdGhpcy53ZXJ0U2V0emVuKHZhbHVlKTtcbiAgICBpZiAoVXRpbC5pc0RlZmluZWQodGhpcy5mb3JtQ29udHJvbCkpIHtcbiAgICAgIHRoaXMuZm9ybUNvbnRyb2wuc2V0VmFsdWUodmFsdWUpO1xuICAgICAgdGhpcy5mb3JtQ29udHJvbC5tYXJrQXNEaXJ0eSgpO1xuICAgICAgdGhpcy5mb3JtQ29udHJvbC5tYXJrQXNUb3VjaGVkKCk7XG4gICAgfVxuICAgIHRoaXMudmFsdWVDaGFuZ2UuZW1pdCh2YWx1ZSk7XG4gIH1cblxuICBwdWJsaWMgd2VpdGVyKHZvbjogdW5rbm93biwgcmljaHR1bmc6IDEgfCAtMSk6IHZvaWQge1xuICAgIGNvbnN0IHdhZWhsYmFyOiBNcmRSYWRpb0J1dHRvbkNvbXBvbmVudFtdID0gKHRoaXMuYnV0dG9ucz8udG9BcnJheSgpID8/IFtdKS5maWx0ZXIoKGJ1dHRvbjogTXJkUmFkaW9CdXR0b25Db21wb25lbnQpID0+ICFidXR0b24uZGlzYWJsZWQpO1xuICAgIGlmICh3YWVobGJhci5sZW5ndGggPT09IDApIHtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgY29uc3QgaW5kZXg6IG51bWJlciA9IHdhZWhsYmFyLmZpbmRJbmRleCgoYnV0dG9uOiBNcmRSYWRpb0J1dHRvbkNvbXBvbmVudCkgPT4gYnV0dG9uLnZhbHVlID09PSB2b24pO1xuICAgIGNvbnN0IHppZWw6IE1yZFJhZGlvQnV0dG9uQ29tcG9uZW50ID0gd2FlaGxiYXJbKGluZGV4ICsgcmljaHR1bmcgKyB3YWVobGJhci5sZW5ndGgpICUgd2FlaGxiYXIubGVuZ3RoXTtcbiAgICB0aGlzLmF1c3dhZWhsZW4oemllbC52YWx1ZSk7XG4gICAgemllbC5mb2t1c3NpZXJlbigpO1xuICB9XG5cbiAgcHJpdmF0ZSB3ZXJ0U2V0emVuKHZhbHVlOiB1bmtub3duKTogdm9pZCB7XG4gICAgdGhpcy5fdmFsdWUgPSB2YWx1ZTtcbiAgICB0aGlzLmdlYWVuZGVydCQubmV4dCgpO1xuICAgIHRoaXMuY2RyLm1hcmtGb3JDaGVjaygpO1xuICB9XG59XG4iLCI8bmctY29udGVudD48L25nLWNvbnRlbnQ+XG4iXX0=