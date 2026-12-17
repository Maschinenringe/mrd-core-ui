import { AfterViewInit, ChangeDetectorRef, ElementRef, EventEmitter, OnDestroy } from '@angular/core';
import { Moment } from 'moment';
import { AccessableFormControl, BaseObject, ObservableValue } from 'mrd-core';
import { ConnectedPosition } from '@angular/cdk/overlay';
import { MrdDatepickerAnsicht, MrdDatumsgrenze } from '../mrd-datepicker/mrd-datepicker.component';
import { Subject } from 'rxjs';
import * as i0 from "@angular/core";
export declare class MrdInputComponent extends BaseObject implements AfterViewInit, OnDestroy {
    private cdr;
    private static readonly DEFAULT_MIN_ROWS;
    private static readonly DEFAULT_MAX_ROWS;
    private static readonly DEFAULT_LINE_HEIGHT;
    private static readonly DATE_REGEX_INPUT;
    baseInputElement?: ElementRef<HTMLInputElement>;
    textAreaElement?: ElementRef<HTMLTextAreaElement>;
    dateInputElement?: ElementRef<HTMLInputElement>;
    timeInputElement?: ElementRef<HTMLInputElement>;
    /** Kann nach dem Aufbau wechseln (z. B. anderer Eintrag eines FormArrays); das Feld bindet sich dann neu. */
    set formControl(value: AccessableFormControl | undefined);
    get formControl(): AccessableFormControl | undefined;
    private _formControl?;
    placeholder: string;
    /** Meldet `mrd-form-field` jede Aenderung, damit das Label auch einem spaeter gesetzten `[value]` folgt */
    set value(wert: string | null);
    get value(): string | null;
    private _value;
    /** Gilt fuer Eingabefeld und Textarea */
    maxLength?: number;
    minRows: number;
    maxRows: number;
    lineHeight: number;
    /**
     * Sperrt nur die Bedienung. Auch zusammen mit `mrdFormControl` erlaubt: Das Control bleibt dann aktiv
     * (Wert im Formular, Validierung); fuer ein komplett gesperrtes Feld `control.disable()` verwenden.
     */
    set disabled(wert: boolean);
    get disabled(): boolean;
    private _disabled;
    readonly: boolean;
    required: boolean;
    textarea: boolean;
    date: boolean;
    rangeStart: boolean;
    rangeEnd: boolean;
    time: boolean;
    number: boolean;
    customDateTimeToggle: boolean;
    /**
     * Kalender-/Uhr-Button als eigener Tab-Stopp. Standardmäßig nicht: Datum und Uhrzeit lassen sich tippen,
     * der Button ist ein Zusatz für die Maus.
     */
    toggleTabStopp: boolean;
    validateOnBlur: boolean;
    formControlChangeOnBlur: boolean;
    set color(value: string);
    get color(): string | undefined;
    private _color?;
    set centered(value: boolean);
    get centered(): boolean;
    private _centered;
    set textEnd(value: boolean);
    get textEnd(): boolean;
    private _textEnd;
    /** Nur mit `date`: fruehestes Datum im Kalender und fuer die Pruefung am Control (Moment, Date, "01.01.2000" oder "2000-01-01") */
    set min(wert: MrdDatumsgrenze);
    get min(): MrdDatumsgrenze;
    private _min;
    /** Nur mit `date`: spaetestes Datum im Kalender und fuer die Pruefung am Control */
    set max(wert: MrdDatumsgrenze);
    get max(): MrdDatumsgrenze;
    private _max;
    /** Nur mit `date`: Ansicht beim Oeffnen des Kalenders, z. B. `multi-year` fuer ein Geburtsdatum */
    startView: MrdDatepickerAnsicht;
    datePickerToggle?: HTMLElement;
    maxDigits?: number;
    autofocus: boolean;
    touched: EventEmitter<void>;
    focused: EventEmitter<void>;
    blurred: EventEmitter<void>;
    valueChange: EventEmitter<string | null>;
    inputChange: EventEmitter<string | null>;
    /** Meldet `mrd-form-field`, dass `mrdFormControl` nach dem Aufbau gewechselt hat */
    readonly formControlGewechselt: Subject<void>;
    /** Meldet `mrd-form-field`, dass sich der angezeigte Wert geaendert hat (Eingabe, `[value]` oder Control) */
    readonly wertGeaendert: Subject<void>;
    /** Meldet `mrd-form-field` eine Aenderung von `[disabled]` */
    readonly sperreGeaendert: Subject<void>;
    disabledColor: string;
    set labelPresent(value: boolean);
    get labelPresent(): boolean;
    private _labelPresent;
    /**
     * Von `mrd-form-field` mit mehreren Inputs (`mrd-date-range-picker`) gesetzt, solange das Label oben steht:
     * Dann ueberdeckt es keinen Placeholder, und alle Placeholder (z. B. "Von" und "Bis") bleiben sichtbar.
     */
    set labelOben(value: boolean);
    get labelOben(): boolean;
    private _labelOben;
    isFocused: boolean;
    showDatepicker: ObservableValue<boolean>;
    showTimepicker: ObservableValue<boolean>;
    private formControlChangeValue;
    private selectTimeout;
    private ansichtInitialisiert;
    private formControlAbo?;
    private controlAbmelden?;
    /** Nur aus dem ValidatorFloat des Controls uebernommene Nachkommastellen werden beim Control-Wechsel neu ermittelt */
    private maxDigitsAusValidator;
    _positions: ConnectedPosition[];
    constructor(cdr: ChangeDetectorRef);
    ngOnDestroy(): void;
    ngAfterViewInit(): void;
    /** Uebernimmt Wert, Validatoren und Konvertierung des aktuellen Controls und abonniert dessen Aenderungen. */
    private formControlBinden;
    private formControlChanged;
    /**
     * Zeigt den aktuellen Wert des Controls an. Laeuft bei jeder Wertaenderung von selbst, auch ohne Event;
     * von aussen nur noetig, wenn der Wert am Control vorbei geaendert wurde (z. B. `emitModelToViewChange: false`).
     */
    anzeigeAktualisieren(): void;
    /**
     * Ein Control ohne `showAs` (z. B. `AccessableControlFactory.dateControl`) haelt einen Moment-Wert;
     * im Eingabefeld erscheint er wie bei `momentDateControl` als Datum bzw. Uhrzeit statt als `moment.toString()`.
     */
    private anzeigeWert;
    /** Gibt `min`/`max` an den ValidatorDatum des Controls weiter und prueft den Wert neu (ohne Event) */
    private datumsgrenzenAnwenden;
    input(event: InputEvent): void;
    dateChanged(event: Moment): void;
    timeChanged(event: Moment): void;
    get nachkommastellen(): number;
    private calculateTextAreaHeight;
    inputClicked(event: MouseEvent): void;
    focus(event: FocusEvent | null): void;
    blur(event: FocusEvent | null): void;
    toggleClicked(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdInputComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<MrdInputComponent, "mrd-input", never, { "formControl": { "alias": "mrdFormControl"; "required": false; }; "placeholder": { "alias": "placeholder"; "required": false; }; "value": { "alias": "value"; "required": false; }; "maxLength": { "alias": "maxLength"; "required": false; }; "minRows": { "alias": "minRows"; "required": false; }; "maxRows": { "alias": "maxRows"; "required": false; }; "lineHeight": { "alias": "lineHeight"; "required": false; }; "disabled": { "alias": "disabled"; "required": false; }; "readonly": { "alias": "readonly"; "required": false; }; "required": { "alias": "required"; "required": false; }; "textarea": { "alias": "textarea"; "required": false; }; "date": { "alias": "date"; "required": false; }; "rangeStart": { "alias": "rangeStart"; "required": false; }; "rangeEnd": { "alias": "rangeEnd"; "required": false; }; "time": { "alias": "time"; "required": false; }; "number": { "alias": "number"; "required": false; }; "customDateTimeToggle": { "alias": "customDateTimeToggle"; "required": false; }; "toggleTabStopp": { "alias": "toggleTabStopp"; "required": false; }; "validateOnBlur": { "alias": "validateOnBlur"; "required": false; }; "formControlChangeOnBlur": { "alias": "formControlChangeOnBlur"; "required": false; }; "color": { "alias": "color"; "required": false; }; "centered": { "alias": "text-centered"; "required": false; }; "textEnd": { "alias": "text-end"; "required": false; }; "min": { "alias": "min"; "required": false; }; "max": { "alias": "max"; "required": false; }; "startView": { "alias": "startView"; "required": false; }; "datePickerToggle": { "alias": "datePickerToggle"; "required": false; }; "maxDigits": { "alias": "maxDigits"; "required": false; }; "autofocus": { "alias": "autofocus"; "required": false; }; }, { "touched": "touched"; "focused": "focused"; "blurred": "blurred"; "valueChange": "valueChange"; "inputChange": "inputChange"; }, never, ["[unfocusedOverlay]"], false, never>;
    static ngAcceptInputType_maxLength: unknown;
    static ngAcceptInputType_minRows: unknown;
    static ngAcceptInputType_maxRows: unknown;
    static ngAcceptInputType_lineHeight: unknown;
    static ngAcceptInputType_disabled: unknown;
    static ngAcceptInputType_readonly: unknown;
    static ngAcceptInputType_required: unknown;
    static ngAcceptInputType_textarea: unknown;
    static ngAcceptInputType_date: unknown;
    static ngAcceptInputType_rangeStart: unknown;
    static ngAcceptInputType_rangeEnd: unknown;
    static ngAcceptInputType_time: unknown;
    static ngAcceptInputType_number: unknown;
    static ngAcceptInputType_customDateTimeToggle: unknown;
    static ngAcceptInputType_toggleTabStopp: unknown;
    static ngAcceptInputType_validateOnBlur: unknown;
    static ngAcceptInputType_formControlChangeOnBlur: unknown;
    static ngAcceptInputType_color: string;
    static ngAcceptInputType_centered: unknown;
    static ngAcceptInputType_textEnd: unknown;
    static ngAcceptInputType_autofocus: unknown;
}
export declare class MrdDatePickerToggle implements AfterViewInit {
    private elementRef;
    mrdDateTimePickerToggle?: MrdInputComponent;
    constructor(elementRef: ElementRef);
    ngAfterViewInit(): void;
    onClick(event: MouseEvent): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdDatePickerToggle, never>;
    static ɵdir: i0.ɵɵDirectiveDeclaration<MrdDatePickerToggle, "[mrdDateTimePickerToggle]", never, { "mrdDateTimePickerToggle": { "alias": "mrdDateTimePickerToggle"; "required": false; }; }, {}, never, never, false, never>;
}
