import { AfterViewInit, ChangeDetectorRef, ElementRef, EventEmitter } from '@angular/core';
import { MrdSelectComponent } from '../mrd-select/mrd-select.component';
import * as i0 from "@angular/core";
export declare class MrdSelectOptionComponent implements AfterViewInit {
    private elementRef;
    private select;
    private cdr;
    optionValue: ElementRef<HTMLElement> | undefined;
    value: any;
    noCheckbox: boolean;
    disabled: boolean;
    optionClicked: EventEmitter<MrdSelectOptionChange>;
    optionLabel: string;
    _selected: boolean;
    _filtered: boolean;
    _focused: boolean;
    multiple: boolean;
    constructor(elementRef: ElementRef, select: MrdSelectComponent, cdr: ChangeDetectorRef);
    ngAfterViewInit(): void;
    /** @param durchNutzer `false`, wenn das Select eine Option nur zum Anzeigen eines vorhandenen Werts auswaehlt */
    optionClick(durchNutzer?: boolean): void;
    /** Als Input nur fuer das virtuelle Scrolling im mrd-select; sonst setzt das Select den Zustand selbst */
    set selected(value: boolean);
    get selected(): boolean;
    set filtered(value: boolean);
    get filtered(): boolean;
    set focused(value: boolean);
    get focused(): boolean;
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdSelectOptionComponent, [null, { host: true; }, null]>;
    static ɵcmp: i0.ɵɵComponentDeclaration<MrdSelectOptionComponent, "mrd-select-option", never, { "value": { "alias": "value"; "required": false; }; "noCheckbox": { "alias": "noCheckbox"; "required": false; }; "disabled": { "alias": "disabled"; "required": false; }; "selected": { "alias": "selected"; "required": false; }; "focused": { "alias": "focused"; "required": false; }; }, { "optionClicked": "optionClicked"; }, never, ["mrd-icon:not([icon-end]), [mrd-icon]:not([icon-end])", "*", "mrd-icon[icon-end], [mrd-icon][icon-end]"], false, never>;
    static ngAcceptInputType_noCheckbox: unknown;
    static ngAcceptInputType_disabled: unknown;
}
export interface MrdSelectOptionChange {
    key: any;
    value: string;
    option: MrdSelectOptionComponent;
    checked?: boolean;
    /** Auswahl durch den Benutzer (Klick, Enter) statt Anzeige eines vorhandenen Werts; nur dann wird das Control dirty */
    durchNutzer?: boolean;
}
