import { ChangeDetectorRef, EventEmitter, OnInit } from '@angular/core';
import moment, { Moment } from 'moment';
import { ObservableValue } from 'mrd-core';
import * as i0 from "@angular/core";
export declare class MrdDatepickerComponent implements OnInit {
    private cdr;
    date: string | Moment | null;
    range: boolean;
    startDate: Moment | null;
    endDate: Moment | null;
    /** Fruehestes waehlbares Datum: Moment, Date oder Text ("01.01.2000", "2000-01-01") */
    set min(wert: MrdDatumsgrenze);
    get min(): Moment | null;
    private _min;
    /** Spaetestes waehlbares Datum: Moment, Date oder Text ("31.12.2030", "2030-12-31") */
    set max(wert: MrdDatumsgrenze);
    get max(): Moment | null;
    private _max;
    /** Ansicht beim Oeffnen: Tage (`month`), Monate eines Jahres (`year`) oder Jahre (`multi-year`, z. B. fuers Geburtsdatum) */
    startView: MrdDatepickerAnsicht;
    dateChanged: EventEmitter<moment.Moment>;
    dateRangeChanged: EventEmitter<{
        start: Moment | null;
        end: Moment | null;
    }>;
    placeholder: string[];
    days: Day[];
    endHoverDate: Moment | null;
    monthIndex: number;
    months: string[];
    fullMonths: string[];
    year: number;
    yearRange: number[];
    showDays: boolean;
    showMonths: boolean;
    showYears: boolean;
    private today;
    private calendarDate;
    constructor(cdr: ChangeDetectorRef);
    ngOnInit(): void;
    private checkDate;
    /** Jahresseite mit dem Jahr, bei dem der Kalender steht (Datum, sonst heute bzw. die naechste Grenze) */
    private initYearRange;
    private tagGesperrt;
    /** Monat im angezeigten Jahr, der keinen waehlbaren Tag enthaelt */
    monatGesperrt(monat: number): boolean;
    jahrGesperrt(jahr: number): boolean;
    /** Zurueck fuehrt nur dorthin, wo noch etwas waehlbar ist */
    get zurueckGesperrt(): boolean;
    get weiterGesperrt(): boolean;
    /** Grenzen koennen sich nach dem Oeffnen aendern; die angezeigten Tage folgen ihnen */
    private sperrenAktualisieren;
    private initCalendar;
    trackById(index: number, item: Day): string;
    dateSelected(day: Day): void;
    yearSelected(year: number): void;
    monthSelected(month: number): void;
    changeView(): void;
    previous(): void;
    next(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdDatepickerComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<MrdDatepickerComponent, "mrd-datepicker", never, { "date": { "alias": "date"; "required": false; }; "range": { "alias": "range-picker"; "required": false; }; "startDate": { "alias": "startDate"; "required": false; }; "endDate": { "alias": "endDate"; "required": false; }; "min": { "alias": "min"; "required": false; }; "max": { "alias": "max"; "required": false; }; "startView": { "alias": "startView"; "required": false; }; }, { "dateChanged": "dateChanged"; "dateRangeChanged": "dateRangeChanged"; }, never, never, false, never>;
    static ngAcceptInputType_range: unknown;
}
/** Wie bei Material: Tage eines Monats, Monate eines Jahres, mehrere Jahre */
export type MrdDatepickerAnsicht = 'month' | 'year' | 'multi-year';
/** Grenze fuer `min`/`max` der Datumsauswahl */
export type MrdDatumsgrenze = Moment | Date | string | null | undefined;
export interface Day {
    date: Moment;
    day: string;
    isToday?: boolean;
    isSelected?: ObservableValue<boolean>;
    isWeekend?: boolean;
    isDisabled?: ObservableValue<boolean>;
    betweenRange?: ObservableValue<boolean>;
    rangeSelected?: ObservableValue<boolean>;
    rangeHover?: ObservableValue<boolean>;
    rangeHoverBetween?: ObservableValue<boolean>;
    changed: () => void;
}
