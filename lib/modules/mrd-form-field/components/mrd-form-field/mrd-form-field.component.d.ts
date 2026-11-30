import { AfterViewInit, ChangeDetectorRef, DoCheck, ElementRef, OnDestroy, QueryList } from '@angular/core';
import { MrdInputComponent } from '../mrd-input/mrd-input.component';
import { MrdLabelComponent } from '../mrd-label/mrd-label.component';
import { BaseObject } from 'mrd-core';
import { MrdErrorComponent } from '../mrd-error/mrd-error.component';
import { MrdSelectComponent } from '../mrd-select/mrd-select.component';
import { MrdHintComponent } from '../mrd-hint/mrd-hint.component';
import { MrdColor } from '../../../../common/enum/color.enum';
import * as i0 from "@angular/core";
export declare class MrdFormFieldComponent extends BaseObject implements AfterViewInit, DoCheck, OnDestroy {
    private cdr;
    private config;
    input?: MrdInputComponent;
    /** Mehrere Inputs gibt es im `mrd-date-range-picker`; das Label gehoert zu allen, Fehler und Pflichtfeld kommen vom ersten */
    inputs?: QueryList<MrdInputComponent>;
    select?: MrdSelectComponent;
    label?: MrdLabelComponent;
    outerError?: MrdErrorComponent;
    hint?: MrdHintComponent;
    errorNewFill?: MrdErrorComponent;
    focusArea?: ElementRef;
    outline: boolean;
    fill: boolean;
    newFill: boolean;
    dark: boolean;
    small: boolean;
    requiredAsterisk: boolean;
    rounded: boolean;
    borderRadius: string | undefined;
    centered: boolean;
    textEnd: boolean;
    fillColor: string | undefined;
    hideErrorIcon: boolean;
    hideHintIcon: boolean;
    iconHint: string | undefined;
    MrdColor: typeof MrdColor;
    error?: MrdErrorComponent;
    iconError?: string;
    disabled: boolean;
    focused: boolean;
    hasError: boolean;
    hasHint: boolean;
    labelFloating: boolean;
    isTextarea: boolean;
    focusColor: string;
    focusColorDark: string;
    focusColorOutline: string;
    errorColor: string;
    errorColorDark: string;
    errorColorOutline: string;
    private timeouts;
    private controlAbos;
    private controlAbmelden?;
    private gebundenesControl?;
    /** Gesetzt, wenn eine Wertaenderung angekommen ist, auf die (noch) kein valueChanges folgte */
    private stilleAenderungOffen;
    /** touched des gebundenen Controls beim letzten Abgleich; siehe ngDoCheck */
    private touchedBekannt;
    private zerstoert;
    constructor(cdr: ChangeDetectorRef);
    private focusAreaClickListener;
    ngOnDestroy(): void;
    /**
     * `markAsTouched()`/`markAllAsTouched()` melden in Angular 16 nichts (`control.events` gibt es erst ab Angular 18).
     * Wird das Control von aussen touched, z. B. beim Klick auf "Weiter", zeigt das Feld seine Fehler wie bei Material.
     * Laeuft auch bei OnPush, sobald die Eltern geprueft werden, und vergleicht nur einen Wahrheitswert.
     */
    ngDoCheck(): void;
    ngAfterViewInit(): void;
    /**
     * Abonniert Wert und Status des FormControls von `mrd-input`. Wechselt das Control, beginnt die Anzeige von
     * Fehler, Pflichtfeld und Sperre neu.
     */
    private inputControlBinden;
    /** Wie `inputControlBinden` fuer `mrd-select` mit `mrdFormControl` oder `mrdFormArray`. */
    private selectControlBinden;
    private controlAbosBeenden;
    private fehlerLeeren;
    /**
     * Gleicht Label und Sperre auch bei Aenderungen ohne Event ab (`setValue`/`reset`/`disable` mit `emitEvent: false`).
     * Die Fehler erst danach: Der Rueckruf kommt vor der Validierung. Ohne Event wird ein unberuehrtes Feld
     * (z. B. nach `reset()`) ohne Fehler angezeigt, ein beruehrtes oder geaendertes mit den aktuellen Fehlern.
     */
    private controlBeobachtenOhneEvent;
    private stilleAenderungAbschliessen;
    /** Label oben, solange das Feld (oder bei `mrd-date-range-picker` eines der Felder) einen Wert oder den Fokus hat */
    private inputLabelAbgleichen;
    private fehlerUebernehmen;
    /** Verzoegert, weil sich der Pflichtfeld-Status waehrend der Change Detection aendern kann. */
    private pflichtfeldAnzeigen;
    get errorIconTooltip(): string;
    private inputHasRawValue;
    private get weitereInputs();
    /** Bindet die Inputs ab dem zweiten an Label und Fokus; Fehler und Pflichtfeld bleiben beim ersten. */
    private weitereInputsBinden;
    private weitererInputAktiv;
    private bereichLabelAktualisieren;
    /** Beim Wechsel von "Von" nach "Bis" kommt der Fokus erst nach dem Blur an; sofort geprueft, wuerde das Label kurz herunterspringen. */
    private bereichLabelNachBlurAktualisieren;
    private static inputHatWert;
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdFormFieldComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<MrdFormFieldComponent, "mrd-form-field", never, { "outline": { "alias": "outline"; "required": false; }; "fill": { "alias": "fill"; "required": false; }; "newFill": { "alias": "newFill"; "required": false; }; "dark": { "alias": "dark"; "required": false; }; "small": { "alias": "small"; "required": false; }; "requiredAsterisk": { "alias": "requiredAsterisk"; "required": false; }; "rounded": { "alias": "rounded"; "required": false; }; "borderRadius": { "alias": "borderRadius"; "required": false; }; "centered": { "alias": "text-centered"; "required": false; }; "textEnd": { "alias": "text-end"; "required": false; }; "fillColor": { "alias": "fillColor"; "required": false; }; "hideErrorIcon": { "alias": "hideErrorIcon"; "required": false; }; "hideHintIcon": { "alias": "hideHintIcon"; "required": false; }; "iconHint": { "alias": "iconHint"; "required": false; }; }, {}, ["input", "select", "label", "outerError", "hint", "inputs"], ["mrd-prefix", "mrd-input", "mrd-select", "mrd-label", "mrd-date-range-picker", "mrd-suffix", "mrd-error", "mrd-hint"], false, never>;
    static ngAcceptInputType_outline: unknown;
    static ngAcceptInputType_fill: unknown;
    static ngAcceptInputType_newFill: unknown;
    static ngAcceptInputType_dark: unknown;
    static ngAcceptInputType_small: unknown;
    static ngAcceptInputType_rounded: unknown;
    static ngAcceptInputType_borderRadius: string | number;
    static ngAcceptInputType_centered: unknown;
    static ngAcceptInputType_textEnd: unknown;
    static ngAcceptInputType_fillColor: string;
    static ngAcceptInputType_hideErrorIcon: unknown;
    static ngAcceptInputType_hideHintIcon: unknown;
}
