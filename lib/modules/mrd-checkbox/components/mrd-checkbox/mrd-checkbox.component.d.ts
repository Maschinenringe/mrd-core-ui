import { AfterViewChecked, AfterViewInit, ChangeDetectorRef, ElementRef, EventEmitter } from '@angular/core';
import { AccessableFormControl, BaseObject } from 'mrd-core';
import * as i0 from "@angular/core";
export declare class MrdCheckboxComponent extends BaseObject implements AfterViewInit, AfterViewChecked {
    private cdr;
    private static readonly INTERAKTIVE_ELEMENTE;
    label: ElementRef<HTMLElement>;
    /** Wert und Deaktivierung des Controls werden laufend uebernommen, auch nach setValue(), reset(), disable() und enable() */
    set formControl(control: AccessableFormControl);
    get formControl(): AccessableFormControl;
    private _formControl;
    private formularAbo;
    private controlAbmelden?;
    rounded: boolean;
    color: string;
    colorHover: string;
    colorChecked: string;
    colorCheckedHover: string;
    bgColor: string;
    bgColorHover: string;
    bgColorChecked: string;
    bgColorCheckedHover: string;
    /**
     * Hintergrund des Kaestchens bei Haken und Strich (Standard: mrd-Gruen). Alternativ fuer alle Checkboxen
     * eines Bereichs per CSS-Variable `--mrd-checkbox-checked-background`.
     */
    boxColorChecked?: string;
    border: string;
    borderHover: string;
    borderChecked: string;
    borderCheckedHover: string;
    checked: boolean;
    /**
     * Teilweise ausgewaehlt (z. B. "alle uebernehmen", wenn nur ein Teil gewaehlt ist): Strich statt Haken.
     * Ein Klick hebt den Zustand auf (`indeterminateChange`) und schaltet `checked` wie gewohnt um.
     * Gilt nur fuer das Standard-Kaestchen, nicht fuer `customIcons`.
     */
    indeterminate: boolean;
    disabled: boolean;
    customIcons: boolean;
    customHoverIcons: boolean;
    checkboxSize: string;
    checkboxHeight: string;
    checkboxWidth: string;
    singleLine: boolean;
    fitContent: boolean;
    ellipsis: boolean;
    tooltip: boolean;
    tooltipIfTruncated: boolean;
    set tooltipText(value: string);
    get tooltipText(): string;
    private _tooltipText;
    private customTooltipText;
    tooltipPosition: 'top' | 'bottom' | 'left' | 'right';
    tooltipDisabled: boolean;
    /**
     * Die Checkbox schaltet nicht selbst um, sondern meldet den gewuenschten Wert ueber `checkedChange`;
     * angezeigt wird allein `checked`. Fuer Listen, die selbst entscheiden, ob ein Klick zaehlt. Nicht mit `mrdFormControl` kombinieren.
     */
    controlled: boolean;
    /** Nicht per Tab erreichbar, z. B. als reine Anzeige in einer Auswahl-Option, die selbst bedient wird */
    ohneTabStopp: boolean;
    /** Klick nicht an umgebende Elemente weitergeben (auch wenn deaktiviert), z. B. in einer klickbaren Zeile */
    stopPropagation: boolean;
    checkedChange: EventEmitter<boolean>;
    indeterminateChange: EventEmitter<boolean>;
    private config;
    constructor(cdr: ChangeDetectorRef);
    ngOnDestroy(): void;
    ngAfterViewInit(): void;
    ngAfterViewChecked(): void;
    get ariaChecked(): 'true' | 'false' | 'mixed';
    get istDeaktiviert(): boolean;
    /** Leertaste schaltet um. Tasten auf Links oder Buttons im Label behalten ihre eigene Aufgabe. */
    taste(event: KeyboardEvent): void;
    toggle(event?: Event): void;
    /** Nur Elemente innerhalb der Beschriftung zaehlen: Die Checkbox selbst darf in einem Link oder Button stehen */
    private klickAufInteraktivesElement;
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdCheckboxComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<MrdCheckboxComponent, "mrd-checkbox", never, { "formControl": { "alias": "mrdFormControl"; "required": false; }; "rounded": { "alias": "rounded"; "required": false; }; "color": { "alias": "color"; "required": false; }; "colorHover": { "alias": "colorHover"; "required": false; }; "colorChecked": { "alias": "colorChecked"; "required": false; }; "colorCheckedHover": { "alias": "colorCheckedHover"; "required": false; }; "bgColor": { "alias": "bgColor"; "required": false; }; "bgColorHover": { "alias": "bgColorHover"; "required": false; }; "bgColorChecked": { "alias": "bgColorChecked"; "required": false; }; "bgColorCheckedHover": { "alias": "bgColorCheckedHover"; "required": false; }; "boxColorChecked": { "alias": "boxColorChecked"; "required": false; }; "border": { "alias": "border"; "required": false; }; "borderHover": { "alias": "borderHover"; "required": false; }; "borderChecked": { "alias": "borderChecked"; "required": false; }; "borderCheckedHover": { "alias": "borderCheckedHover"; "required": false; }; "checked": { "alias": "checked"; "required": false; }; "indeterminate": { "alias": "indeterminate"; "required": false; }; "disabled": { "alias": "disabled"; "required": false; }; "customIcons": { "alias": "customIcons"; "required": false; }; "customHoverIcons": { "alias": "customHoverIcons"; "required": false; }; "checkboxSize": { "alias": "checkboxSize"; "required": false; }; "checkboxHeight": { "alias": "checkboxHeight"; "required": false; }; "checkboxWidth": { "alias": "checkboxWidth"; "required": false; }; "singleLine": { "alias": "single-line"; "required": false; }; "fitContent": { "alias": "fit-content"; "required": false; }; "ellipsis": { "alias": "ellipsis"; "required": false; }; "tooltip": { "alias": "tooltip"; "required": false; }; "tooltipIfTruncated": { "alias": "tooltipIfTruncated"; "required": false; }; "tooltipText": { "alias": "tooltipText"; "required": false; }; "tooltipPosition": { "alias": "tooltipPosition"; "required": false; }; "tooltipDisabled": { "alias": "tooltipDisabled"; "required": false; }; "controlled": { "alias": "controlled"; "required": false; }; "ohneTabStopp": { "alias": "ohneTabStopp"; "required": false; }; "stopPropagation": { "alias": "stopPropagation"; "required": false; }; }, { "checkedChange": "checkedChange"; "indeterminateChange": "indeterminateChange"; }, never, ["[icon-checked]", "[icon-unchecked]", "[icon-checked-hover]", "[icon-unchecked-hover]", "*"], false, never>;
    static ngAcceptInputType_rounded: unknown;
    static ngAcceptInputType_color: string;
    static ngAcceptInputType_colorHover: string;
    static ngAcceptInputType_colorChecked: string;
    static ngAcceptInputType_colorCheckedHover: string;
    static ngAcceptInputType_bgColor: string;
    static ngAcceptInputType_bgColorHover: string;
    static ngAcceptInputType_bgColorChecked: string;
    static ngAcceptInputType_bgColorCheckedHover: string;
    static ngAcceptInputType_boxColorChecked: string;
    static ngAcceptInputType_checked: unknown;
    static ngAcceptInputType_indeterminate: unknown;
    static ngAcceptInputType_disabled: unknown;
    static ngAcceptInputType_customIcons: unknown;
    static ngAcceptInputType_customHoverIcons: unknown;
    static ngAcceptInputType_checkboxSize: string | number;
    static ngAcceptInputType_checkboxHeight: string | number;
    static ngAcceptInputType_checkboxWidth: string | number;
    static ngAcceptInputType_singleLine: unknown;
    static ngAcceptInputType_fitContent: unknown;
    static ngAcceptInputType_ellipsis: unknown;
    static ngAcceptInputType_tooltip: unknown;
    static ngAcceptInputType_tooltipIfTruncated: unknown;
    static ngAcceptInputType_tooltipDisabled: unknown;
    static ngAcceptInputType_controlled: unknown;
    static ngAcceptInputType_ohneTabStopp: unknown;
    static ngAcceptInputType_stopPropagation: unknown;
}
