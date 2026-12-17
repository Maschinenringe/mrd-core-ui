import { booleanAttribute, ChangeDetectionStrategy, Component, EventEmitter, Input, Output, ViewChild } from '@angular/core';
import { colorAttribute, colorThemeAttribute } from '../../../../common/transforms/color-transform';
import { ColorUtil } from '../../../../common/util/color.util';
import { ConfigUtil } from '../../../../common/util/config.util';
import * as i0 from "@angular/core";
import * as i1 from "@angular/common";
import * as i2 from "../../../mrd-icon/components/mrd-icon.component";
import * as i3 from "../../../mrd-button/components/mrd-button/mrd-button.component";
import * as i4 from "../../../mrd-tooltip/common/directive/tool-tip-renderer/tool-tip-renderer.directive";
const _c0 = ["chipText"];
function MrdChipComponent_mrd_icon_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "mrd-icon", 6);
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵproperty("svgIcon", ctx_r0.prefixIcon);
} }
function MrdChipComponent_mrd_icon_6_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "mrd-icon", 6);
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext();
    i0.ɵɵproperty("svgIcon", ctx_r2.suffixIcon);
} }
function MrdChipComponent_mrd_button_7_Template(rf, ctx) { if (rf & 1) {
    const _r5 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "mrd-button", 7);
    i0.ɵɵlistener("click", function MrdChipComponent_mrd_button_7_Template_mrd_button_click_0_listener($event) { i0.ɵɵrestoreView(_r5); const ctx_r4 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r4.closeClicked($event)); });
    i0.ɵɵelementStart(1, "span", 8);
    i0.ɵɵnamespaceSVG();
    i0.ɵɵelementStart(2, "svg", 9)(3, "g", 10)(4, "g", 11);
    i0.ɵɵelement(5, "path", 12)(6, "path", 13);
    i0.ɵɵelementEnd()()()()();
} if (rf & 2) {
    const ctx_r3 = i0.ɵɵnextContext();
    i0.ɵɵproperty("disabled", ctx_r3.disabled);
    i0.ɵɵadvance(1);
    i0.ɵɵstyleProp("--chip-close-icon-color", ctx_r3.closeIconColor)("--chip-close-icon-cross-color", ctx_r3.closeIconCrossColor);
} }
const _c1 = function (a0) { return { "cursor": a0 }; };
const _c2 = function (a0) { return { "pointer-events": a0 }; };
const _c3 = ["*"];
/** Hintergrund eines nicht gewaehlten bzw. deaktivierten Chips */
const NEUTRALER_HINTERGRUND = '#ced9dd';
const DEAKTIVIERTE_SCHRIFT = '#a6a6a6';
export class MrdChipComponent {
    cdr;
    chipText;
    primary = false;
    accent = false;
    warn = false;
    set color(value) {
        this._color = value;
    }
    get color() {
        return this._color;
    }
    _color;
    set backgroundColor(value) {
        this._backgroundColor = value;
    }
    get backgroundColor() {
        return this._backgroundColor;
    }
    _backgroundColor;
    clickable = false;
    closeable = true;
    prefixIcon;
    suffixIcon;
    set disabled(value) {
        this._disabled = value;
        if (this.selectable) {
            this.auswahlfarbenSetzen();
            return;
        }
        this.backgroundColor = value ? NEUTRALER_HINTERGRUND : this.backgroundColor;
        this.color = value ? DEAKTIVIERTE_SCHRIFT : this.color;
    }
    get disabled() {
        return this._disabled;
    }
    _disabled = false;
    /**
     * Der Chip ist waehlbar: Ein Klick schaltet `selected` um und meldet den neuen Zustand ueber `selectedChange`.
     * Nicht gewaehlt ist er neutral grau, gewaehlt in der Farbe des Themes (`primary`/`accent`/`warn`, Standard `primary`)
     * bzw. in `backgroundColor`. Das Schliessen-Symbol blendet `closeable="false"` aus.
     */
    selectable = false;
    set selected(value) {
        this._selected = value;
        this.auswahlfarbenSetzen();
    }
    get selected() {
        return this._selected;
    }
    _selected = false;
    /**
     * Mit `selectable`: Der Chip schaltet nicht selbst um, sondern meldet den gewuenschten Zustand ueber `selectedChange`;
     * angezeigt wird allein `selected`. Fuer Auswahlen, die selbst entscheiden, ob ein Klick zaehlt (z. B. "Alle").
     */
    controlled = false;
    closeIconColor;
    closeIconCrossColor;
    close = new EventEmitter();
    selectedChange = new EventEmitter();
    /**
       * Die Konfiguration des Mrd-Buttons.
       *
       * @private
       * @type {MrdConfigModel}
       * @memberof MrdButtonComponent
       */
    _config = ConfigUtil.getConfig();
    chipTextValue;
    /** Mit `selectable`: Farben eines gewaehlten Chips, festgehalten aus den Eingaben */
    auswahlHintergrund;
    auswahlSchrift;
    initialisiert = false;
    /** Vom Verwender gesetzte Farbe des Schliessen-Symbols; `null`: keine, die Farbe folgt dem Hintergrund */
    eigeneSchliessenFarbe;
    constructor(cdr) {
        this.cdr = cdr;
    }
    ngAfterViewInit() {
        if (this.selectable) {
            this.auswahlHintergrund = this.backgroundColor ??
                this._config.baseColors[this.accent ? 'accent' : this.warn ? 'warn' : 'primary'];
            this.auswahlSchrift = ColorUtil.isHexColor(this.color) ? this.color : undefined;
            this.initialisiert = true;
            this.auswahlfarbenSetzen();
        }
        else {
            if ((this.primary || this.accent || this.warn) && !this.backgroundColor) {
                this.backgroundColor = this._config.baseColors[this.primary ? 'primary' : this.accent ? 'accent' : 'warn'];
            }
            else if (!this.backgroundColor) {
                this.backgroundColor = NEUTRALER_HINTERGRUND;
            }
            if (!this.color || !ColorUtil.isHexColor(this.color)) {
                this.color = ColorUtil.shouldTextBeDark(this.backgroundColor) ? '#000000' : '#ffffff';
            }
            this.schliessenFarbenSetzen();
        }
        if (this.chipText) {
            this.chipTextValue = this.chipText.nativeElement.innerText;
        }
        this.cdr.detectChanges();
    }
    get istKlickbar() {
        return !this.disabled && (this.clickable || this.selectable);
    }
    chipGeklickt() {
        if (!this.selectable || this.disabled) {
            return;
        }
        if (this.controlled) {
            this.selectedChange.emit(!this.selected);
            return;
        }
        this.selected = !this.selected;
        this.selectedChange.emit(this.selected);
    }
    closeClicked(event) {
        event.stopPropagation();
        event.stopImmediatePropagation();
        if (!this.disabled) {
            this.close.emit();
        }
    }
    auswahlfarbenSetzen() {
        if (!this.selectable || !this.initialisiert) {
            return;
        }
        const gewaehlt = this.selected && !this.disabled;
        this.backgroundColor = gewaehlt ? this.auswahlHintergrund : NEUTRALER_HINTERGRUND;
        if (this.disabled) {
            this.color = DEAKTIVIERTE_SCHRIFT;
        }
        else if (gewaehlt && this.auswahlSchrift) {
            this.color = this.auswahlSchrift;
        }
        else {
            this.color = ColorUtil.shouldTextBeDark(this.backgroundColor) ? '#000000' : '#ffffff';
        }
        this.schliessenFarbenSetzen();
        this.cdr.markForCheck();
    }
    schliessenFarbenSetzen() {
        if (this.eigeneSchliessenFarbe === undefined) {
            this.eigeneSchliessenFarbe = this.closeIconColor ?? null;
        }
        const iconBgDark = ColorUtil.shouldTextBeDark(this.backgroundColor);
        this.closeIconColor = this.eigeneSchliessenFarbe ?? (iconBgDark ? '#606367' : '#ffffff');
        this.closeIconCrossColor = this.eigeneSchliessenFarbe
            ? ColorUtil.shouldTextBeDark(this.closeIconColor) ? '#000000' : '#ffffff'
            : iconBgDark ? '#ffffff' : '#000000';
    }
    /** @nocollapse */ static ɵfac = function MrdChipComponent_Factory(t) { return new (t || MrdChipComponent)(i0.ɵɵdirectiveInject(i0.ChangeDetectorRef)); };
    /** @nocollapse */ static ɵcmp = /** @pureOrBreakMyCode */ i0.ɵɵdefineComponent({ type: MrdChipComponent, selectors: [["mrd-chip"]], viewQuery: function MrdChipComponent_Query(rf, ctx) { if (rf & 1) {
            i0.ɵɵviewQuery(_c0, 5);
        } if (rf & 2) {
            let _t;
            i0.ɵɵqueryRefresh(_t = i0.ɵɵloadQuery()) && (ctx.chipText = _t.first);
        } }, inputs: { primary: ["primary", "primary", booleanAttribute], accent: ["accent", "accent", booleanAttribute], warn: ["warn", "warn", booleanAttribute], color: ["color", "color", colorThemeAttribute], backgroundColor: ["backgroundColor", "backgroundColor", colorAttribute], clickable: ["clickable", "clickable", booleanAttribute], closeable: ["closeable", "closeable", booleanAttribute], prefixIcon: "prefixIcon", suffixIcon: "suffixIcon", disabled: ["disabled", "disabled", booleanAttribute], selectable: ["selectable", "selectable", booleanAttribute], selected: ["selected", "selected", booleanAttribute], controlled: ["controlled", "controlled", booleanAttribute], closeIconColor: ["closeIconColor", "closeIconColor", colorAttribute], closeIconCrossColor: ["closeIconCrossColor", "closeIconCrossColor", colorAttribute] }, outputs: { close: "close", selectedChange: "selectedChange" }, features: [i0.ɵɵInputTransformsFeature], ngContentSelectors: _c3, decls: 8, vars: 16, consts: [[1, "mrd-chip-container", 3, "ngStyle", "click"], [1, "mrd-chip-content", 3, "ngStyle"], [3, "svgIcon", 4, "ngIf"], ["showIfTruncated", "", 1, "mrd-chip-text", 3, "mrdToolTip"], ["chipText", ""], ["icon-button", "", "fullIcon", "", "diameter", "1em", 3, "disabled", "click", 4, "ngIf"], [3, "svgIcon"], ["icon-button", "", "fullIcon", "", "diameter", "1em", 3, "disabled", "click"], ["mrd-icon", "", 1, "chip-close-icon"], ["xmlns", "http://www.w3.org/2000/svg", "width", "100%", "height", "100%", "viewBox", "0 0 36 36", "fit", "", "preserveAspectRatio", "xMidYMid meet", "focusable", "false"], ["transform", "translate(0 0.001)"], ["id", "X-gross-hellgrau", "transform", "translate(0 -0.001)"], ["d", "M195.722,2783.271a18,18,0,1,1-25.456,0A18,18,0,0,1,195.722,2783.271Z", "transform", "translate(-164.994 -2778)", 1, "kreis"], ["d", "M-184.391-11.15l-2.953-2.953L-190.3-11.15a1.581,1.581,0,0,1-1.12.464,1.581,1.581,0,0,1-1.12-.464,1.585,1.585,0,0,1,0-2.241l2.953-2.953-2.953-2.953a1.584,1.584,0,0,1,0-2.24,1.584,1.584,0,0,1,2.24,0l2.953,2.953,2.953-2.953a1.584,1.584,0,0,1,2.24,0,1.584,1.584,0,0,1,0,2.24l-2.953,2.953,2.953,2.953a1.585,1.585,0,0,1,0,2.241,1.579,1.579,0,0,1-1.12.464A1.579,1.579,0,0,1-184.391-11.15Z", "transform", "translate(205.343 34.343)", 1, "x"]], template: function MrdChipComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵprojectionDef();
            i0.ɵɵelementStart(0, "div", 0);
            i0.ɵɵlistener("click", function MrdChipComponent_Template_div_click_0_listener() { return ctx.chipGeklickt(); });
            i0.ɵɵelementStart(1, "div", 1);
            i0.ɵɵtemplate(2, MrdChipComponent_mrd_icon_2_Template, 1, 1, "mrd-icon", 2);
            i0.ɵɵelementStart(3, "div", 3, 4);
            i0.ɵɵprojection(5);
            i0.ɵɵelementEnd();
            i0.ɵɵtemplate(6, MrdChipComponent_mrd_icon_6_Template, 1, 1, "mrd-icon", 2);
            i0.ɵɵelementEnd();
            i0.ɵɵtemplate(7, MrdChipComponent_mrd_button_7_Template, 7, 5, "mrd-button", 5);
            i0.ɵɵelementEnd();
        } if (rf & 2) {
            i0.ɵɵstyleProp("--chip-color", ctx.color)("--chip-background-color", ctx.backgroundColor);
            i0.ɵɵproperty("ngStyle", i0.ɵɵpureFunction1(12, _c1, ctx.istKlickbar ? "pointer" : "default"));
            i0.ɵɵattribute("role", ctx.selectable ? "option" : null)("aria-selected", ctx.selectable ? ctx.selected : null);
            i0.ɵɵadvance(1);
            i0.ɵɵproperty("ngStyle", i0.ɵɵpureFunction1(14, _c2, ctx.disabled ? "none" : "auto"));
            i0.ɵɵadvance(1);
            i0.ɵɵproperty("ngIf", ctx.prefixIcon);
            i0.ɵɵadvance(1);
            i0.ɵɵproperty("mrdToolTip", ctx.chipTextValue);
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("ngIf", ctx.suffixIcon);
            i0.ɵɵadvance(1);
            i0.ɵɵproperty("ngIf", ctx.closeable);
        } }, dependencies: [i1.NgIf, i1.NgStyle, i2.MrdIconComponent, i3.MrdButtonComponent, i4.ToolTipRendererDirective], styles: ["[_nghost-%COMP%]{display:flex;flex-direction:column;justify-content:center;align-items:center;width:-moz-fit-content;width:fit-content;max-width:100%}.mrd-chip-container[_ngcontent-%COMP%]{display:flex;flex-direction:row;justify-content:flex-start;align-items:center;padding:.125em .7em;gap:1em;border-radius:2em;background-color:var(--chip-background-color);max-width:100%}.mrd-chip-container[_ngcontent-%COMP%]   .mrd-chip-content[_ngcontent-%COMP%]{display:flex;flex-direction:row;align-items:center;width:100%;gap:.5em;line-height:1.5em;max-width:100%;min-width:calc(100% - 2em)}.mrd-chip-container[_ngcontent-%COMP%]   .mrd-chip-content[_ngcontent-%COMP%]   .mrd-chip-text[_ngcontent-%COMP%]{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--chip-color)}.mrd-chip-container[_ngcontent-%COMP%]   mrd-icon[_ngcontent-%COMP%], .mrd-chip-container[_ngcontent-%COMP%]   span[mrd-icon].chip-close-icon[_ngcontent-%COMP%]{display:block;min-width:1em;width:1em;height:1em}.mrd-chip-container[_ngcontent-%COMP%]   mrd-icon[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%]   path.kreis[_ngcontent-%COMP%], .mrd-chip-container[_ngcontent-%COMP%]   span[mrd-icon].chip-close-icon[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%]   path.kreis[_ngcontent-%COMP%]{fill:var(--chip-close-icon-color)}.mrd-chip-container[_ngcontent-%COMP%]   mrd-icon[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%]   path.x[_ngcontent-%COMP%], .mrd-chip-container[_ngcontent-%COMP%]   span[mrd-icon].chip-close-icon[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%]   path.x[_ngcontent-%COMP%]{fill:var(--chip-close-icon-cross-color)}"], changeDetection: 0 });
}
(function () { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(MrdChipComponent, [{
        type: Component,
        args: [{ selector: 'mrd-chip', changeDetection: ChangeDetectionStrategy.OnPush, template: "<div class=\"mrd-chip-container\"\r\n  [ngStyle]=\"{ 'cursor': istKlickbar ? 'pointer' : 'default' }\"\r\n  [attr.role]=\"selectable ? 'option' : null\"\r\n  [attr.aria-selected]=\"selectable ? selected : null\"\r\n  (click)=\"chipGeklickt()\"\r\n  [style.--chip-color]=\"color\"\r\n  [style.--chip-background-color]=\"backgroundColor\"\r\n>\r\n  <div class=\"mrd-chip-content\" [ngStyle]=\"{'pointer-events': disabled ? 'none' : 'auto'}\">\r\n    <mrd-icon *ngIf=\"prefixIcon\" [svgIcon]=\"prefixIcon\"></mrd-icon>\r\n    <div #chipText class=\"mrd-chip-text\" [mrdToolTip]=\"chipTextValue\" showIfTruncated>\r\n      <ng-content></ng-content>\r\n    </div>\r\n    <mrd-icon *ngIf=\"suffixIcon\" [svgIcon]=\"suffixIcon\"></mrd-icon>\r\n  </div>\r\n\r\n  <mrd-button icon-button fullIcon diameter=\"1em\" (click)=\"closeClicked($event)\" [disabled]=\"disabled\" *ngIf=\"closeable\">\r\n    <!-- <mrd-icon svgIcon=\"mrd_close_grey\"></mrd-icon> -->\r\n     <span mrd-icon [style.--chip-close-icon-color]=\"closeIconColor\" [style.--chip-close-icon-cross-color]=\"closeIconCrossColor\" class=\"chip-close-icon\">\r\n      <svg xmlns=\"http://www.w3.org/2000/svg\" width=\"100%\" height=\"100%\" viewBox=\"0 0 36 36\" fit=\"\" preserveAspectRatio=\"xMidYMid meet\" focusable=\"false\">\r\n        <g transform=\"translate(0 0.001)\">\r\n          <g id=\"X-gross-hellgrau\" transform=\"translate(0 -0.001)\">\r\n            <path class=\"kreis\" d=\"M195.722,2783.271a18,18,0,1,1-25.456,0A18,18,0,0,1,195.722,2783.271Z\" transform=\"translate(-164.994 -2778)\"></path>\r\n            <path class=\"x\" d=\"M-184.391-11.15l-2.953-2.953L-190.3-11.15a1.581,1.581,0,0,1-1.12.464,1.581,1.581,0,0,1-1.12-.464,1.585,1.585,0,0,1,0-2.241l2.953-2.953-2.953-2.953a1.584,1.584,0,0,1,0-2.24,1.584,1.584,0,0,1,2.24,0l2.953,2.953,2.953-2.953a1.584,1.584,0,0,1,2.24,0,1.584,1.584,0,0,1,0,2.24l-2.953,2.953,2.953,2.953a1.585,1.585,0,0,1,0,2.241,1.579,1.579,0,0,1-1.12.464A1.579,1.579,0,0,1-184.391-11.15Z\" transform=\"translate(205.343 34.343)\"></path>\r\n          </g>\r\n        </g>\r\n      </svg>\r\n     </span>\r\n  </mrd-button>\r\n</div>\r\n", styles: [":host{display:flex;flex-direction:column;justify-content:center;align-items:center;width:-moz-fit-content;width:fit-content;max-width:100%}.mrd-chip-container{display:flex;flex-direction:row;justify-content:flex-start;align-items:center;padding:.125em .7em;gap:1em;border-radius:2em;background-color:var(--chip-background-color);max-width:100%}.mrd-chip-container .mrd-chip-content{display:flex;flex-direction:row;align-items:center;width:100%;gap:.5em;line-height:1.5em;max-width:100%;min-width:calc(100% - 2em)}.mrd-chip-container .mrd-chip-content .mrd-chip-text{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--chip-color)}.mrd-chip-container mrd-icon,.mrd-chip-container span[mrd-icon].chip-close-icon{display:block;min-width:1em;width:1em;height:1em}.mrd-chip-container mrd-icon svg path.kreis,.mrd-chip-container span[mrd-icon].chip-close-icon svg path.kreis{fill:var(--chip-close-icon-color)}.mrd-chip-container mrd-icon svg path.x,.mrd-chip-container span[mrd-icon].chip-close-icon svg path.x{fill:var(--chip-close-icon-cross-color)}\n"] }]
    }], function () { return [{ type: i0.ChangeDetectorRef }]; }, { chipText: [{
            type: ViewChild,
            args: ['chipText']
        }], primary: [{
            type: Input,
            args: [{ transform: booleanAttribute }]
        }], accent: [{
            type: Input,
            args: [{ transform: booleanAttribute }]
        }], warn: [{
            type: Input,
            args: [{ transform: booleanAttribute }]
        }], color: [{
            type: Input,
            args: [{ transform: colorThemeAttribute }]
        }], backgroundColor: [{
            type: Input,
            args: [{ transform: colorAttribute }]
        }], clickable: [{
            type: Input,
            args: [{ transform: booleanAttribute }]
        }], closeable: [{
            type: Input,
            args: [{ transform: booleanAttribute }]
        }], prefixIcon: [{
            type: Input,
            args: ['prefixIcon']
        }], suffixIcon: [{
            type: Input,
            args: ['suffixIcon']
        }], disabled: [{
            type: Input,
            args: [{ transform: booleanAttribute }]
        }], selectable: [{
            type: Input,
            args: [{ transform: booleanAttribute }]
        }], selected: [{
            type: Input,
            args: [{ transform: booleanAttribute }]
        }], controlled: [{
            type: Input,
            args: [{ transform: booleanAttribute }]
        }], closeIconColor: [{
            type: Input,
            args: [{ transform: colorAttribute }]
        }], closeIconCrossColor: [{
            type: Input,
            args: [{ transform: colorAttribute }]
        }], close: [{
            type: Output
        }], selectedChange: [{
            type: Output
        }] }); })();
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibXJkLWNoaXAuY29tcG9uZW50LmpzIiwic291cmNlUm9vdCI6IiIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vcHJvamVjdHMvbXJkLWNvcmUtdWkvc3JjL2xpYi9tb2R1bGVzL21yZC1jaGlwL2NvbXBvbmVudHMvbXJkLWNoaXAvbXJkLWNoaXAuY29tcG9uZW50LnRzIiwiLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vcHJvamVjdHMvbXJkLWNvcmUtdWkvc3JjL2xpYi9tb2R1bGVzL21yZC1jaGlwL2NvbXBvbmVudHMvbXJkLWNoaXAvbXJkLWNoaXAuY29tcG9uZW50Lmh0bWwiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUEsT0FBTyxFQUFpQixnQkFBZ0IsRUFBRSx1QkFBdUIsRUFBcUIsU0FBUyxFQUFjLFlBQVksRUFBRSxLQUFLLEVBQUUsTUFBTSxFQUFFLFNBQVMsRUFBRSxNQUFNLGVBQWUsQ0FBQztBQUUzSyxPQUFPLEVBQUUsY0FBYyxFQUFFLG1CQUFtQixFQUFFLE1BQU0sK0NBQStDLENBQUM7QUFDcEcsT0FBTyxFQUFFLFNBQVMsRUFBRSxNQUFNLG9DQUFvQyxDQUFDO0FBQy9ELE9BQU8sRUFBRSxVQUFVLEVBQUUsTUFBTSxxQ0FBcUMsQ0FBQzs7Ozs7Ozs7SUNLN0QsOEJBQStEOzs7SUFBbEMsMkNBQXNCOzs7SUFJbkQsOEJBQStEOzs7SUFBbEMsMkNBQXNCOzs7O0lBR3JELHFDQUF1SDtJQUF2RSw4S0FBUyxlQUFBLDJCQUFvQixDQUFBLElBQUM7SUFFM0UsK0JBQW9KO0lBQ25KLG1CQUFvSjtJQUFwSiw4QkFBb0osWUFBQSxZQUFBO0lBRzlJLDJCQUEwSSxlQUFBO0lBRTVJLGlCQUFJLEVBQUEsRUFBQSxFQUFBLEVBQUE7OztJQVJtRSwwQ0FBcUI7SUFFbEYsZUFBZ0Q7SUFBaEQsZ0VBQWdELDZEQUFBOzs7OztBRFpwRSxrRUFBa0U7QUFDbEUsTUFBTSxxQkFBcUIsR0FBRyxTQUFTLENBQUM7QUFDeEMsTUFBTSxvQkFBb0Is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QUMsU0FBUyxFQUFFLGdCQUFnQixFQUFDO1lBRVMsU0FBUztrQkFBckQsS0FBSzttQkFBQyxFQUFDLFNBQVMsRUFBRSxnQkFBZ0IsRUFBQztZQUVmLFVBQVU7a0JBQTlCLEtBQUs7bUJBQUMsWUFBWTtZQUNFLFVBQVU7a0JBQTlCLEtBQUs7bUJBQUMsWUFBWTtZQUU4QixRQUFRO2tCQUF4RCxLQUFLO21CQUFDLEVBQUMsU0FBUyxFQUFFLGdCQUFnQixFQUFDO1lBbUJTLFVBQVU7a0JBQXRELEtBQUs7bUJBQUMsRUFBQyxTQUFTLEVBQUUsZ0JBQWdCLEVBQUM7WUFFYSxRQUFRO2tCQUF4RCxLQUFLO21CQUFDLEVBQUMsU0FBUyxFQUFFLGdCQUFnQixFQUFDO1lBYVMsVUFBVTtrQkFBdEQsS0FBSzttQkFBQyxFQUFDLFNBQVMsRUFBRSxnQkFBZ0IsRUFBQztZQUVPLGNBQWM7a0JBQXhELEtBQUs7bUJBQUMsRUFBQyxTQUFTLEVBQUUsY0FBYyxFQUFDO1lBQ1MsbUJBQW1CO2tCQUE3RCxLQUFLO21CQUFDLEVBQUMsU0FBUyxFQUFFLGNBQWMsRUFBQztZQUV4QixLQUFLO2tCQUFkLE1BQU07WUFFRyxjQUFjO2tCQUF2QixNQUFNIiwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHsgQWZ0ZXJWaWV3SW5pdCwgYm9vbGVhbkF0dHJpYnV0ZSwgQ2hhbmdlRGV0ZWN0aW9uU3RyYXRlZ3ksIENoYW5nZURldGVjdG9yUmVmLCBDb21wb25lbnQsIEVsZW1lbnRSZWYsIEV2ZW50RW1pdHRlciwgSW5wdXQsIE91dHB1dCwgVmlld0NoaWxkIH0gZnJvbSAnQGFuZ3VsYXIvY29yZSc7XHJcbmltcG9ydCB7IE1yZENvbmZpZ01vZGVsIH0gZnJvbSAnLi4vLi4vLi4vLi4vY29tbW9uL21vZGVsL2NvbmZpZy5tb2RlbCc7XHJcbmltcG9ydCB7IGNvbG9yQXR0cmlidXRlLCBjb2xvclRoZW1lQXR0cmlidXRlIH0gZnJvbSAnLi4vLi4vLi4vLi4vY29tbW9uL3RyYW5zZm9ybXMvY29sb3ItdHJhbnNmb3JtJztcclxuaW1wb3J0IHsgQ29sb3JVdGlsIH0gZnJvbSAnLi4vLi4vLi4vLi4vY29tbW9uL3V0aWwvY29sb3IudXRpbCc7XHJcbmltcG9ydCB7IENvbmZpZ1V0aWwgfSBmcm9tICcuLi8uLi8uLi8uLi9jb21tb24vdXRpbC9jb25maWcudXRpbCc7XHJcblxyXG4vKiogSGludGVyZ3J1bmQgZWluZXMgbmljaHQgZ2V3YWVobHRlbiBiencuIGRlYWt0aXZpZXJ0ZW4gQ2hpcHMgKi9cclxuY29uc3QgTkVVVFJBTEVSX0hJTlRFUkdSVU5EID0gJyNjZWQ5ZGQnO1xyXG5jb25zdCBERUFLVElWSUVSVEVfU0NIUklGVCA9ICcjYTZhNmE2JztcclxuXHJcbkBDb21wb25lbnQoe1xyXG4gIHNlbGVjdG9yOiAnbXJkLWNoaXAnLFxyXG4gIHRlbXBsYXRlVXJsOiAnLi9tcmQtY2hpcC5jb21wb25lbnQuaHRtbCcsXHJcbiAgc3R5bGVVcmxzOiBbJy4vbXJkLWNoaXAuY29tcG9uZW50LnNjc3MnXSxcclxuICBjaGFuZ2VEZXRlY3Rpb246IENoYW5nZURldGVjdGlvblN0cmF0ZWd5Lk9uUHVzaFxyXG59KVxyXG5leHBvcnQgY2xhc3MgTXJkQ2hpcENvbXBvbmVudCBpbXBsZW1lbnRzIEFmdGVyVmlld0luaXQge1xyXG5cclxuICBAVmlld0NoaWxkKCdjaGlwVGV4dCcpIHB1YmxpYyBjaGlwVGV4dDogRWxlbWVudFJlZjxIVE1MRWxlbWVudD4gfCB1bmRlZmluZWQ7XHJcblxyXG4gIEBJbnB1dCh7dHJhbnNmb3JtOiBib29sZWFuQXR0cmlidXRlfSkgcHVibGljIHByaW1hcnk6IGJvb2xlYW4gPSBmYWxzZTtcclxuICBASW5wdXQoe3RyYW5zZm9ybTogYm9vbGVhbkF0dHJpYnV0ZX0pIHB1YmxpYyBhY2NlbnQ6IGJvb2xlYW4gPSBmYWxzZTtcclxuICBASW5wdXQoe3RyYW5zZm9ybTogYm9vbGVhbkF0dHJpYnV0ZX0pIHB1YmxpYyB3YXJuOiBib29sZWFuID0gZmFsc2U7XHJcblxyXG4gICBASW5wdXQoe3RyYW5zZm9ybTogY29sb3JUaGVtZUF0dHJpYnV0ZX0pIHB1YmxpYyBzZXQgY29sb3IodmFsdWU6IHN0cmluZykge1xyXG4gICAgICB0aGlzLl9jb2xvciA9IHZhbHVlO1xyXG4gICB9XHJcbiAgIHB1YmxpYyBnZXQgY29sb3IoKSB7XHJcbiAgICAgIHJldHVybiB0aGlzLl9jb2xvcjtcclxuICAgfVxyXG4gICBwcml2YXRlIF9jb2xvcjogc3RyaW5nO1xyXG5cclxuICAgQElucHV0KHt0cmFuc2Zvcm06IGNvbG9yQXR0cmlidXRlfSkgcHVibGljIHNldCBiYWNrZ3JvdW5kQ29sb3IodmFsdWU6IHN0cmluZykge1xyXG4gICAgICB0aGlzLl9iYWNrZ3JvdW5kQ29sb3IgPSB2YWx1ZTtcclxuICAgfVxyXG4gICAgcHVibGljIGdldCBiYWNrZ3JvdW5kQ29sb3IoKSB7XHJcbiAgICAgICAgcmV0dXJuIHRoaXMuX2JhY2tncm91bmRDb2xvcjtcclxuICAgIH1cclxuICAgIHByaXZhdGUgX2JhY2tncm91bmRDb2xvcjogc3RyaW5nO1xyXG5cclxuICBASW5wdXQoe3RyYW5zZm9ybTogYm9vbGVhbkF0dHJpYnV0ZX0pIHB1YmxpYyBjbGlja2FibGU6IGJvb2xlYW4gPSBmYWxzZTtcclxuXHJcbiAgQElucHV0KHt0cmFuc2Zvcm06IGJvb2xlYW5BdHRyaWJ1dGV9KSBwdWJsaWMgY2xvc2VhYmxlOiBib29sZWFuID0gdHJ1ZTtcclxuXHJcbiAgQElucHV0KCdwcmVmaXhJY29uJykgcHJlZml4SWNvbjogc3RyaW5nO1xyXG4gIEBJbnB1dCgnc3VmZml4SWNvbicpIHN1ZmZpeEljb246IHN0cmluZztcclxuXHJcbiAgQElucHV0KHt0cmFuc2Zvcm06IGJvb2xlYW5BdHRyaWJ1dGV9KSBwdWJsaWMgc2V0IGRpc2FibGVkKHZhbHVlOiBib29sZWFuKSB7XHJcbiAgICB0aGlzLl9kaXNhYmxlZCA9IHZhbHVlO1xyXG4gICAgaWYgKHRoaXMuc2VsZWN0YWJsZSkge1xyXG4gICAgICB0aGlzLmF1c3dhaGxmYXJiZW5TZXR6ZW4oKTtcclxuICAgICAgcmV0dXJuO1xyXG4gICAgfVxyXG4gICAgdGhpcy5iYWNrZ3JvdW5kQ29sb3IgPSB2YWx1ZSA/IE5FVVRSQUxFUl9ISU5URVJHUlVORCA6IHRoaXMuYmFja2dyb3VuZENvbG9yO1xyXG4gICAgdGhpcy5jb2xvciA9IHZhbHVlID8gREVBS1RJVklFUlRFX1NDSFJJRlQgOiB0aGlzLmNvbG9yO1xyXG4gIH1cclxuICBwdWJsaWMgZ2V0IGRpc2FibGVkKCkge1xyXG4gICAgcmV0dXJuIHRoaXMuX2Rpc2FibGVkO1xyXG4gIH1cclxuICBwcml2YXRlIF9kaXNhYmxlZDogYm9vbGVhbiA9IGZhbHNlO1xyXG5cclxuICAvKipcclxuICAgKiBEZXIgQ2hpcCBpc3Qgd2FlaGxiYXI6IEVpbiBLbGljayBzY2hhbHRldCBgc2VsZWN0ZWRgIHVtIHVuZCBtZWxkZXQgZGVuIG5ldWVuIFp1c3RhbmQgdWViZXIgYHNlbGVjdGVkQ2hhbmdlYC5cclxuICAgKiBOaWNodCBnZXdhZWhsdCBpc3QgZXIgbmV1dHJhbCBncmF1LCBnZXdhZWhsdCBpbiBkZXIgRmFyYmUgZGVzIFRoZW1lcyAoYHByaW1hcnlgL2BhY2NlbnRgL2B3YXJuYCwgU3RhbmRhcmQgYHByaW1hcnlgKVxyXG4gICAqIGJ6dy4gaW4gYGJhY2tncm91bmRDb2xvcmAuIERhcyBTY2hsaWVzc2VuLVN5bWJvbCBibGVuZGV0IGBjbG9zZWFibGU9XCJmYWxzZVwiYCBhdXMuXHJcbiAgICovXHJcbiAgQElucHV0KHt0cmFuc2Zvcm06IGJvb2xlYW5BdHRyaWJ1dGV9KSBwdWJsaWMgc2VsZWN0YWJsZTogYm9vbGVhbiA9IGZhbHNlO1xyXG5cclxuICBASW5wdXQoe3RyYW5zZm9ybTogYm9vbGVhbkF0dHJpYnV0ZX0pIHB1YmxpYyBzZXQgc2VsZWN0ZWQodmFsdWU6IGJvb2xlYW4pIHtcclxuICAgIHRoaXMuX3NlbGVjdGVkID0gdmFsdWU7XHJcbiAgICB0aGlzLmF1c3dhaGxmYXJiZW5TZXR6ZW4oKTtcclxuICB9XHJcbiAgcHVibGljIGdldCBzZWxlY3RlZCgpOiBib29sZWFuIHtcclxuICAgIHJldHVybiB0aGlzLl9zZWxlY3RlZDtcclxuICB9XHJcbiAgcHJpdmF0ZSBfc2VsZWN0ZWQ6IGJvb2xlYW4gPSBmYWxzZTtcclxuXHJcbiAgLyoqXHJcbiAgICogTWl0IGBzZWxlY3RhYmxlYDogRGVyIENoaXAgc2NoYWx0ZXQgbmljaHQgc2VsYnN0IHVtLCBzb25kZXJuIG1lbGRldCBkZW4gZ2V3dWVuc2NodGVuIFp1c3RhbmQgdWViZXIgYHNlbGVjdGVkQ2hhbmdlYDtcclxuICAgKiBhbmdlemVpZ3Qgd2lyZCBhbGxlaW4gYHNlbGVjdGVkYC4gRnVlciBBdXN3YWhsZW4sIGRpZSBzZWxic3QgZW50c2NoZWlkZW4sIG9iIGVpbiBLbGljayB6YWVobHQgKHouIEIuIFwiQWxsZVwiKS5cclxuICAgKi9cclxuICBASW5wdXQoe3RyYW5zZm9ybTogYm9vbGVhbkF0dHJpYnV0ZX0pIHB1YmxpYyBjb250cm9sbGVkOiBib29sZWFuID0gZmFsc2U7XHJcblxyXG4gIEBJbnB1dCh7dHJhbnNmb3JtOiBjb2xvckF0dHJpYnV0ZX0pIHB1YmxpYyBjbG9zZUljb25Db2xvcjogc3RyaW5nO1xyXG4gIEBJbnB1dCh7dHJhbnNmb3JtOiBjb2xvckF0dHJpYnV0ZX0pIHB1YmxpYyBjbG9zZUljb25Dcm9zc0NvbG9yOiBzdHJpbmc7XHJcblxyXG4gIEBPdXRwdXQoKSBjbG9zZTogRXZlbnRFbWl0dGVyPHZvaWQ+ID0gbmV3IEV2ZW50RW1pdHRlcjx2b2lkPigpO1xyXG5cclxuICBAT3V0cHV0KCkgc2VsZWN0ZWRDaGFuZ2U6IEV2ZW50RW1pdHRlcjxib29sZWFuPiA9IG5ldyBFdmVudEVtaXR0ZXI8Ym9vbGVhbj4oKTtcclxuXHJcbiAgLyoqXHJcbiAgICAgKiBEaWUgS29uZmlndXJhdGlvbiBkZXMgTXJkLUJ1dHRvbnMuXHJcbiAgICAgKlxyXG4gICAgICogQHByaXZhdGVcclxuICAgICAqIEB0eXBlIHtNcmRDb25maWdNb2RlbH1cclxuICAgICAqIEBtZW1iZXJvZiBNcmRCdXR0b25Db21wb25lbnRcclxuICAgICAqL1xyXG4gICAgcHJpdmF0ZSBfY29uZmlnOiBNcmRDb25maWdNb2RlbCA9IENvbmZpZ1V0aWwuZ2V0Q29uZmlnKCk7XHJcblxyXG4gIHB1YmxpYyBjaGlwVGV4dFZhbHVlOiBzdHJpbmc7XHJcblxyXG4gIC8qKiBNaXQgYHNlbGVjdGFibGVgOiBGYXJiZW4gZWluZXMgZ2V3YWVobHRlbiBDaGlwcywgZmVzdGdlaGFsdGVuIGF1cyBkZW4gRWluZ2FiZW4gKi9cclxuICBwcml2YXRlIGF1c3dhaGxIaW50ZXJncnVuZDogc3RyaW5nO1xyXG4gIHByaXZhdGUgYXVzd2FobFNjaHJpZnQ6IHN0cmluZyB8IHVuZGVmaW5lZDtcclxuICBwcml2YXRlIGluaXRpYWxpc2llcnQ6IGJvb2xlYW4gPSBmYWxzZTtcclxuXHJcbiAgLyoqIFZvbSBWZXJ3ZW5kZXIgZ2VzZXR6dGUgRmFyYmUgZGVzIFNjaGxpZXNzZW4tU3ltYm9sczsgYG51bGxgOiBrZWluZSwgZGllIEZhcmJlIGZvbGd0IGRlbSBIaW50ZXJncnVuZCAqL1xyXG4gIHByaXZhdGUgZWlnZW5lU2NobGllc3NlbkZhcmJlOiBzdHJpbmcgfCBudWxsIHwgdW5kZWZpbmVkO1xyXG5cclxuICBjb25zdHJ1Y3RvcihcclxuICAgIHByaXZhdGUgY2RyOiBDaGFuZ2VEZXRlY3RvclJlZlxyXG4gICkge31cclxuXHJcbiAgbmdBZnRlclZpZXdJbml0KCk6IHZvaWQge1xyXG4gICAgaWYgKHRoaXMuc2VsZWN0YWJsZSkge1xyXG4gICAgICB0aGlzLmF1c3dhaGxIaW50ZXJncnVuZCA9IHRoaXMuYmFja2dyb3VuZENvbG9yID8/XHJcbiAgICAgICAgdGhpcy5fY29uZmlnLmJhc2VDb2xvcnNbdGhpcy5hY2NlbnQgPyAnYWNjZW50JyA6IHRoaXMud2FybiA/ICd3YXJuJyA6ICdwcmltYXJ5J10gYXMgc3RyaW5nO1xyXG4gICAgICB0aGlzLmF1c3dhaGxTY2hyaWZ0ID0gQ29sb3JVdGlsLmlzSGV4Q29sb3IodGhpcy5jb2xvcikgPyB0aGlzLmNvbG9yIDogdW5kZWZpbmVkO1xyXG4gICAgICB0aGlzLmluaXRpYWxpc2llcnQgPSB0cnVlO1xyXG4gICAgICB0aGlzLmF1c3dhaGxmYXJiZW5TZXR6ZW4oKTtcclxuICAgIH0gZWxzZSB7XHJcbiAgICAgIGlmICgodGhpcy5wcmltYXJ5IHx8IHRoaXMuYWNjZW50IHx8IHRoaXMud2FybikgJiYgIXRoaXMuYmFja2dyb3VuZENvbG9yKSB7XHJcbiAgICAgICAgdGhpcy5iYWNrZ3JvdW5kQ29sb3IgPSB0aGlzLl9jb25maWcuYmFzZUNvbG9yc1t0aGlzLnByaW1hcnkgPyAncHJpbWFyeScgOiB0aGlzLmFjY2VudCA/ICdhY2NlbnQnIDogJ3dhcm4nXSBhcyBzdHJpbmc7XHJcbiAgICAgIH0gZWxzZSBpZiAoIXRoaXMuYmFja2dyb3VuZENvbG9yKSB7XHJcbiAgICAgICAgdGhpcy5iYWNrZ3JvdW5kQ29sb3IgPSBORVVUUkFMRVJfSElOVEVSR1JVTkQ7XHJcbiAgICAgIH1cclxuICAgICAgaWYgKCF0aGlzLmNvbG9yIHx8ICFDb2xvclV0aWwuaXNIZXhDb2xvcih0aGlzLmNvbG9yKSkge1xyXG4gICAgICAgIHRoaXMuY29sb3IgPSBDb2xvclV0aWwuc2hvdWxkVGV4dEJlRGFyayh0aGlzLmJhY2tncm91bmRDb2xvcikgPyAnIzAwMDAwMCcgOiAnI2ZmZmZmZic7XHJcbiAgICAgIH1cclxuICAgICAgdGhpcy5zY2hsaWVzc2VuRmFyYmVuU2V0emVuKCk7XHJcbiAgICB9XHJcblxyXG4gICAgaWYgKHRoaXMuY2hpcFRleHQpIHtcclxuICAgICAgdGhpcy5jaGlwVGV4dFZhbHVlID0gdGhpcy5jaGlwVGV4dC5uYXRpdmVFbGVtZW50LmlubmVyVGV4dDtcclxuICAgIH1cclxuXHJcbiAgICB0aGlzLmNkci5kZXRlY3RDaGFuZ2VzKCk7XHJcbiAgfVxyXG5cclxuICBwdWJsaWMgZ2V0IGlzdEtsaWNrYmFyKCk6IGJvb2xlYW4ge1xyXG4gICAgcmV0dXJuICF0aGlzLmRpc2FibGVkICYmICh0aGlzLmNsaWNrYWJsZSB8fCB0aGlzLnNlbGVjdGFibGUpO1xyXG4gIH1cclxuXHJcbiAgcHVibGljIGNoaXBHZWtsaWNrdCgpOiB2b2lkIHtcclxuICAgIGlmICghdGhpcy5zZWxlY3RhYmxlIHx8IHRoaXMuZGlzYWJsZWQpIHtcclxuICAgICAgcmV0dXJuO1xyXG4gICAgfVxyXG4gICAgaWYgKHRoaXMuY29udHJvbGxlZCkge1xyXG4gICAgICB0aGlzLnNlbGVjdGVkQ2hhbmdlLmVtaXQoIXRoaXMuc2VsZWN0ZWQpO1xyXG4gICAgICByZXR1cm47XHJcbiAgICB9XHJcbiAgICB0aGlzLnNlbGVjdGVkID0gIXRoaXMuc2VsZWN0ZWQ7XHJcbiAgICB0aGlzLnNlbGVjdGVkQ2hhbmdlLmVtaXQodGhpcy5zZWxlY3RlZCk7XHJcbiAgfVxyXG5cclxuICBwdWJsaWMgY2xvc2VDbGlja2VkKGV2ZW50OiBNb3VzZUV2ZW50KTogdm9pZCB7XHJcbiAgICBldmVudC5zdG9wUHJvcGFnYXRpb24oKTtcclxuICAgIGV2ZW50LnN0b3BJbW1lZGlhdGVQcm9wYWdhdGlvbigpO1xyXG4gICAgaWYgKCF0aGlzLmRpc2FibGVkKSB7XHJcbiAgICAgIHRoaXMuY2xvc2UuZW1pdCgpO1xyXG4gICAgfVxyXG4gIH1cclxuXHJcbiAgcHJpdmF0ZSBhdXN3YWhsZmFyYmVuU2V0emVuKCk6IHZvaWQge1xyXG4gICAgaWYgKCF0aGlzLnNlbGVjdGFibGUgfHwgIXRoaXMuaW5pdGlhbGlzaWVydCkge1xyXG4gICAgICByZXR1cm47XHJcbiAgICB9XHJcbiAgICBjb25zdCBnZXdhZWhsdDogYm9vbGVhbiA9IHRoaXMuc2VsZWN0ZWQgJiYgIXRoaXMuZGlzYWJsZWQ7XHJcbiAgICB0aGlzLmJhY2tncm91bmRDb2xvciA9IGdld2FlaGx0ID8gdGhpcy5hdXN3YWhsSGludGVyZ3J1bmQgOiBORVVUUkFMRVJfSElOVEVSR1JVTkQ7XHJcbiAgICBpZiAodGhpcy5kaXNhYmxlZCkge1xyXG4gICAgICB0aGlzLmNvbG9yID0gREVBS1RJVklFUlRFX1NDSFJJRlQ7XHJcbiAgICB9IGVsc2UgaWYgKGdld2FlaGx0ICYmIHRoaXMuYXVzd2FobFNjaHJpZnQpIHtcclxuICAgICAgdGhpcy5jb2xvciA9IHRoaXMuYXVzd2FobFNjaHJpZnQ7XHJcbiAgICB9IGVsc2Uge1xyXG4gICAgICB0aGlzLmNvbG9yID0gQ29sb3JVdGlsLnNob3VsZFRleHRCZURhcmsodGhpcy5iYWNrZ3JvdW5kQ29sb3IpID8gJyMwMDAwMDAnIDogJyNmZmZmZmYnO1xyXG4gICAgfVxyXG4gICAgdGhpcy5zY2hsaWVzc2VuRmFyYmVuU2V0emVuKCk7XHJcbiAgICB0aGlzLmNkci5tYXJrRm9yQ2hlY2soKTtcclxuICB9XHJcblxyXG4gIHByaXZhdGUgc2NobGllc3NlbkZhcmJlblNldHplbigpOiB2b2lkIHtcclxuICAgIGlmICh0aGlzLmVpZ2VuZVNjaGxpZXNzZW5GYXJiZSA9PT0gdW5kZWZpbmVkKSB7XHJcbiAgICAgIHRoaXMuZWlnZW5lU2NobGllc3NlbkZhcmJlID0gdGhpcy5jbG9zZUljb25Db2xvciA/PyBudWxsO1xyXG4gICAgfVxyXG4gICAgY29uc3QgaWNvbkJnRGFyazogYm9vbGVhbiA9IENvbG9yVXRpbC5zaG91bGRUZXh0QmVEYXJrKHRoaXMuYmFja2dyb3VuZENvbG9yKTtcclxuICAgIHRoaXMuY2xvc2VJY29uQ29sb3IgPSB0aGlzLmVpZ2VuZVNjaGxpZXNzZW5GYXJiZSA/PyAoaWNvbkJnRGFyayA/ICcjNjA2MzY3JyA6ICcjZmZmZmZmJyk7XHJcbiAgICB0aGlzLmNsb3NlSWNvbkNyb3NzQ29sb3IgPSB0aGlzLmVpZ2VuZVNjaGxpZXNzZW5GYXJiZVxyXG4gICAgICA/IENvbG9yVXRpbC5zaG91bGRUZXh0QmVEYXJrKHRoaXMuY2xvc2VJY29uQ29sb3IpID8gJyMwMDAwMDAnIDogJyNmZmZmZmYnXHJcbiAgICAgIDogaWNvbkJnRGFyayA/ICcjZmZmZmZmJyA6ICcjMDAwMDAwJztcclxuICB9XHJcbn1cclxuIiwiPGRpdiBjbGFzcz1cIm1yZC1jaGlwLWNvbnRhaW5lclwiXHJcbiAgW25nU3R5bGVdPVwieyAnY3Vyc29yJzogaXN0S2xpY2tiYXIgPyAncG9pbnRlcicgOiAnZGVmYXVsdCcgfVwiXHJcbiAgW2F0dHIucm9sZV09XCJzZWxlY3RhYmxlID8gJ29wdGlvbicgOiBudWxsXCJcclxuICBbYXR0ci5hcmlhLXNlbGVjdGVkXT1cInNlbGVjdGFibGUgPyBzZWxlY3RlZCA6IG51bGxcIlxyXG4gIChjbGljayk9XCJjaGlwR2VrbGlja3QoKVwiXHJcbiAgW3N0eWxlLi0tY2hpcC1jb2xvcl09XCJjb2xvclwiXHJcbiAgW3N0eWxlLi0tY2hpcC1iYWNrZ3JvdW5kLWNvbG9yXT1cImJhY2tncm91bmRDb2xvclwiXHJcbj5cclxuICA8ZGl2IGNsYXNzPVwibXJkLWNoaXAtY29udGVudFwiIFtuZ1N0eWxlXT1cInsncG9pbnRlci1ldmVudHMnOiBkaXNhYmxlZCA/ICdub25lJyA6ICdhdXRvJ31cIj5cclxuICAgIDxtcmQtaWNvbiAqbmdJZj1cInByZWZpeEljb25cIiBbc3ZnSWNvbl09XCJwcmVmaXhJY29uXCI+PC9tcmQtaWNvbj5cclxuICAgIDxkaXYgI2NoaXBUZXh0IGNsYXNzPVwibXJkLWNoaXAtdGV4dFwiIFttcmRUb29sVGlwXT1cImNoaXBUZXh0VmFsdWVcIiBzaG93SWZUcnVuY2F0ZWQ+XHJcbiAgICAgIDxuZy1jb250ZW50PjwvbmctY29udGVudD5cclxuICAgIDwvZGl2PlxyXG4gICAgPG1yZC1pY29uICpuZ0lmPVwic3VmZml4SWNvblwiIFtzdmdJY29uXT1cInN1ZmZpeEljb25cIj48L21yZC1pY29uPlxyXG4gIDwvZGl2PlxyXG5cclxuICA8bXJkLWJ1dHRvbiBpY29uLWJ1dHRvbiBmdWxsSWNvbiBkaWFtZXRlcj1cIjFlbVwiIChjbGljayk9XCJjbG9zZUNsaWNrZWQoJGV2ZW50KVwiIFtkaXNhYmxlZF09XCJkaXNhYmxlZFwiICpuZ0lmPVwiY2xvc2VhYmxlXCI+XHJcbiAgICA8IS0tIDxtcmQtaWNvbiBzdmdJY29uPVwibXJkX2Nsb3NlX2dyZXlcIj48L21yZC1pY29uPiAtLT5cclxuICAgICA8c3BhbiBtcmQtaWNvbiBbc3R5bGUuLS1jaGlwLWNsb3NlLWljb24tY29sb3JdPVwiY2xvc2VJY29uQ29sb3JcIiBbc3R5bGUuLS1jaGlwLWNsb3NlLWljb24tY3Jvc3MtY29sb3JdPVwiY2xvc2VJY29uQ3Jvc3NDb2xvclwiIGNsYXNzPVwiY2hpcC1jbG9zZS1pY29uXCI+XHJcbiAgICAgIDxzdmcgeG1sbnM9XCJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2Z1wiIHdpZHRoPVwiMTAwJVwiIGhlaWdodD1cIjEwMCVcIiB2aWV3Qm94PVwiMCAwIDM2IDM2XCIgZml0PVwiXCIgcHJlc2VydmVBc3BlY3RSYXRpbz1cInhNaWRZTWlkIG1lZXRcIiBmb2N1c2FibGU9XCJmYWxzZVwiPlxyXG4gICAgICAgIDxnIHRyYW5zZm9ybT1cInRyYW5zbGF0ZSgwIDAuMDAxKVwiPlxyXG4gICAgICAgICAgPGcgaWQ9XCJYLWdyb3NzLWhlbGxncmF1XCIgdHJhbnNmb3JtPVwidHJhbnNsYXRlKDAgLTAuMDAxKVwiPlxyXG4gICAgICAgICAgICA8cGF0aCBjbGFzcz1cImtyZWlzXCIgZD1cIk0xOTUuNzIyLDI3ODMuMjcxYTE4LDE4LDAsMSwxLTI1LjQ1NiwwQTE4LDE4LDAsMCwxLDE5NS43MjIsMjc4My4yNzFaXCIgdHJhbnNmb3JtPVwidHJhbnNsYXRlKC0xNjQuOTk0IC0yNzc4KVwiPjwvcGF0aD5cclxuICAgICAgICAgICAgPHBhdGggY2xhc3M9XCJ4XCIgZD1cIk0tMTg0LjM5MS0xMS4xNWwtMi45NTMtMi45NTNMLTE5MC4zLTExLjE1YTEuNTgxLDEuNTgxLDAsMCwxLTEuMTIuNDY0LDEuNTgxLDEuNTgxLDAsMCwxLTEuMTItLjQ2NCwxLjU4NSwxLjU4NSwwLDAsMSwwLTIuMjQxbDIuOTUzLTIuOTUzLTIuOTUzLTIuOTUzYTEuNTg0LDEuNTg0LDAsMCwxLDAtMi4yNCwxLjU4NCwxLjU4NCwwLDAsMSwyLjI0LDBsMi45NTMsMi45NTMsMi45NTMtMi45NTNhMS41ODQsMS41ODQsMCwwLDEsMi4yNCwwLDEuNTg0LDEuNTg0LDAsMCwxLDAsMi4yNGwtMi45NTMsMi45NTMsMi45NTMsMi45NTNhMS41ODUsMS41ODUsMCwwLDEsMCwyLjI0MSwxLjU3OSwxLjU3OSwwLDAsMS0xLjEyLjQ2NEExLjU3OSwxLjU3OSwwLDAsMS0xODQuMzkxLTExLjE1WlwiIHRyYW5zZm9ybT1cInRyYW5zbGF0ZSgyMDUuMzQzIDM0LjM0MylcIj48L3BhdGg+XHJcbiAgICAgICAgICA8L2c+XHJcbiAgICAgICAgPC9nPlxyXG4gICAgICA8L3N2Zz5cclxuICAgICA8L3NwYW4+XHJcbiAgPC9tcmQtYnV0dG9uPlxyXG48L2Rpdj5cclxuIl19