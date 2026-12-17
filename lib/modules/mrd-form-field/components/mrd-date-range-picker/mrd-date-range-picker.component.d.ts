import { ConnectedPosition } from '@angular/cdk/overlay';
import { AfterViewInit, ElementRef, QueryList } from '@angular/core';
import { Moment } from 'moment';
import { ObservableValue } from 'mrd-core';
import { MrdInputComponent } from '../mrd-input/mrd-input.component';
import { MrdDatumsgrenze } from '../mrd-datepicker/mrd-datepicker.component';
import * as i0 from "@angular/core";
export declare class MrdDateRangePickerComponent implements AfterViewInit {
    inputs: QueryList<MrdInputComponent>;
    dateInputElement: ElementRef<HTMLElement>;
    /** Fruehestes Datum im Kalender; gilt auch fuer die Pruefung von Start- und Endfeld */
    set min(wert: MrdDatumsgrenze);
    get min(): MrdDatumsgrenze;
    private _min;
    /** Spaetestes Datum im Kalender; gilt auch fuer die Pruefung von Start- und Endfeld */
    set max(wert: MrdDatumsgrenze);
    get max(): MrdDatumsgrenze;
    private _max;
    /** Kalender-Button als eigener Tab-Stopp. Standardmäßig nicht, Start und Ende lassen sich tippen. */
    toggleTabStopp: boolean;
    showDatepicker: ObservableValue<boolean>;
    startValue: Moment | null;
    endValue: Moment | null;
    startInput: MrdInputComponent | null;
    endInput: MrdInputComponent | null;
    _positions: ConnectedPosition[];
    constructor();
    ngAfterViewInit(): void;
    /** Nur gesetzte Grenzen: Grenzen direkt an den Feldern bleiben sonst bestehen */
    private grenzenWeitergeben;
    rangeChanged(value: {
        start: Moment | null;
        end: Moment | null;
    }): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdDateRangePickerComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<MrdDateRangePickerComponent, "mrd-date-range-picker", never, { "min": { "alias": "min"; "required": false; }; "max": { "alias": "max"; "required": false; }; "toggleTabStopp": { "alias": "toggleTabStopp"; "required": false; }; }, {}, ["inputs"], ["mrd-input"], false, never>;
    static ngAcceptInputType_toggleTabStopp: unknown;
}
