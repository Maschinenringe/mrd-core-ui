import { booleanAttribute, ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { BaseObject, SubscriptionHandler, Util } from 'mrd-core';
import { merge } from 'rxjs';
import { colorAttribute } from './../../../../common/transforms/color-transform';
import { sizeAttribute } from './../../../../common/transforms/size-transform';
import { MrdToggleSwitchState } from '../../common/enum/mrd-toggle-switch-state.enum';
import { ConfigUtil } from './../../../../common/util/config.util';
import { controlBeobachten } from './../../../../common/util/control-beobachter';
import * as i0 from "@angular/core";
import * as i1 from "@angular/common";
function MrdToggleSwitchComponent_img_4_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "img", 7);
} if (rf & 2) {
    const bild_r2 = ctx.ngIf;
    i0.ɵɵproperty("src", bild_r2, i0.ɵɵsanitizeUrl);
} }
function MrdToggleSwitchComponent_div_5_Template(rf, ctx) { if (rf & 1) {
    const _r4 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 8)(1, "div", 9);
    i0.ɵɵlistener("click", function MrdToggleSwitchComponent_div_5_Template_div_click_1_listener($event) { i0.ɵɵrestoreView(_r4); const ctx_r3 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r3.toggle($event, ctx_r3.MrdToggleSwitchState.LEFT)); });
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(2, "div", 9);
    i0.ɵɵlistener("click", function MrdToggleSwitchComponent_div_5_Template_div_click_2_listener($event) { i0.ɵɵrestoreView(_r4); const ctx_r5 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r5.toggle($event, ctx_r5.MrdToggleSwitchState.RIGHT)); });
    i0.ɵɵelementEnd()();
} }
const _c0 = function (a0, a1, a2, a3, a4) { return { "mrd-toggle-switch-disabled": a0, "mrd-toggle-switch-aus": a1, "mrd-toggle-switch-state-left": a2, "mrd-toggle-switch-state-neutral": a3, "mrd-toggle-switch-state-right": a4 }; };
const _c1 = ["*"];
/**
 * Schalter mit zwei Betriebsarten:
 * - Auswahl ueber `state`/`stateChange` (links, neutral, rechts), beide Seiten in `bgColor`
 * - An/Aus ueber `[(checked)]` oder `[mrdFormControl]`: aus = links in `bgNeutralColor`, an = rechts in `bgColor`
 * Inhalt zwischen den Tags wird als klickbare Beschriftung angezeigt.
 */
export class MrdToggleSwitchComponent extends BaseObject {
    cdr;
    MrdToggleSwitchState = MrdToggleSwitchState;
    bgColor;
    bgNeutralColor;
    knobColor;
    knobNeutralColor;
    width;
    height;
    bgDisabledColor;
    knobDisabledColor;
    disabled = false;
    /** Schmale Schiene mit rundem Knopf in voller Hoehe; `height` ist dann der Knopf-Durchmesser */
    slim = false;
    /** Nur bei `slim` */
    trackHeight;
    /** Nur bei `slim`, z. B. `1px solid #293D4F` oder `none` */
    knobBorder;
    /** Position der Beschriftung (Inhalt zwischen den Tags) relativ zum Schalter */
    labelPosition = 'after';
    /** Bild im Knopf je Zustand (URL zu jpg/png/svg/...); in der An/Aus-Betriebsart ist links aus und rechts an */
    imageLeft;
    imageNeutral;
    imageRight;
    set state(value) {
        if (this._state !== value) {
            this._state = value;
            this.stateChange.emit(this._state);
        }
        this.cdr.detectChanges();
    }
    get state() {
        return this._state;
    }
    _state = MrdToggleSwitchState.NEUTRAL;
    /** Schaltet in die An/Aus-Betriebsart; null/undefined gilt als aus */
    set checked(value) {
        this.binaer = true;
        this._state = value ? MrdToggleSwitchState.RIGHT : MrdToggleSwitchState.LEFT;
        this.cdr.markForCheck();
    }
    get checked() {
        return this._state === MrdToggleSwitchState.RIGHT;
    }
    /** Schaltet in die An/Aus-Betriebsart und uebernimmt Wert und Deaktivierung des Controls */
    set formControl(control) {
        this.formularAbo?.unsubscribe();
        this.controlAbmelden?.();
        this.controlAbmelden = undefined;
        this._formControl = control;
        if (Util.isDefined(control)) {
            this.binaer = true;
            this.formularWertUebernehmen();
            // statusChanges, damit disable()/enable() auch bei OnPush sichtbar werden
            this.formularAbo = this.watch(merge(control.valueChanges, control.control.statusChanges), new SubscriptionHandler(() => this.formularWertUebernehmen()));
            // Auch Aenderungen ohne Event (emitEvent: false)
            this.controlAbmelden = controlBeobachten(control.control, () => this.formularWertUebernehmen(), () => this.formularWertUebernehmen());
        }
    }
    get formControl() {
        return this._formControl;
    }
    _formControl;
    formularAbo;
    controlAbmelden;
    stateChange = new EventEmitter();
    /** Nur bei Bedienung durch den Nutzer, nicht beim Setzen von `checked` oder des Formularwerts */
    checkedChange = new EventEmitter();
    /** An/Aus-Betriebsart: aus wird in den Neutral-Farben dargestellt statt wie eine Auswahl-Seite */
    binaer = false;
    _config = ConfigUtil.getConfig();
    constructor(cdr) {
        super();
        this.cdr = cdr;
    }
    ngOnDestroy() {
        this.controlAbmelden?.();
        super.ngOnDestroy();
    }
    get istDeaktiviert() {
        return this.disabled || !!this._formControl?.disabled;
    }
    get aktuellesBild() {
        switch (this._state) {
            case MrdToggleSwitchState.LEFT: return this.imageLeft;
            case MrdToggleSwitchState.RIGHT: return this.imageRight;
            default: return this.imageNeutral;
        }
    }
    ngOnInit() {
        const slimConfig = this._config.toggleSwitch.slim ?? {};
        if (!this.width) {
            this.width = this.slim ? slimConfig.width : this._config.toggleSwitch.width;
        }
        if (!this.height) {
            this.height = this.slim ? slimConfig.height : this._config.toggleSwitch.height;
        }
        if (!this.trackHeight) {
            this.trackHeight = slimConfig.trackHeight;
        }
        if (!this.knobBorder) {
            this.knobBorder = slimConfig.knobBorder;
        }
        if (!this.bgColor) {
            this.bgColor = this._config.toggleSwitch.bgColor;
        }
        if (!this.bgNeutralColor) {
            this.bgNeutralColor = this._config.toggleSwitch.bgNeutralColor;
        }
        if (!this.knobColor) {
            this.knobColor = this._config.toggleSwitch.knobColor;
        }
        if (!this.knobNeutralColor) {
            this.knobNeutralColor = this._config.toggleSwitch.knobNeutralColor;
        }
        if (!this.bgDisabledColor) {
            this.bgDisabledColor = this._config.toggleSwitch.bgDisabledColor;
        }
        if (!this.knobDisabledColor) {
            this.knobDisabledColor = this._config.toggleSwitch.knobDisabledColor;
        }
        this.cdr.detectChanges();
    }
    toggle(event, state) {
        event.stopPropagation();
        // Leertaste wuerde sonst die Seite scrollen
        event.preventDefault();
        if (!this.istDeaktiviert) {
            if (state) {
                this.state = state;
            }
            else {
                this.state = this.state === MrdToggleSwitchState.LEFT ? MrdToggleSwitchState.RIGHT : MrdToggleSwitchState.LEFT;
            }
            if (this.binaer) {
                if (Util.isDefined(this._formControl)) {
                    this._formControl.markAsDirty();
                    this._formControl.setValue(this.checked);
                    this._formControl.markAsTouched();
                }
                this.checkedChange.emit(this.checked);
            }
        }
        this.cdr.detectChanges();
    }
    formularWertUebernehmen() {
        this._state = this._formControl.value ? MrdToggleSwitchState.RIGHT : MrdToggleSwitchState.LEFT;
        this.cdr.markForCheck();
    }
    /** @nocollapse */ static ɵfac = function MrdToggleSwitchComponent_Factory(t) { return new (t || MrdToggleSwitchComponent)(i0.ɵɵdirectiveInject(i0.ChangeDetectorRef)); };
    /** @nocollapse */ static ɵcmp = /** @pureOrBreakMyCode */ i0.ɵɵdefineComponent({ type: MrdToggleSwitchComponent, selectors: [["mrd-toggle-switch"]], hostAttrs: ["role", "switch"], hostVars: 3, hostBindings: function MrdToggleSwitchComponent_HostBindings(rf, ctx) { if (rf & 1) {
            i0.ɵɵlistener("keydown.space", function MrdToggleSwitchComponent_keydown_space_HostBindingHandler($event) { return ctx.toggle($event); })("keydown.enter", function MrdToggleSwitchComponent_keydown_enter_HostBindingHandler($event) { return ctx.toggle($event); });
        } if (rf & 2) {
            i0.ɵɵattribute("aria-checked", ctx.state === ctx.MrdToggleSwitchState.RIGHT)("aria-disabled", ctx.istDeaktiviert)("tabindex", ctx.istDeaktiviert ? -1 : 0);
        } }, inputs: { bgColor: ["bgColor", "bgColor", colorAttribute], bgNeutralColor: ["bgNeutralColor", "bgNeutralColor", colorAttribute], knobColor: ["knobColor", "knobColor", colorAttribute], knobNeutralColor: ["knobNeutralColor", "knobNeutralColor", colorAttribute], width: ["width", "width", sizeAttribute], height: ["height", "height", sizeAttribute], bgDisabledColor: ["bgDisabledColor", "bgDisabledColor", colorAttribute], knobDisabledColor: ["knobDisabledColor", "knobDisabledColor", colorAttribute], disabled: ["disabled", "disabled", booleanAttribute], slim: ["slim", "slim", booleanAttribute], trackHeight: ["trackHeight", "trackHeight", sizeAttribute], knobBorder: "knobBorder", labelPosition: "labelPosition", imageLeft: "imageLeft", imageNeutral: "imageNeutral", imageRight: "imageRight", state: "state", checked: ["checked", "checked", booleanAttribute], formControl: ["mrdFormControl", "formControl"] }, outputs: { stateChange: "stateChange", checkedChange: "checkedChange" }, features: [i0.ɵɵInputTransformsFeature, i0.ɵɵInheritDefinitionFeature], ngContentSelectors: _c1, decls: 8, vars: 35, consts: [[1, "mrd-toggle-switch-wrapper"], [1, "mrd-toggle-switch-container"], [1, "mrd-toggle-switch-background", 3, "ngClass", "click"], [1, "mrd-toggle-switch-knob"], ["class", "mrd-toggle-switch-bild", "alt", "", 3, "src", 4, "ngIf"], ["class", "mrd-toggle-swtich-neutral-clickareas", 4, "ngIf"], [1, "mrd-toggle-switch-label", 3, "click"], ["alt", "", 1, "mrd-toggle-switch-bild", 3, "src"], [1, "mrd-toggle-swtich-neutral-clickareas"], [1, "mrd-toggle-switch-neutral-clickarea", 3, "click"]], template: function MrdToggleSwitchComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵprojectionDef();
            i0.ɵɵelementStart(0, "div", 0)(1, "div", 1)(2, "div", 2);
            i0.ɵɵlistener("click", function MrdToggleSwitchComponent_Template_div_click_2_listener($event) { return ctx.toggle($event); });
            i0.ɵɵelementStart(3, "div", 3);
            i0.ɵɵtemplate(4, MrdToggleSwitchComponent_img_4_Template, 1, 1, "img", 4);
            i0.ɵɵelementEnd();
            i0.ɵɵtemplate(5, MrdToggleSwitchComponent_div_5_Template, 3, 0, "div", 5);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(6, "span", 6);
            i0.ɵɵlistener("click", function MrdToggleSwitchComponent_Template_span_click_6_listener($event) { return ctx.toggle($event); });
            i0.ɵɵprojection(7);
            i0.ɵɵelementEnd()();
        } if (rf & 2) {
            i0.ɵɵclassProp("mrd-toggle-switch-label-before", ctx.labelPosition === "before");
            i0.ɵɵadvance(1);
            i0.ɵɵstyleProp("--bg-color", ctx.bgColor)("--knob-color", ctx.knobColor)("--bg-neutral-color", ctx.bgNeutralColor)("--knob-neutral-color", ctx.knobNeutralColor)("--bg-disabled-color", ctx.bgDisabledColor)("--knob-disabled-color", ctx.knobDisabledColor)("--width", ctx.width)("--height", ctx.height)("--track-height", ctx.trackHeight)("--knob-border", ctx.knobBorder);
            i0.ɵɵclassProp("mrd-toggle-switch-slim", ctx.slim);
            i0.ɵɵadvance(1);
            i0.ɵɵproperty("ngClass", i0.ɵɵpureFunction5(29, _c0, ctx.istDeaktiviert, ctx.binaer && ctx.state === ctx.MrdToggleSwitchState.LEFT, ctx.state === ctx.MrdToggleSwitchState.LEFT, ctx.state === ctx.MrdToggleSwitchState.NEUTRAL, ctx.state === ctx.MrdToggleSwitchState.RIGHT));
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("ngIf", ctx.aktuellesBild);
            i0.ɵɵadvance(1);
            i0.ɵɵproperty("ngIf", !ctx.istDeaktiviert && ctx.state === ctx.MrdToggleSwitchState.NEUTRAL);
            i0.ɵɵadvance(1);
            i0.ɵɵclassProp("mrd-toggle-switch-label-disabled", ctx.istDeaktiviert);
        } }, dependencies: [i1.NgClass, i1.NgIf], styles: ["[_nghost-%COMP%]{width:-moz-fit-content;width:fit-content;height:-moz-fit-content;height:fit-content;outline:none}[_nghost-%COMP%]:focus-visible   .mrd-toggle-switch-background[_ngcontent-%COMP%]{outline:2px solid var(--bg-color);outline-offset:2px}.mrd-toggle-switch-wrapper[_ngcontent-%COMP%]{display:flex;align-items:center;gap:var(--mrd-toggle-switch-label-gap, 8px);width:-moz-fit-content;width:fit-content}.mrd-toggle-switch-wrapper.mrd-toggle-switch-label-before[_ngcontent-%COMP%]{flex-direction:row-reverse}.mrd-toggle-switch-label[_ngcontent-%COMP%]{cursor:pointer;-webkit-user-select:none;-moz-user-select:none;user-select:none}.mrd-toggle-switch-label[_ngcontent-%COMP%]:empty{display:none}.mrd-toggle-switch-label.mrd-toggle-switch-label-disabled[_ngcontent-%COMP%]{cursor:initial;opacity:.6}.mrd-toggle-switch-container[_ngcontent-%COMP%]{display:block;width:var(--width);height:var(--height)}.mrd-toggle-switch-container[_ngcontent-%COMP%]   .mrd-toggle-switch-background[_ngcontent-%COMP%]{position:relative;border-radius:999px;width:100%;height:100%}.mrd-toggle-switch-container[_ngcontent-%COMP%]   .mrd-toggle-switch-background[_ngcontent-%COMP%]   .mrd-toggle-switch-knob[_ngcontent-%COMP%]{border-radius:999px;position:absolute;top:2px;width:calc(var(--width) * .6);height:calc(var(--height) - 4px);transition:left .3s ease;overflow:hidden}.mrd-toggle-switch-container[_ngcontent-%COMP%]   .mrd-toggle-switch-background[_ngcontent-%COMP%]   .mrd-toggle-switch-knob[_ngcontent-%COMP%]   .mrd-toggle-switch-bild[_ngcontent-%COMP%]{display:block;width:100%;height:100%;-o-object-fit:cover;object-fit:cover;pointer-events:none}.mrd-toggle-switch-container[_ngcontent-%COMP%]   .mrd-toggle-switch-background.mrd-toggle-switch-state-left[_ngcontent-%COMP%]   .mrd-toggle-switch-knob[_ngcontent-%COMP%]{left:2px}.mrd-toggle-switch-container[_ngcontent-%COMP%]   .mrd-toggle-switch-background.mrd-toggle-switch-state-right[_ngcontent-%COMP%]   .mrd-toggle-switch-knob[_ngcontent-%COMP%]{left:calc(var(--width) - var(--width) * .6 - 2px)}.mrd-toggle-switch-container[_ngcontent-%COMP%]   .mrd-toggle-switch-background.mrd-toggle-switch-state-neutral[_ngcontent-%COMP%]   .mrd-toggle-switch-knob[_ngcontent-%COMP%]{left:calc((var(--width) - var(--width) * .6) / 2)}.mrd-toggle-switch-container[_ngcontent-%COMP%]   .mrd-toggle-switch-background[_ngcontent-%COMP%]:not(.mrd-toggle-switch-disabled){background-color:var(--bg-color);cursor:pointer}.mrd-toggle-switch-container[_ngcontent-%COMP%]   .mrd-toggle-switch-background[_ngcontent-%COMP%]:not(.mrd-toggle-switch-disabled)   .mrd-toggle-switch-knob[_ngcontent-%COMP%]{background-color:var(--knob-color)}.mrd-toggle-switch-container[_ngcontent-%COMP%]   .mrd-toggle-switch-background[_ngcontent-%COMP%]:not(.mrd-toggle-switch-disabled).mrd-toggle-switch-state-neutral, .mrd-toggle-switch-container[_ngcontent-%COMP%]   .mrd-toggle-switch-background[_ngcontent-%COMP%]:not(.mrd-toggle-switch-disabled).mrd-toggle-switch-aus{background-color:var(--bg-neutral-color)}.mrd-toggle-switch-container[_ngcontent-%COMP%]   .mrd-toggle-switch-background[_ngcontent-%COMP%]:not(.mrd-toggle-switch-disabled).mrd-toggle-switch-state-neutral   .mrd-toggle-switch-knob[_ngcontent-%COMP%], .mrd-toggle-switch-container[_ngcontent-%COMP%]   .mrd-toggle-switch-background[_ngcontent-%COMP%]:not(.mrd-toggle-switch-disabled).mrd-toggle-switch-aus   .mrd-toggle-switch-knob[_ngcontent-%COMP%]{background-color:var(--knob-neutral-color)}.mrd-toggle-switch-container[_ngcontent-%COMP%]   .mrd-toggle-switch-background[_ngcontent-%COMP%]:not(.mrd-toggle-switch-disabled)   .mrd-toggle-swtich-neutral-clickareas[_ngcontent-%COMP%]{position:absolute;top:0;left:0;width:100%;height:100%;display:flex;justify-content:space-between;align-items:center;pointer-events:none}.mrd-toggle-switch-container[_ngcontent-%COMP%]   .mrd-toggle-switch-background[_ngcontent-%COMP%]:not(.mrd-toggle-switch-disabled)   .mrd-toggle-swtich-neutral-clickareas[_ngcontent-%COMP%]   .mrd-toggle-switch-neutral-clickarea[_ngcontent-%COMP%]{width:50%;height:100%;pointer-events:all}.mrd-toggle-switch-container[_ngcontent-%COMP%]   .mrd-toggle-switch-background.mrd-toggle-switch-disabled[_ngcontent-%COMP%]{background-color:var(--bg-disabled-color);cursor:initial}.mrd-toggle-switch-container[_ngcontent-%COMP%]   .mrd-toggle-switch-background.mrd-toggle-switch-disabled[_ngcontent-%COMP%]   .mrd-toggle-switch-knob[_ngcontent-%COMP%]{background-color:var(--knob-disabled-color)}.mrd-toggle-switch-container.mrd-toggle-switch-slim[_ngcontent-%COMP%]{position:relative}.mrd-toggle-switch-container.mrd-toggle-switch-slim[_ngcontent-%COMP%]   .mrd-toggle-switch-background[_ngcontent-%COMP%]{position:absolute;top:calc((var(--height) - var(--track-height)) / 2);height:var(--track-height)}.mrd-toggle-switch-container.mrd-toggle-switch-slim[_ngcontent-%COMP%]   .mrd-toggle-switch-background[_ngcontent-%COMP%]:before{content:\"\";position:absolute;inset:calc((var(--track-height) - var(--height)) / 2) 0}.mrd-toggle-switch-container.mrd-toggle-switch-slim[_ngcontent-%COMP%]   .mrd-toggle-switch-background[_ngcontent-%COMP%]   .mrd-toggle-switch-knob[_ngcontent-%COMP%]{box-sizing:border-box;top:calc((var(--track-height) - var(--height)) / 2);width:var(--height);height:var(--height);border:var(--knob-border);box-shadow:0 1px 3px #0000004d}.mrd-toggle-switch-container.mrd-toggle-switch-slim[_ngcontent-%COMP%]   .mrd-toggle-switch-background.mrd-toggle-switch-state-left[_ngcontent-%COMP%]   .mrd-toggle-switch-knob[_ngcontent-%COMP%]{left:0}.mrd-toggle-switch-container.mrd-toggle-switch-slim[_ngcontent-%COMP%]   .mrd-toggle-switch-background.mrd-toggle-switch-state-right[_ngcontent-%COMP%]   .mrd-toggle-switch-knob[_ngcontent-%COMP%]{left:calc(var(--width) - var(--height))}.mrd-toggle-switch-container.mrd-toggle-switch-slim[_ngcontent-%COMP%]   .mrd-toggle-switch-background.mrd-toggle-switch-state-neutral[_ngcontent-%COMP%]   .mrd-toggle-switch-knob[_ngcontent-%COMP%]{left:calc((var(--width) - var(--height)) / 2)}"], changeDetection: 0 });
}
(function () { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(MrdToggleSwitchComponent, [{
        type: Component,
        args: [{ selector: 'mrd-toggle-switch', changeDetection: ChangeDetectionStrategy.OnPush, host: {
                    'role': 'switch',
                    '[attr.aria-checked]': 'state === MrdToggleSwitchState.RIGHT',
                    '[attr.aria-disabled]': 'istDeaktiviert',
                    '[attr.tabindex]': 'istDeaktiviert ? -1 : 0',
                    '(keydown.space)': 'toggle($event)',
                    '(keydown.enter)': 'toggle($event)'
                }, template: "<div class=\"mrd-toggle-switch-wrapper\" [class.mrd-toggle-switch-label-before]=\"labelPosition === 'before'\">\n    <div\n        [style.--bg-color]=\"bgColor\"\n        [style.--knob-color]=\"knobColor\"\n        [style.--bg-neutral-color]=\"bgNeutralColor\"\n        [style.--knob-neutral-color]=\"knobNeutralColor\"\n        [style.--bg-disabled-color]=\"bgDisabledColor\"\n        [style.--knob-disabled-color]=\"knobDisabledColor\"\n        [style.--width]=\"width\"\n        [style.--height]=\"height\"\n        [style.--track-height]=\"trackHeight\"\n        [style.--knob-border]=\"knobBorder\"\n        [class.mrd-toggle-switch-slim]=\"slim\"\n        class=\"mrd-toggle-switch-container\">\n        <div class=\"mrd-toggle-switch-background\" (click)=\"toggle($event)\"\n            [ngClass]=\"{'mrd-toggle-switch-disabled': istDeaktiviert,\n                    'mrd-toggle-switch-aus': binaer && state === MrdToggleSwitchState.LEFT,\n                    'mrd-toggle-switch-state-left': state === MrdToggleSwitchState.LEFT,\n                    'mrd-toggle-switch-state-neutral': state === MrdToggleSwitchState.NEUTRAL,\n                    'mrd-toggle-switch-state-right': state === MrdToggleSwitchState.RIGHT}\">\n            <div class=\"mrd-toggle-switch-knob\">\n                <img *ngIf=\"aktuellesBild as bild\" class=\"mrd-toggle-switch-bild\" [src]=\"bild\" alt=\"\">\n            </div>\n            <div class=\"mrd-toggle-swtich-neutral-clickareas\" *ngIf=\"!istDeaktiviert && state === MrdToggleSwitchState.NEUTRAL\">\n                <div class=\"mrd-toggle-switch-neutral-clickarea\" (click)=\"toggle($event,MrdToggleSwitchState.LEFT)\"></div>\n                <div class=\"mrd-toggle-switch-neutral-clickarea\" (click)=\"toggle($event,MrdToggleSwitchState.RIGHT)\"></div>\n            </div>\n        </div>\n    </div>\n    <span class=\"mrd-toggle-switch-label\" [class.mrd-toggle-switch-label-disabled]=\"istDeaktiviert\" (click)=\"toggle($event)\"><ng-content></ng-content></span>\n</div>\n", styles: [":host{width:-moz-fit-content;width:fit-content;height:-moz-fit-content;height:fit-content;outline:none}:host(:focus-visible) .mrd-toggle-switch-background{outline:2px solid var(--bg-color);outline-offset:2px}.mrd-toggle-switch-wrapper{display:flex;align-items:center;gap:var(--mrd-toggle-switch-label-gap, 8px);width:-moz-fit-content;width:fit-content}.mrd-toggle-switch-wrapper.mrd-toggle-switch-label-before{flex-direction:row-reverse}.mrd-toggle-switch-label{cursor:pointer;-webkit-user-select:none;-moz-user-select:none;user-select:none}.mrd-toggle-switch-label:empty{display:none}.mrd-toggle-switch-label.mrd-toggle-switch-label-disabled{cursor:initial;opacity:.6}.mrd-toggle-switch-container{display:block;width:var(--width);height:var(--height)}.mrd-toggle-switch-container .mrd-toggle-switch-background{position:relative;border-radius:999px;width:100%;height:100%}.mrd-toggle-switch-container .mrd-toggle-switch-background .mrd-toggle-switch-knob{border-radius:999px;position:absolute;top:2px;width:calc(var(--width) * .6);height:calc(var(--height) - 4px);transition:left .3s ease;overflow:hidden}.mrd-toggle-switch-container .mrd-toggle-switch-background .mrd-toggle-switch-knob .mrd-toggle-switch-bild{display:block;width:100%;height:100%;-o-object-fit:cover;object-fit:cover;pointer-events:none}.mrd-toggle-switch-container .mrd-toggle-switch-background.mrd-toggle-switch-state-left .mrd-toggle-switch-knob{left:2px}.mrd-toggle-switch-container .mrd-toggle-switch-background.mrd-toggle-switch-state-right .mrd-toggle-switch-knob{left:calc(var(--width) - var(--width) * .6 - 2px)}.mrd-toggle-switch-container .mrd-toggle-switch-background.mrd-toggle-switch-state-neutral .mrd-toggle-switch-knob{left:calc((var(--width) - var(--width) * .6) / 2)}.mrd-toggle-switch-container .mrd-toggle-switch-background:not(.mrd-toggle-switch-disabled){background-color:var(--bg-color);cursor:pointer}.mrd-toggle-switch-container .mrd-toggle-switch-background:not(.mrd-toggle-switch-disabled) .mrd-toggle-switch-knob{background-color:var(--knob-color)}.mrd-toggle-switch-container .mrd-toggle-switch-background:not(.mrd-toggle-switch-disabled).mrd-toggle-switch-state-neutral,.mrd-toggle-switch-container .mrd-toggle-switch-background:not(.mrd-toggle-switch-disabled).mrd-toggle-switch-aus{background-color:var(--bg-neutral-color)}.mrd-toggle-switch-container .mrd-toggle-switch-background:not(.mrd-toggle-switch-disabled).mrd-toggle-switch-state-neutral .mrd-toggle-switch-knob,.mrd-toggle-switch-container .mrd-toggle-switch-background:not(.mrd-toggle-switch-disabled).mrd-toggle-switch-aus .mrd-toggle-switch-knob{background-color:var(--knob-neutral-color)}.mrd-toggle-switch-container .mrd-toggle-switch-background:not(.mrd-toggle-switch-disabled) .mrd-toggle-swtich-neutral-clickareas{position:absolute;top:0;left:0;width:100%;height:100%;display:flex;justify-content:space-between;align-items:center;pointer-events:none}.mrd-toggle-switch-container .mrd-toggle-switch-background:not(.mrd-toggle-switch-disabled) .mrd-toggle-swtich-neutral-clickareas .mrd-toggle-switch-neutral-clickarea{width:50%;height:100%;pointer-events:all}.mrd-toggle-switch-container .mrd-toggle-switch-background.mrd-toggle-switch-disabled{background-color:var(--bg-disabled-color);cursor:initial}.mrd-toggle-switch-container .mrd-toggle-switch-background.mrd-toggle-switch-disabled .mrd-toggle-switch-knob{background-color:var(--knob-disabled-color)}.mrd-toggle-switch-container.mrd-toggle-switch-slim{position:relative}.mrd-toggle-switch-container.mrd-toggle-switch-slim .mrd-toggle-switch-background{position:absolute;top:calc((var(--height) - var(--track-height)) / 2);height:var(--track-height)}.mrd-toggle-switch-container.mrd-toggle-switch-slim .mrd-toggle-switch-background:before{content:\"\";position:absolute;inset:calc((var(--track-height) - var(--height)) / 2) 0}.mrd-toggle-switch-container.mrd-toggle-switch-slim .mrd-toggle-switch-background .mrd-toggle-switch-knob{box-sizing:border-box;top:calc((var(--track-height) - var(--height)) / 2);width:var(--height);height:var(--height);border:var(--knob-border);box-shadow:0 1px 3px #0000004d}.mrd-toggle-switch-container.mrd-toggle-switch-slim .mrd-toggle-switch-background.mrd-toggle-switch-state-left .mrd-toggle-switch-knob{left:0}.mrd-toggle-switch-container.mrd-toggle-switch-slim .mrd-toggle-switch-background.mrd-toggle-switch-state-right .mrd-toggle-switch-knob{left:calc(var(--width) - var(--height))}.mrd-toggle-switch-container.mrd-toggle-switch-slim .mrd-toggle-switch-background.mrd-toggle-switch-state-neutral .mrd-toggle-switch-knob{left:calc((var(--width) - var(--height)) / 2)}\n"] }]
    }], function () { return [{ type: i0.ChangeDetectorRef }]; }, { bgColor: [{
            type: Input,
            args: [{ transform: colorAttribute }]
        }], bgNeutralColor: [{
            type: Input,
            args: [{ transform: colorAttribute }]
        }], knobColor: [{
            type: Input,
            args: [{ transform: colorAttribute }]
        }], knobNeutralColor: [{
            type: Input,
            args: [{ transform: colorAttribute }]
        }], width: [{
            type: Input,
            args: [{ transform: sizeAttribute }]
        }], height: [{
            type: Input,
            args: [{ transform: sizeAttribute }]
        }], bgDisabledColor: [{
            type: Input,
            args: [{ transform: colorAttribute }]
        }], knobDisabledColor: [{
            type: Input,
            args: [{ transform: colorAttribute }]
        }], disabled: [{
            type: Input,
            args: [{ transform: booleanAttribute }]
        }], slim: [{
            type: Input,
            args: [{ transform: booleanAttribute }]
        }], trackHeight: [{
            type: Input,
            args: [{ transform: sizeAttribute }]
        }], knobBorder: [{
            type: Input
        }], labelPosition: [{
            type: Input
        }], imageLeft: [{
            type: Input
        }], imageNeutral: [{
            type: Input
        }], imageRight: [{
            type: Input
        }], state: [{
            type: Input
        }], checked: [{
            type: Input,
            args: [{ transform: booleanAttribute }]
        }], formControl: [{
            type: Input,
            args: ['mrdFormControl']
        }], stateChange: [{
            type: Output
        }], checkedChange: [{
            type: Output
        }] }); })();
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibXJkLXRvZ2dsZS1zd2l0Y2guY29tcG9uZW50LmpzIiwic291cmNlUm9vdCI6IiIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vcHJvamVjdHMvbXJkLWNvcmUtdWkvc3JjL2xpYi9tb2R1bGVzL21yZC10b2dnbGUtc3dpdGNoL2NvbXBvbmVudHMvbXJkLXRvZ2dsZS1zd2l0Y2gvbXJkLXRvZ2dsZS1zd2l0Y2guY29tcG9uZW50LnRzIiwiLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vcHJvamVjdHMvbXJkLWNvcmUtdWkvc3JjL2xpYi9tb2R1bGVzL21yZC10b2dnbGUtc3dpdGNoL2NvbXBvbmVudHMvbXJkLXRvZ2dsZS1zd2l0Y2gvbXJkLXRvZ2dsZS1zd2l0Y2guY29tcG9uZW50Lmh0bWwiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUEsT0FBTyxFQUFFLGdCQUFnQixFQUFFLHVCQUF1QixFQUFxQixTQUFTLEVBQUUsWUFBWSxFQUFFLEtBQUssRUFBVSxNQUFNLEVBQUUsTUFBTSxlQUFlLENBQUM7QUFDN0ksT0FBTyxFQUF5QixVQUFVLEVBQUUsbUJBQW1CLEVBQUUsSUFBSSxFQUFFLE1BQU0sVUFBVSxDQUFDO0FBQ3hGLE9BQU8sRUFBRSxLQUFLLEVBQWdCLE1BQU0sTUFBTSxDQUFDO0FBQzNDLE9BQU8sRUFBRSxjQUFjLEVBQUUsTUFBTSxpREFBaUQsQ0FBQztBQUNqRixPQUFPLEVBQUUsYUFBYSxFQUFFLE1BQU0sZ0RBQWdELENBQUM7QUFDL0UsT0FBTyxFQUFFLG9CQUFvQixFQUFFLE1BQU0sZ0RBQWdELENBQUM7QUFFdEYsT0FBTyxFQUFFLFVBQVUsRUFBRSxNQUFNLHVDQUF1QyxDQUFDO0FBQ25FLE9BQU8sRUFBRSxpQkFBaUIsRUFBRSxNQUFNLDhDQUE4QyxDQUFDOzs7O0lDYWpFLHlCQUFzRjs7O0lBQXBCLCtDQUFZOzs7O0lBRWxGLDhCQUFvSCxhQUFBO0lBQy9ELHdLQUFTLGVBQUEsdURBQXdDLENBQUEsSUFBQztJQUFDLGlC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O2tCQUFoRCxLQUFLO21CQUFDLEVBQUMsU0FBUyxFQUFFLGdCQUFnQixFQUFDO1lBVVAsV0FBVztrQkFBdkMsS0FBSzttQkFBQyxnQkFBZ0I7WUF3QmIsV0FBVztrQkFBcEIsTUFBTTtZQUdHLGFBQWE7a0JBQXRCLE1BQU0iLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgeyBib29sZWFuQXR0cmlidXRlLCBDaGFuZ2VEZXRlY3Rpb25TdHJhdGVneSwgQ2hhbmdlRGV0ZWN0b3JSZWYsIENvbXBvbmVudCwgRXZlbnRFbWl0dGVyLCBJbnB1dCwgT25Jbml0LCBPdXRwdXQgfSBmcm9tICdAYW5ndWxhci9jb3JlJztcbmltcG9ydCB7IEFjY2Vzc2FibGVGb3JtQ29udHJvbCwgQmFzZU9iamVjdCwgU3Vic2NyaXB0aW9uSGFuZGxlciwgVXRpbCB9IGZyb20gJ21yZC1jb3JlJztcbmltcG9ydCB7IG1lcmdlLCBTdWJzY3JpcHRpb24gfSBmcm9tICdyeGpzJztcbmltcG9ydCB7IGNvbG9yQXR0cmlidXRlIH0gZnJvbSAnLi8uLi8uLi8uLi8uLi9jb21tb24vdHJhbnNmb3Jtcy9jb2xvci10cmFuc2Zvcm0nO1xuaW1wb3J0IHsgc2l6ZUF0dHJpYnV0ZSB9IGZyb20gJy4vLi4vLi4vLi4vLi4vY29tbW9uL3RyYW5zZm9ybXMvc2l6ZS10cmFuc2Zvcm0nO1xuaW1wb3J0IHsgTXJkVG9nZ2xlU3dpdGNoU3RhdGUgfSBmcm9tICcuLi8uLi9jb21tb24vZW51bS9tcmQtdG9nZ2xlLXN3aXRjaC1zdGF0ZS5lbnVtJztcbmltcG9ydCB7IE1yZENvbmZpZ01vZGVsLCBNcmRUb2dnbGVTd2l0Y2hTbGltIH0gZnJvbSAnLi8uLi8uLi8uLi8uLi9jb21tb24vbW9kZWwvY29uZmlnLm1vZGVsJztcbmltcG9ydCB7IENvbmZpZ1V0aWwgfSBmcm9tICcuLy4uLy4uLy4uLy4uL2NvbW1vbi91dGlsL2NvbmZpZy51dGlsJztcbmltcG9ydCB7IGNvbnRyb2xCZW9iYWNodGVuIH0gZnJvbSAnLi8uLi8uLi8uLi8uLi9jb21tb24vdXRpbC9jb250cm9sLWJlb2JhY2h0ZXInO1xuXG4vKipcbiAqIFNjaGFsdGVyIG1pdCB6d2VpIEJldHJpZWJzYXJ0ZW46XG4gKiAtIEF1c3dhaGwgdWViZXIgYHN0YXRlYC9gc3RhdGVDaGFuZ2VgIChsaW5rcywgbmV1dHJhbCwgcmVjaHRzKSwgYmVpZGUgU2VpdGVuIGluIGBiZ0NvbG9yYFxuICogLSBBbi9BdXMgdWViZXIgYFsoY2hlY2tlZCldYCBvZGVyIGBbbXJkRm9ybUNvbnRyb2xdYDogYXVzID0gbGlua3MgaW4gYGJnTmV1dHJhbENvbG9yYCwgYW4gPSByZWNodHMgaW4gYGJnQ29sb3JgXG4gKiBJbmhhbHQgendpc2NoZW4gZGVuIFRhZ3Mgd2lyZCBhbHMga2xpY2tiYXJlIEJlc2NocmlmdHVuZyBhbmdlemVpZ3QuXG4gKi9cbkBDb21wb25lbnQoe1xuICBzZWxlY3RvcjogJ21yZC10b2dnbGUtc3dpdGNoJyxcbiAgdGVtcGxhdGVVcmw6ICcuL21yZC10b2dnbGUtc3dpdGNoLmNvbXBvbmVudC5odG1sJyxcbiAgc3R5bGVVcmxzOiBbJy4vbXJkLXRvZ2dsZS1zd2l0Y2guY29tcG9uZW50LnNjc3MnXSxcbiAgY2hhbmdlRGV0ZWN0aW9uOiBDaGFuZ2VEZXRlY3Rpb25TdHJhdGVneS5PblB1c2gsXG4gIGhvc3Q6IHtcbiAgICAncm9sZSc6ICdzd2l0Y2gnLFxuICAgICdbYXR0ci5hcmlhLWNoZWNrZWRdJzogJ3N0YXRlID09PSBNcmRUb2dnbGVTd2l0Y2hTdGF0ZS5SSUdIVCcsXG4gICAgJ1thdHRyLmFyaWEtZGlzYWJsZWRdJzogJ2lzdERlYWt0aXZpZXJ0JyxcbiAgICAnW2F0dHIudGFiaW5kZXhdJzogJ2lzdERlYWt0aXZpZXJ0ID8gLTEgOiAwJyxcbiAgICAnKGtleWRvd24uc3BhY2UpJzogJ3RvZ2dsZSgkZXZlbnQpJyxcbiAgICAnKGtleWRvd24uZW50ZXIpJzogJ3RvZ2dsZSgkZXZlbnQpJ1xuICB9XG59KVxuZXhwb3J0IGNsYXNzIE1yZFRvZ2dsZVN3aXRjaENvbXBvbmVudCBleHRlbmRzIEJhc2VPYmplY3QgaW1wbGVtZW50cyBPbkluaXQge1xuXG4gIHB1YmxpYyBNcmRUb2dnbGVTd2l0Y2hTdGF0ZSA9IE1yZFRvZ2dsZVN3aXRjaFN0YXRlO1xuXG4gIEBJbnB1dCh7dHJhbnNmb3JtOiBjb2xvckF0dHJpYnV0ZX0pIGJnQ29sb3I6IHN0cmluZztcblxuICBASW5wdXQoe3RyYW5zZm9ybTogY29sb3JBdHRyaWJ1dGV9KSBiZ05ldXRyYWxDb2xvcjogc3RyaW5nO1xuXG4gIEBJbnB1dCh7dHJhbnNmb3JtOiBjb2xvckF0dHJpYnV0ZX0pIGtub2JDb2xvcjogc3RyaW5nO1xuXG4gIEBJbnB1dCh7dHJhbnNmb3JtOiBjb2xvckF0dHJpYnV0ZX0pIGtub2JOZXV0cmFsQ29sb3I6IHN0cmluZztcblxuICBASW5wdXQoe3RyYW5zZm9ybTogc2l6ZUF0dHJpYnV0ZX0pIHdpZHRoOiBzdHJpbmc7XG5cbiAgQElucHV0KHt0cmFuc2Zvcm06IHNpemVBdHRyaWJ1dGV9KSBoZWlnaHQ6IHN0cmluZztcblxuICBASW5wdXQoe3RyYW5zZm9ybTogY29sb3JBdHRyaWJ1dGV9KSBiZ0Rpc2FibGVkQ29sb3I6IHN0cmluZztcblxuICBASW5wdXQoe3RyYW5zZm9ybTogY29sb3JBdHRyaWJ1dGV9KSBrbm9iRGlzYWJsZWRDb2xvcjogc3RyaW5nO1xuXG4gIEBJbnB1dCh7dHJhbnNmb3JtOiBib29sZWFuQXR0cmlidXRlfSkgZGlzYWJsZWQ6IGJvb2xlYW4gPSBmYWxzZTtcblxuICAvKiogU2NobWFsZSBTY2hpZW5lIG1pdCBydW5kZW0gS25vcGYgaW4gdm9sbGVyIEhvZWhlOyBgaGVpZ2h0YCBpc3QgZGFubiBkZXIgS25vcGYtRHVyY2htZXNzZXIgKi9cbiAgQElucHV0KHt0cmFuc2Zvcm06IGJvb2xlYW5BdHRyaWJ1dGV9KSBzbGltOiBib29sZWFuID0gZmFsc2U7XG5cbiAgLyoqIE51ciBiZWkgYHNsaW1gICovXG4gIEBJbnB1dCh7dHJhbnNmb3JtOiBzaXplQXR0cmlidXRlfSkgdHJhY2tIZWlnaHQ6IHN0cmluZztcblxuICAvKiogTnVyIGJlaSBgc2xpbWAsIHouIEIuIGAxcHggc29saWQgIzI5M0Q0RmAgb2RlciBgbm9uZWAgKi9cbiAgQElucHV0KCkga25vYkJvcmRlcjogc3RyaW5nO1xuXG4gIC8qKiBQb3NpdGlvbiBkZXIgQmVzY2hyaWZ0dW5nIChJbmhhbHQgendpc2NoZW4gZGVuIFRhZ3MpIHJlbGF0aXYgenVtIFNjaGFsdGVyICovXG4gIEBJbnB1dCgpIGxhYmVsUG9zaXRpb246ICdiZWZvcmUnIHwgJ2FmdGVyJyA9ICdhZnRlcic7XG5cbiAgLyoqIEJpbGQgaW0gS25vcGYgamUgWnVzdGFuZCAoVVJMIHp1IGpwZy9wbmcvc3ZnLy4uLik7IGluIGRlciBBbi9BdXMtQmV0cmllYnNhcnQgaXN0IGxpbmtzIGF1cyB1bmQgcmVjaHRzIGFuICovXG4gIEBJbnB1dCgpIGltYWdlTGVmdDogc3RyaW5nO1xuXG4gIEBJbnB1dCgpIGltYWdlTmV1dHJhbDogc3RyaW5nO1xuXG4gIEBJbnB1dCgpIGltYWdlUmlnaHQ6IHN0cmluZztcblxuICBASW5wdXQoKSBzZXQgc3RhdGUodmFsdWU6IE1yZFRvZ2dsZVN3aXRjaFN0YXRlKSB7XG4gICAgaWYodGhpcy5fc3RhdGUgIT09IHZhbHVlKSB7XG4gICAgICB0aGlzLl9zdGF0ZSA9IHZhbHVlO1xuICAgICAgdGhpcy5zdGF0ZUNoYW5nZS5lbWl0KHRoaXMuX3N0YXRlKTtcbiAgICB9XG4gICAgdGhpcy5jZHIuZGV0ZWN0Q2hhbmdlcygpO1xuICB9XG4gIHB1YmxpYyBnZXQgc3RhdGUoKTogTXJkVG9nZ2xlU3dpdGNoU3RhdGUge1xuICAgIHJldHVybiB0aGlzLl9zdGF0ZTtcbiAgfVxuXG4gIHByaXZhdGUgX3N0YXRlOiBNcmRUb2dnbGVTd2l0Y2hTdGF0ZSA9IE1yZFRvZ2dsZVN3aXRjaFN0YXRlLk5FVVRSQUw7XG5cbiAgLyoqIFNjaGFsdGV0IGluIGRpZSBBbi9BdXMtQmV0cmllYnNhcnQ7IG51bGwvdW5kZWZpbmVkIGdpbHQgYWxzIGF1cyAqL1xuICBASW5wdXQoe3RyYW5zZm9ybTogYm9vbGVhbkF0dHJpYnV0ZX0pIHNldCBjaGVja2VkKHZhbHVlOiBib29sZWFuKSB7XG4gICAgdGhpcy5iaW5hZXIgPSB0cnVlO1xuICAgIHRoaXMuX3N0YXRlID0gdmFsdWUgPyBNcmRUb2dnbGVTd2l0Y2hTdGF0ZS5SSUdIVCA6IE1yZFRvZ2dsZVN3aXRjaFN0YXRlLkxFRlQ7XG4gICAgdGhpcy5jZHIubWFya0ZvckNoZWNrKCk7XG4gIH1cbiAgcHVibGljIGdldCBjaGVja2VkKCk6IGJvb2xlYW4ge1xuICAgIHJldHVybiB0aGlzLl9zdGF0ZSA9PT0gTXJkVG9nZ2xlU3dpdGNoU3RhdGUuUklHSFQ7XG4gIH1cblxuICAvKiogU2NoYWx0ZXQgaW4gZGllIEFuL0F1cy1CZXRyaWVic2FydCB1bmQgdWViZXJuaW1tdCBXZXJ0IHVuZCBEZWFrdGl2aWVydW5nIGRlcyBDb250cm9scyAqL1xuICBASW5wdXQoJ21yZEZvcm1Db250cm9sJykgc2V0IGZvcm1Db250cm9sKGNvbnRyb2w6IEFjY2Vzc2FibGVGb3JtQ29udHJvbCkge1xuICAgIHRoaXMuZm9ybXVsYXJBYm8/LnVuc3Vic2NyaWJlKCk7XG4gICAgdGhpcy5jb250cm9sQWJtZWxkZW4/LigpO1xuICAgIHRoaXMuY29udHJvbEFibWVsZGVuID0gdW5kZWZpbmVkO1xuICAgIHRoaXMuX2Zvcm1Db250cm9sID0gY29udHJvbDtcbiAgICBpZiAoVXRpbC5pc0RlZmluZWQoY29udHJvbCkpIHtcbiAgICAgIHRoaXMuYmluYWVyID0gdHJ1ZTtcbiAgICAgIHRoaXMuZm9ybXVsYXJXZXJ0VWViZXJuZWhtZW4oKTtcbiAgICAgIC8vIHN0YXR1c0NoYW5nZXMsIGRhbWl0IGRpc2FibGUoKS9lbmFibGUoKSBhdWNoIGJlaSBPblB1c2ggc2ljaHRiYXIgd2VyZGVuXG4gICAgICB0aGlzLmZvcm11bGFyQWJvID0gdGhpcy53YXRjaChtZXJnZShjb250cm9sLnZhbHVlQ2hhbmdlcywgY29udHJvbC5jb250cm9sLnN0YXR1c0NoYW5nZXMpLFxuICAgICAgICBuZXcgU3Vic2NyaXB0aW9uSGFuZGxlcigoKSA9PiB0aGlzLmZvcm11bGFyV2VydFVlYmVybmVobWVuKCkpKTtcbiAgICAgIC8vIEF1Y2ggQWVuZGVydW5nZW4gb2huZSBFdmVudCAoZW1pdEV2ZW50OiBmYWxzZSlcbiAgICAgIHRoaXMuY29udHJvbEFibWVsZGVuID0gY29udHJvbEJlb2JhY2h0ZW4oY29udHJvbC5jb250cm9sLCAoKSA9PiB0aGlzLmZvcm11bGFyV2VydFVlYmVybmVobWVuKCksICgpID0+IHRoaXMuZm9ybXVsYXJXZXJ0VWViZXJuZWhtZW4oKSk7XG4gICAgfVxuICB9XG4gIHB1YmxpYyBnZXQgZm9ybUNvbnRyb2woKTogQWNjZXNzYWJsZUZvcm1Db250cm9sIHtcbiAgICByZXR1cm4gdGhpcy5fZm9ybUNvbnRyb2w7XG4gIH1cblxuICBwcml2YXRlIF9mb3JtQ29udHJvbDogQWNjZXNzYWJsZUZvcm1Db250cm9sO1xuXG4gIHByaXZhdGUgZm9ybXVsYXJBYm86IFN1YnNjcmlwdGlvbjtcbiAgcHJpdmF0ZSBjb250cm9sQWJtZWxkZW4/OiAoKSA9PiB2b2lkO1xuXG4gIEBPdXRwdXQoKSBzdGF0ZUNoYW5nZTogRXZlbnRFbWl0dGVyPE1yZFRvZ2dsZVN3aXRjaFN0YXRlPiA9IG5ldyBFdmVudEVtaXR0ZXI8TXJkVG9nZ2xlU3dpdGNoU3RhdGU+KCk7XG5cbiAgLyoqIE51ciBiZWkgQmVkaWVudW5nIGR1cmNoIGRlbiBOdXR6ZXIsIG5pY2h0IGJlaW0gU2V0emVuIHZvbiBgY2hlY2tlZGAgb2RlciBkZXMgRm9ybXVsYXJ3ZXJ0cyAqL1xuICBAT3V0cHV0KCkgY2hlY2tlZENoYW5nZTogRXZlbnRFbWl0dGVyPGJvb2xlYW4+ID0gbmV3IEV2ZW50RW1pdHRlcjxib29sZWFuPigpO1xuXG4gIC8qKiBBbi9BdXMtQmV0cmllYnNhcnQ6IGF1cyB3aXJkIGluIGRlbiBOZXV0cmFsLUZhcmJlbiBkYXJnZXN0ZWxsdCBzdGF0dCB3aWUgZWluZSBBdXN3YWhsLVNlaXRlICovXG4gIHB1YmxpYyBiaW5hZXI6IGJvb2xlYW4gPSBmYWxzZTtcblxuICBwcml2YXRlIF9jb25maWc6IE1yZENvbmZpZ01vZGVsID0gQ29uZmlnVXRpbC5nZXRDb25maWcoKTtcblxuICBjb25zdHJ1Y3RvcihcbiAgICBwcml2YXRlIGNkcjogQ2hhbmdlRGV0ZWN0b3JSZWZcbiAgKSB7XG4gICAgc3VwZXIoKTtcbiAgfVxuXG4gIG5nT25EZXN0cm95KCk6IHZvaWQge1xuICAgIHRoaXMuY29udHJvbEFibWVsZGVuPy4oKTtcbiAgICBzdXBlci5uZ09uRGVzdHJveSgpO1xuICB9XG5cbiAgcHVibGljIGdldCBpc3REZWFrdGl2aWVydCgpOiBib29sZWFuIHtcbiAgICByZXR1cm4gdGhpcy5kaXNhYmxlZCB8fCAhIXRoaXMuX2Zvcm1Db250cm9sPy5kaXNhYmxlZDtcbiAgfVxuXG4gIHB1YmxpYyBnZXQgYWt0dWVsbGVzQmlsZCgpOiBzdHJpbmcgfCB1bmRlZmluZWQge1xuICAgIHN3aXRjaCAodGhpcy5fc3RhdGUpIHtcbiAgICAgIGNhc2UgTXJkVG9nZ2xlU3dpdGNoU3RhdGUuTEVGVDogcmV0dXJuIHRoaXMuaW1hZ2VMZWZ0O1xuICAgICAgY2FzZSBNcmRUb2dnbGVTd2l0Y2hTdGF0ZS5SSUdIVDogcmV0dXJuIHRoaXMuaW1hZ2VSaWdodDtcbiAgICAgIGRlZmF1bHQ6IHJldHVybiB0aGlzLmltYWdlTmV1dHJhbDtcbiAgICB9XG4gIH1cblxuICBuZ09uSW5pdCgpOiB2b2lkIHtcbiAgICBjb25zdCBzbGltQ29uZmlnOiBNcmRUb2dnbGVTd2l0Y2hTbGltID0gdGhpcy5fY29uZmlnLnRvZ2dsZVN3aXRjaC5zbGltID8/IHt9O1xuICAgIGlmKCF0aGlzLndpZHRoKSB7XG4gICAgICB0aGlzLndpZHRoID0gdGhpcy5zbGltID8gc2xpbUNvbmZpZy53aWR0aCA6IHRoaXMuX2NvbmZpZy50b2dnbGVTd2l0Y2gud2lkdGg7XG4gICAgfVxuICAgIGlmKCF0aGlzLmhlaWdodCkge1xuICAgICAgdGhpcy5oZWlnaHQgPSB0aGlzLnNsaW0gPyBzbGltQ29uZmlnLmhlaWdodCA6IHRoaXMuX2NvbmZpZy50b2dnbGVTd2l0Y2guaGVpZ2h0O1xuICAgIH1cbiAgICBpZighdGhpcy50cmFja0hlaWdodCkge1xuICAgICAgdGhpcy50cmFja0hlaWdodCA9IHNsaW1Db25maWcudHJhY2tIZWlnaHQ7XG4gICAgfVxuICAgIGlmKCF0aGlzLmtub2JCb3JkZXIpIHtcbiAgICAgIHRoaXMua25vYkJvcmRlciA9IHNsaW1Db25maWcua25vYkJvcmRlcjtcbiAgICB9XG4gICAgaWYoIXRoaXMuYmdDb2xvcikge1xuICAgICAgdGhpcy5iZ0NvbG9yID0gdGhpcy5fY29uZmlnLnRvZ2dsZVN3aXRjaC5iZ0NvbG9yO1xuICAgIH1cbiAgICBpZighdGhpcy5iZ05ldXRyYWxDb2xvcikge1xuICAgICAgdGhpcy5iZ05ldXRyYWxDb2xvciA9IHRoaXMuX2NvbmZpZy50b2dnbGVTd2l0Y2guYmdOZXV0cmFsQ29sb3I7XG4gICAgfVxuICAgIGlmKCF0aGlzLmtub2JDb2xvcikge1xuICAgICAgdGhpcy5rbm9iQ29sb3IgPSB0aGlzLl9jb25maWcudG9nZ2xlU3dpdGNoLmtub2JDb2xvcjtcbiAgICB9XG4gICAgaWYoIXRoaXMua25vYk5ldXRyYWxDb2xvcikge1xuICAgICAgdGhpcy5rbm9iTmV1dHJhbENvbG9yID0gdGhpcy5fY29uZmlnLnRvZ2dsZVN3aXRjaC5rbm9iTmV1dHJhbENvbG9yO1xuICAgIH1cbiAgICBpZighdGhpcy5iZ0Rpc2FibGVkQ29sb3IpIHtcbiAgICAgIHRoaXMuYmdEaXNhYmxlZENvbG9yID0gdGhpcy5fY29uZmlnLnRvZ2dsZVN3aXRjaC5iZ0Rpc2FibGVkQ29sb3I7XG4gICAgfVxuICAgIGlmKCF0aGlzLmtub2JEaXNhYmxlZENvbG9yKSB7XG4gICAgICB0aGlzLmtub2JEaXNhYmxlZENvbG9yID0gdGhpcy5fY29uZmlnLnRvZ2dsZVN3aXRjaC5rbm9iRGlzYWJsZWRDb2xvcjtcbiAgICB9XG4gICAgdGhpcy5jZHIuZGV0ZWN0Q2hhbmdlcygpO1xuICB9XG5cbiAgcHVibGljIHRvZ2dsZShldmVudDogRXZlbnQsIHN0YXRlPzogTXJkVG9nZ2xlU3dpdGNoU3RhdGUpOiB2b2lkIHtcbiAgICBldmVudC5zdG9wUHJvcGFnYXRpb24oKTtcbiAgICAvLyBMZWVydGFzdGUgd3VlcmRlIHNvbnN0IGRpZSBTZWl0ZSBzY3JvbGxlblxuICAgIGV2ZW50LnByZXZlbnREZWZhdWx0KCk7XG4gICAgaWYoIXRoaXMuaXN0RGVha3RpdmllcnQpIHtcbiAgICAgIGlmKHN0YXRlKSB7XG4gICAgICAgIHRoaXMuc3RhdGUgPSBzdGF0ZTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMuc3RhdGUgPSB0aGlzLnN0YXRlID09PSBNcmRUb2dnbGVTd2l0Y2hTdGF0ZS5MRUZUID8gTXJkVG9nZ2xlU3dpdGNoU3RhdGUuUklHSFQgOiBNcmRUb2dnbGVTd2l0Y2hTdGF0ZS5MRUZUO1xuICAgICAgfVxuICAgICAgaWYodGhpcy5iaW5hZXIpIHtcbiAgICAgICAgaWYgKFV0aWwuaXNEZWZpbmVkKHRoaXMuX2Zvcm1Db250cm9sKSkge1xuICAgICAgICAgIHRoaXMuX2Zvcm1Db250cm9sLm1hcmtBc0RpcnR5KCk7XG4gICAgICAgICAgdGhpcy5fZm9ybUNvbnRyb2wuc2V0VmFsdWUodGhpcy5jaGVja2VkKTtcbiAgICAgICAgICB0aGlzLl9mb3JtQ29udHJvbC5tYXJrQXNUb3VjaGVkKCk7XG4gICAgICAgIH1cbiAgICAgICAgdGhpcy5jaGVja2VkQ2hhbmdlLmVtaXQodGhpcy5jaGVja2VkKTtcbiAgICAgIH1cbiAgICB9XG4gICAgdGhpcy5jZHIuZGV0ZWN0Q2hhbmdlcygpO1xuICB9XG5cbiAgcHJpdmF0ZSBmb3JtdWxhcldlcnRVZWJlcm5laG1lbigpOiB2b2lkIHtcbiAgICB0aGlzLl9zdGF0ZSA9IHRoaXMuX2Zvcm1Db250cm9sLnZhbHVlID8gTXJkVG9nZ2xlU3dpdGNoU3RhdGUuUklHSFQgOiBNcmRUb2dnbGVTd2l0Y2hTdGF0ZS5MRUZUO1xuICAgIHRoaXMuY2RyLm1hcmtGb3JDaGVjaygpO1xuICB9XG59XG4iLCI8ZGl2IGNsYXNzPVwibXJkLXRvZ2dsZS1zd2l0Y2gtd3JhcHBlclwiIFtjbGFzcy5tcmQtdG9nZ2xlLXN3aXRjaC1sYWJlbC1iZWZvcmVdPVwibGFiZWxQb3NpdGlvbiA9PT0gJ2JlZm9yZSdcIj5cbiAgICA8ZGl2XG4gICAgICAgIFtzdHlsZS4tLWJnLWNvbG9yXT1cImJnQ29sb3JcIlxuICAgICAgICBbc3R5bGUuLS1rbm9iLWNvbG9yXT1cImtub2JDb2xvclwiXG4gICAgICAgIFtzdHlsZS4tLWJnLW5ldXRyYWwtY29sb3JdPVwiYmdOZXV0cmFsQ29sb3JcIlxuICAgICAgICBbc3R5bGUuLS1rbm9iLW5ldXRyYWwtY29sb3JdPVwia25vYk5ldXRyYWxDb2xvclwiXG4gICAgICAgIFtzdHlsZS4tLWJnLWRpc2FibGVkLWNvbG9yXT1cImJnRGlzYWJsZWRDb2xvclwiXG4gICAgICAgIFtzdHlsZS4tLWtub2ItZGlzYWJsZWQtY29sb3JdPVwia25vYkRpc2FibGVkQ29sb3JcIlxuICAgICAgICBbc3R5bGUuLS13aWR0aF09XCJ3aWR0aFwiXG4gICAgICAgIFtzdHlsZS4tLWhlaWdodF09XCJoZWlnaHRcIlxuICAgICAgICBbc3R5bGUuLS10cmFjay1oZWlnaHRdPVwidHJhY2tIZWlnaHRcIlxuICAgICAgICBbc3R5bGUuLS1rbm9iLWJvcmRlcl09XCJrbm9iQm9yZGVyXCJcbiAgICAgICAgW2NsYXNzLm1yZC10b2dnbGUtc3dpdGNoLXNsaW1dPVwic2xpbVwiXG4gICAgICAgIGNsYXNzPVwibXJkLXRvZ2dsZS1zd2l0Y2gtY29udGFpbmVyXCI+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJtcmQtdG9nZ2xlLXN3aXRjaC1iYWNrZ3JvdW5kXCIgKGNsaWNrKT1cInRvZ2dsZSgkZXZlbnQpXCJcbiAgICAgICAgICAgIFtuZ0NsYXNzXT1cInsnbXJkLXRvZ2dsZS1zd2l0Y2gtZGlzYWJsZWQnOiBpc3REZWFrdGl2aWVydCxcbiAgICAgICAgICAgICAgICAgICAgJ21yZC10b2dnbGUtc3dpdGNoLWF1cyc6IGJpbmFlciAmJiBzdGF0ZSA9PT0gTXJkVG9nZ2xlU3dpdGNoU3RhdGUuTEVGVCxcbiAgICAgICAgICAgICAgICAgICAgJ21yZC10b2dnbGUtc3dpdGNoLXN0YXRlLWxlZnQnOiBzdGF0ZSA9PT0gTXJkVG9nZ2xlU3dpdGNoU3RhdGUuTEVGVCxcbiAgICAgICAgICAgICAgICAgICAgJ21yZC10b2dnbGUtc3dpdGNoLXN0YXRlLW5ldXRyYWwnOiBzdGF0ZSA9PT0gTXJkVG9nZ2xlU3dpdGNoU3RhdGUuTkVVVFJBTCxcbiAgICAgICAgICAgICAgICAgICAgJ21yZC10b2dnbGUtc3dpdGNoLXN0YXRlLXJpZ2h0Jzogc3RhdGUgPT09IE1yZFRvZ2dsZVN3aXRjaFN0YXRlLlJJR0hUfVwiPlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cIm1yZC10b2dnbGUtc3dpdGNoLWtub2JcIj5cbiAgICAgICAgICAgICAgICA8aW1nICpuZ0lmPVwiYWt0dWVsbGVzQmlsZCBhcyBiaWxkXCIgY2xhc3M9XCJtcmQtdG9nZ2xlLXN3aXRjaC1iaWxkXCIgW3NyY109XCJiaWxkXCIgYWx0PVwiXCI+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJtcmQtdG9nZ2xlLXN3dGljaC1uZXV0cmFsLWNsaWNrYXJlYXNcIiAqbmdJZj1cIiFpc3REZWFrdGl2aWVydCAmJiBzdGF0ZSA9PT0gTXJkVG9nZ2xlU3dpdGNoU3RhdGUuTkVVVFJBTFwiPlxuICAgICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJtcmQtdG9nZ2xlLXN3aXRjaC1uZXV0cmFsLWNsaWNrYXJlYVwiIChjbGljayk9XCJ0b2dnbGUoJGV2ZW50LE1yZFRvZ2dsZVN3aXRjaFN0YXRlLkxFRlQpXCI+PC9kaXY+XG4gICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cIm1yZC10b2dnbGUtc3dpdGNoLW5ldXRyYWwtY2xpY2thcmVhXCIgKGNsaWNrKT1cInRvZ2dsZSgkZXZlbnQsTXJkVG9nZ2xlU3dpdGNoU3RhdGUuUklHSFQpXCI+PC9kaXY+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9kaXY+XG4gICAgPC9kaXY+XG4gICAgPHNwYW4gY2xhc3M9XCJtcmQtdG9nZ2xlLXN3aXRjaC1sYWJlbFwiIFtjbGFzcy5tcmQtdG9nZ2xlLXN3aXRjaC1sYWJlbC1kaXNhYmxlZF09XCJpc3REZWFrdGl2aWVydFwiIChjbGljayk9XCJ0b2dnbGUoJGV2ZW50KVwiPjxuZy1jb250ZW50PjwvbmctY29udGVudD48L3NwYW4+XG48L2Rpdj5cbiJdfQ==