import { booleanAttribute, ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import moment, { isMoment } from 'moment';
import { ObservableValue, Util } from 'mrd-core';
import { MrdDatumUtil } from '../../../../common/util/datum.util';
import * as i0 from "@angular/core";
function MrdDatepickerComponent_ng_container_10_div_17_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "div", 8);
} }
const _c0 = function (a0, a1) { return { "today": a0, "selected": a1 }; };
function MrdDatepickerComponent_ng_container_10_ng_container_18_mrd_button_1_Template(rf, ctx) { if (rf & 1) {
    const _r10 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "mrd-button", 12);
    i0.ɵɵlistener("click", function MrdDatepickerComponent_ng_container_10_ng_container_18_mrd_button_1_Template_mrd_button_click_0_listener() { const restoredCtx = i0.ɵɵrestoreView(_r10); const d_r8 = restoredCtx.$implicit; const ctx_r9 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r9.dateSelected(d_r8)); });
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const d_r8 = ctx.$implicit;
    i0.ɵɵclassMap(i0.ɵɵpureFunction2(4, _c0, d_r8.isToday && !d_r8.isSelected.value, d_r8.isSelected.value));
    i0.ɵɵproperty("disabled", d_r8.isDisabled.value);
    i0.ɵɵadvance(1);
    i0.ɵɵtextInterpolate1(" ", d_r8.day, " ");
} }
function MrdDatepickerComponent_ng_container_10_ng_container_18_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementContainerStart(0);
    i0.ɵɵtemplate(1, MrdDatepickerComponent_ng_container_10_ng_container_18_mrd_button_1_Template, 2, 7, "mrd-button", 11);
    i0.ɵɵelementContainerEnd();
} if (rf & 2) {
    const ctx_r4 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(1);
    i0.ɵɵproperty("ngForOf", ctx_r4.days);
} }
function MrdDatepickerComponent_ng_container_10_ng_container_19_mrd_button_1_Template(rf, ctx) { if (rf & 1) {
    const _r14 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "mrd-button", 14);
    i0.ɵɵlistener("click", function MrdDatepickerComponent_ng_container_10_ng_container_19_mrd_button_1_Template_mrd_button_click_0_listener() { const restoredCtx = i0.ɵɵrestoreView(_r14); const d_r12 = restoredCtx.$implicit; const ctx_r13 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r13.dateSelected(d_r12)); })("isHovering", function MrdDatepickerComponent_ng_container_10_ng_container_19_mrd_button_1_Template_mrd_button_isHovering_0_listener($event) { i0.ɵɵrestoreView(_r14); const ctx_r15 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r15.endHoverDate = $event); });
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const d_r12 = ctx.$implicit;
    const ctx_r11 = i0.ɵɵnextContext(3);
    i0.ɵɵclassProp("today", d_r12.isToday && !d_r12.isSelected.value)("selected", d_r12.isSelected.value)("rangeSelected", d_r12.rangeSelected.value)("betweenRange", d_r12.betweenRange.value)("rangeHover", d_r12.rangeHover.value)("rangeHoverBetween", d_r12.rangeHoverBetween.value);
    i0.ɵɵproperty("disabled", d_r12.isDisabled.value)("mrdDateRangeIndicator", d_r12)("startDate", ctx_r11.startDate)("endDate", ctx_r11.endDate)("hoverEndDate", ctx_r11.endHoverDate);
    i0.ɵɵadvance(1);
    i0.ɵɵtextInterpolate1(" ", d_r12.day, " ");
} }
function MrdDatepickerComponent_ng_container_10_ng_container_19_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementContainerStart(0);
    i0.ɵɵtemplate(1, MrdDatepickerComponent_ng_container_10_ng_container_19_mrd_button_1_Template, 2, 18, "mrd-button", 13);
    i0.ɵɵelementContainerEnd();
} if (rf & 2) {
    const ctx_r5 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(1);
    i0.ɵɵproperty("ngForOf", ctx_r5.days)("ngForTrackBy", ctx_r5.trackById);
} }
function MrdDatepickerComponent_ng_container_10_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementContainerStart(0);
    i0.ɵɵelementStart(1, "div", 7)(2, "div", 8);
    i0.ɵɵtext(3, "Mo");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "div", 8);
    i0.ɵɵtext(5, "Di");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "div", 8);
    i0.ɵɵtext(7, "Mi");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "div", 8);
    i0.ɵɵtext(9, "Do");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(10, "div", 8);
    i0.ɵɵtext(11, "Fr");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(12, "div", 8);
    i0.ɵɵtext(13, "Sa");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(14, "div", 8);
    i0.ɵɵtext(15, "So");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(16, "div", 9);
    i0.ɵɵtemplate(17, MrdDatepickerComponent_ng_container_10_div_17_Template, 1, 0, "div", 10);
    i0.ɵɵtemplate(18, MrdDatepickerComponent_ng_container_10_ng_container_18_Template, 2, 1, "ng-container", 6);
    i0.ɵɵtemplate(19, MrdDatepickerComponent_ng_container_10_ng_container_19_Template, 2, 2, "ng-container", 6);
    i0.ɵɵelementEnd();
    i0.ɵɵelementContainerEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(17);
    i0.ɵɵproperty("ngForOf", ctx_r0.placeholder);
    i0.ɵɵadvance(1);
    i0.ɵɵproperty("ngIf", !ctx_r0.range);
    i0.ɵɵadvance(1);
    i0.ɵɵproperty("ngIf", ctx_r0.range);
} }
const _c1 = function (a0) { return { "selected": a0 }; };
function MrdDatepickerComponent_ng_container_11_mrd_button_2_Template(rf, ctx) { if (rf & 1) {
    const _r19 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "mrd-button", 17);
    i0.ɵɵlistener("click", function MrdDatepickerComponent_ng_container_11_mrd_button_2_Template_mrd_button_click_0_listener() { const restoredCtx = i0.ɵɵrestoreView(_r19); const y_r17 = restoredCtx.$implicit; const ctx_r18 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r18.yearSelected(y_r17)); });
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const y_r17 = ctx.$implicit;
    const ctx_r16 = i0.ɵɵnextContext(2);
    i0.ɵɵclassMap(i0.ɵɵpureFunction1(4, _c1, y_r17 === ctx_r16.year));
    i0.ɵɵproperty("disabled", ctx_r16.jahrGesperrt(y_r17));
    i0.ɵɵadvance(1);
    i0.ɵɵtextInterpolate1(" ", y_r17, " ");
} }
function MrdDatepickerComponent_ng_container_11_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementContainerStart(0);
    i0.ɵɵelementStart(1, "div", 15);
    i0.ɵɵtemplate(2, MrdDatepickerComponent_ng_container_11_mrd_button_2_Template, 2, 6, "mrd-button", 16);
    i0.ɵɵelementEnd();
    i0.ɵɵelementContainerEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("ngForOf", ctx_r1.yearRange);
} }
function MrdDatepickerComponent_ng_container_12_mrd_button_2_Template(rf, ctx) { if (rf & 1) {
    const _r24 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "mrd-button", 17);
    i0.ɵɵlistener("click", function MrdDatepickerComponent_ng_container_12_mrd_button_2_Template_mrd_button_click_0_listener() { const restoredCtx = i0.ɵɵrestoreView(_r24); const i_r22 = restoredCtx.index; const ctx_r23 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r23.monthSelected(i_r22)); });
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const m_r21 = ctx.$implicit;
    const i_r22 = ctx.index;
    const ctx_r20 = i0.ɵɵnextContext(2);
    i0.ɵɵclassMap(i0.ɵɵpureFunction1(4, _c1, i_r22 === ctx_r20.monthIndex));
    i0.ɵɵproperty("disabled", ctx_r20.monatGesperrt(i_r22));
    i0.ɵɵadvance(1);
    i0.ɵɵtextInterpolate1(" ", m_r21, " ");
} }
function MrdDatepickerComponent_ng_container_12_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementContainerStart(0);
    i0.ɵɵelementStart(1, "div", 18);
    i0.ɵɵtemplate(2, MrdDatepickerComponent_ng_container_12_mrd_button_2_Template, 2, 6, "mrd-button", 16);
    i0.ɵɵelementEnd();
    i0.ɵɵelementContainerEnd();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("ngForOf", ctx_r2.fullMonths);
} }
export class MrdDatepickerComponent {
    cdr;
    date = null;
    range = false;
    startDate = null;
    endDate = null;
    /** Fruehestes waehlbares Datum: Moment, Date oder Text ("01.01.2000", "2000-01-01") */
    set min(wert) {
        this._min = MrdDatumUtil.grenze(wert);
        this.sperrenAktualisieren();
    }
    get min() {
        return this._min;
    }
    _min = null;
    /** Spaetestes waehlbares Datum: Moment, Date oder Text ("31.12.2030", "2030-12-31") */
    set max(wert) {
        this._max = MrdDatumUtil.grenze(wert);
        this.sperrenAktualisieren();
    }
    get max() {
        return this._max;
    }
    _max = null;
    /** Ansicht beim Oeffnen: Tage (`month`), Monate eines Jahres (`year`) oder Jahre (`multi-year`, z. B. fuers Geburtsdatum) */
    startView = 'month';
    dateChanged = new EventEmitter();
    dateRangeChanged = new EventEmitter();
    placeholder = [];
    days = [];
    endHoverDate = null;
    monthIndex = 0;
    months = ['JAN', 'FEB', 'MÄR', 'APR', 'MAI', 'JUN', 'JUL', 'AUG', 'SEP', 'OKT', 'NOV', 'DEZ'];
    fullMonths = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
    year = 0;
    yearRange = [];
    showDays = true;
    showMonths = false;
    showYears = false;
    today = moment().utc(true);
    calendarDate = moment().utc(true);
    constructor(cdr) {
        this.cdr = cdr;
    }
    // In ngOnInit statt ngAfterViewInit: Kalender und Jahre stehen beim ersten Rendern fest (sonst NG0100 ausserhalb des Overlays)
    ngOnInit() {
        if (!this.range) {
            this.date = this.checkDate(this.date);
            if (Util.isDefined(this.date) && this.date.isValid()) {
                this.calendarDate = this.date.clone().utc(true);
            }
        }
        else {
            this.startDate = this.checkDate(this.startDate);
            this.endDate = this.checkDate(this.endDate);
            if (Util.isDefined(this.startDate) && this.startDate.isValid()) {
                this.calendarDate = this.startDate.clone().utc(true);
            }
            else if (Util.isDefined(this.endDate) && this.endDate.isValid()) {
                this.calendarDate = this.endDate.clone().utc(true);
            }
        }
        // Ohne Datum oeffnet der Kalender bei heute; liegt heute ausserhalb der Grenzen, an der naechsten Grenze
        const ohneDatum = this.range ? !Util.isDefined(this.startDate) && !Util.isDefined(this.endDate) : !Util.isDefined(this.date);
        if (ohneDatum) {
            if (Util.isDefined(this._min) && this.calendarDate.isBefore(this._min, 'day')) {
                this.calendarDate = this._min.clone();
            }
            else if (Util.isDefined(this._max) && this.calendarDate.isAfter(this._max, 'day')) {
                this.calendarDate = this._max.clone();
            }
        }
        this.initCalendar(this.calendarDate.startOf('month'));
        this.initYearRange();
        this.showDays = this.startView === 'month';
        this.showMonths = this.startView === 'year';
        this.showYears = this.startView === 'multi-year';
        this.cdr.markForCheck();
    }
    checkDate(dateValue) {
        if (!Util.isDefined(dateValue)) {
            return null;
        }
        if (!isMoment(dateValue)) {
            dateValue = moment(dateValue, 'DD.MM.YYYY').utc(true);
        }
        else if (!dateValue.isValid()) {
            dateValue = moment().utc(true);
        }
        return dateValue;
    }
    /** Jahresseite mit dem Jahr, bei dem der Kalender steht (Datum, sonst heute bzw. die naechste Grenze) */
    initYearRange() {
        let todayYear = this.today.year();
        this.yearRange = Array.from({ length: 15 }, (_, i) => todayYear - 7 + i);
        let calendarYear = this.calendarDate.year();
        while (calendarYear < this.yearRange[0]) {
            this.yearRange = this.yearRange.map(y => y - 15);
        }
        while (calendarYear > this.yearRange[this.yearRange.length - 1]) {
            this.yearRange = this.yearRange.map(y => y + 15);
        }
        this.cdr.markForCheck();
    }
    tagGesperrt(tag) {
        return (Util.isDefined(this._min) && tag.isBefore(this._min, 'day')) || (Util.isDefined(this._max) && tag.isAfter(this._max, 'day'));
    }
    /** Monat im angezeigten Jahr, der keinen waehlbaren Tag enthaelt */
    monatGesperrt(monat) {
        const beginn = moment.utc([this.year, monat, 1]);
        const ende = beginn.clone().endOf('month');
        return (Util.isDefined(this._min) && ende.isBefore(this._min, 'day')) || (Util.isDefined(this._max) && beginn.isAfter(this._max, 'day'));
    }
    jahrGesperrt(jahr) {
        return (Util.isDefined(this._min) && jahr < this._min.year()) || (Util.isDefined(this._max) && jahr > this._max.year());
    }
    /** Zurueck fuehrt nur dorthin, wo noch etwas waehlbar ist */
    get zurueckGesperrt() {
        if (this.showYears) {
            return this.jahrGesperrt(this.yearRange[0] - 1);
        }
        if (this.showMonths) {
            return this.jahrGesperrt(this.year - 1);
        }
        return Util.isDefined(this._min) && this.calendarDate.clone().startOf('month').isSameOrBefore(this._min, 'day');
    }
    get weiterGesperrt() {
        if (this.showYears) {
            return this.jahrGesperrt(this.yearRange[this.yearRange.length - 1] + 1);
        }
        if (this.showMonths) {
            return this.jahrGesperrt(this.year + 1);
        }
        return Util.isDefined(this._max) && this.calendarDate.clone().endOf('month').isSameOrAfter(this._max, 'day');
    }
    /** Grenzen koennen sich nach dem Oeffnen aendern; die angezeigten Tage folgen ihnen */
    sperrenAktualisieren() {
        this.days.forEach((tag) => tag.isDisabled.value = this.tagGesperrt(tag.date));
        this.cdr.markForCheck();
    }
    initCalendar(startOfMonth) {
        let startDayOfWeek = (startOfMonth.clone().weekday() + 6) % 7; // Adjust to start on Monday;
        let monthDays = startOfMonth.clone().daysInMonth();
        this.monthIndex = startOfMonth.clone().month();
        this.year = startOfMonth.clone().year();
        this.days = [];
        this.placeholder = [];
        this.cdr.detectChanges();
        this.placeholder = Array.from({ length: startDayOfWeek }, (_, i) => '');
        this.days = Array.from({ length: monthDays }, (_, i) => {
            let dayMoment = moment(startOfMonth).add(i, 'days');
            let day = {
                date: dayMoment,
                day: dayMoment.format('D'),
                isToday: dayMoment.isSame(this.today, 'day'),
                isSelected: new ObservableValue(this.date && dayMoment.isSame(this.date, 'day')),
                isWeekend: dayMoment.day() === 0 || dayMoment.day() === 6,
                isDisabled: new ObservableValue(this.tagGesperrt(dayMoment)),
                betweenRange: new ObservableValue(false),
                rangeSelected: new ObservableValue(false),
                rangeHover: new ObservableValue(false),
                rangeHoverBetween: new ObservableValue(false),
                changed: () => {
                    // let tempArray = this.days.slice();
                    // this.days = [];
                    // this.cdr.detectChanges();
                    // this.days = tempArray;
                    // this.days = [...this.days]; // Trigger change detection for the days array
                    // setTimeout(() => {
                    // this.showDays = false;
                    // this.cdr.detectChanges();
                    // this.showDays = true;
                    this.cdr.detectChanges();
                    this.cdr.markForCheck();
                    // },100);
                }
            };
            day.isSelected.changed.subscribe(() => { this.cdr.markForCheck(); });
            day.rangeSelected.changed.subscribe(() => { this.cdr.markForCheck(); });
            day.betweenRange.changed.subscribe(() => { this.cdr.markForCheck(); });
            day.rangeHover.changed.subscribe(() => { this.cdr.markForCheck(); });
            day.rangeHoverBetween.changed.subscribe(() => { this.cdr.markForCheck(); });
            day.isDisabled.changed.subscribe(() => { this.cdr.markForCheck(); });
            return day;
        });
        this.cdr.markForCheck();
    }
    // getDays(): Day[] {
    //   return [...this.days];
    // }
    trackById(index, item) {
        return item.day;
    }
    dateSelected(day) {
        if (!this.range) {
            if (!day.isDisabled.value) {
                let selected = this.days.find(d => d.isSelected.value);
                if (selected) {
                    selected.isSelected.value = false;
                }
                this.date = day.date;
                day.isSelected.value = true;
                this.dateChanged.emit(this.date);
            }
            let tempArray = this.days.slice();
            this.days = [];
            this.cdr.detectChanges();
            this.days = tempArray;
            this.cdr.markForCheck();
        }
        else {
            if (!day.isDisabled.value) {
                if (this.startDate && this.endDate) {
                    this.startDate = null;
                    this.endDate = null;
                    // this.days.forEach(d => {
                    //   d.isSelected = false;
                    //   d.rangeSelected = false;
                    //   d.betweenRange = false;
                    // });
                }
                if (!this.startDate) {
                    this.startDate = day.date.clone();
                }
                else if (!this.endDate && day.date.isAfter(this.startDate)) {
                    this.endDate = day.date.clone();
                }
                else if (day.date.isBefore(this.startDate)) {
                    this.endDate = this.startDate.clone();
                    this.startDate = day.date.clone();
                }
                else {
                    return; // Invalid selection
                }
                // let selectedStart = this.days.find(d => d.isSelected);
                // let selectedEnd = this.days.find(d => d.rangeSelected);
                // if (selectedStart) {
                //   selectedStart.isSelected = false;
                // }
                // if (selectedEnd) {
                //   selectedEnd.rangeSelected = false;
                // }
                // day.isSelected = true;
                this.dateRangeChanged.emit({ start: this.startDate, end: this.endDate });
                this.cdr.detectChanges();
            }
        }
    }
    yearSelected(year) {
        if (this.jahrGesperrt(year)) {
            return;
        }
        this.year = year;
        this.showYears = false;
        this.showMonths = true;
        this.showDays = false;
        this.calendarDate = this.calendarDate.year(year);
        this.initCalendar(this.calendarDate.startOf('month'));
    }
    monthSelected(month) {
        if (this.monatGesperrt(month)) {
            return;
        }
        this.monthIndex = month;
        this.showYears = false;
        this.showMonths = false;
        this.showDays = true;
        this.calendarDate = this.calendarDate.month(month);
        this.initCalendar(this.calendarDate.startOf('month'));
    }
    changeView() {
        if (this.showDays) {
            this.showDays = false;
            this.showMonths = false;
            this.showYears = true;
        }
        else if (this.showMonths) {
            this.showDays = true;
            this.showMonths = false;
            this.showYears = false;
        }
        else {
            this.showDays = false;
            this.showMonths = true;
            this.showYears = false;
        }
        this.cdr.markForCheck();
    }
    previous() {
        if (this.zurueckGesperrt) {
            return;
        }
        if (this.showDays) {
            this.calendarDate = this.calendarDate.subtract(1, 'month');
            this.initCalendar(this.calendarDate.startOf('month'));
        }
        if (this.showMonths) {
            this.calendarDate = this.calendarDate.subtract(1, 'year');
            this.initCalendar(this.calendarDate.startOf('month'));
        }
        if (this.showYears) {
            this.yearRange = this.yearRange.map(y => y - 15);
            this.cdr.markForCheck();
        }
    }
    next() {
        if (this.weiterGesperrt) {
            return;
        }
        if (this.showDays) {
            this.calendarDate = this.calendarDate.add(1, 'month');
            this.initCalendar(this.calendarDate.startOf('month'));
        }
        if (this.showMonths) {
            this.calendarDate = this.calendarDate.add(1, 'year');
            this.initCalendar(this.calendarDate.startOf('month'));
        }
        if (this.showYears) {
            this.yearRange = this.yearRange.map(y => y + 15);
            this.cdr.markForCheck();
        }
    }
    /** @nocollapse */ static ɵfac = function MrdDatepickerComponent_Factory(t) { return new (t || MrdDatepickerComponent)(i0.ɵɵdirectiveInject(i0.ChangeDetectorRef)); };
    /** @nocollapse */ static ɵcmp = /** @pureOrBreakMyCode */ i0.ɵɵdefineComponent({ type: MrdDatepickerComponent, selectors: [["mrd-datepicker"]], inputs: { date: "date", range: ["range-picker", "range", booleanAttribute], startDate: "startDate", endDate: "endDate", min: "min", max: "max", startView: "startView" }, outputs: { dateChanged: "dateChanged", dateRangeChanged: "dateRangeChanged" }, features: [i0.ɵɵInputTransformsFeature], decls: 13, vars: 7, consts: [[1, "mrd-datepicker-container"], [1, "mrd-datepicker-header"], [3, "click"], [1, "mrd-datepicker-header-navigation"], ["icon-button", "", 3, "disabled", "click"], [1, "mrd-datepicker-content"], [4, "ngIf"], [1, "mrd-datepicker-weekdays"], [1, "mrd-datepicker-weekday"], [1, "mrd-datepicker-weekdays", "wrap"], ["class", "mrd-datepicker-weekday", 4, "ngFor", "ngForOf"], ["icon-button", "", "fullIcon", "", "diameter", "2em", "class", "mrd-datepicker-weekday", 3, "class", "disabled", "click", 4, "ngFor", "ngForOf"], ["icon-button", "", "fullIcon", "", "diameter", "2em", 1, "mrd-datepicker-weekday", 3, "disabled", "click"], ["icon-button", "", "fullIcon", "", "diameter", "2em", "class", "mrd-datepicker-weekday", 3, "today", "selected", "rangeSelected", "betweenRange", "rangeHover", "rangeHoverBetween", "disabled", "mrdDateRangeIndicator", "startDate", "endDate", "hoverEndDate", "click", "isHovering", 4, "ngFor", "ngForOf", "ngForTrackBy"], ["icon-button", "", "fullIcon", "", "diameter", "2em", 1, "mrd-datepicker-weekday", 3, "disabled", "mrdDateRangeIndicator", "startDate", "endDate", "hoverEndDate", "click", "isHovering"], [1, "mrd-datepicker-years"], ["outline-button", "", "diameter", "2em", 3, "class", "disabled", "click", 4, "ngFor", "ngForOf"], ["outline-button", "", "diameter", "2em", 3, "disabled", "click"], [1, "mrd-datepicker-months"]], template: function MrdDatepickerComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "div", 0)(1, "div", 1)(2, "mrd-button", 2);
            i0.ɵɵlistener("click", function MrdDatepickerComponent_Template_mrd_button_click_2_listener() { return ctx.changeView(); });
            i0.ɵɵtext(3);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(4, "div", 3)(5, "mrd-button", 4);
            i0.ɵɵlistener("click", function MrdDatepickerComponent_Template_mrd_button_click_5_listener() { return ctx.previous(); });
            i0.ɵɵtext(6, "<");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(7, "mrd-button", 4);
            i0.ɵɵlistener("click", function MrdDatepickerComponent_Template_mrd_button_click_7_listener() { return ctx.next(); });
            i0.ɵɵtext(8, ">");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(9, "div", 5);
            i0.ɵɵtemplate(10, MrdDatepickerComponent_ng_container_10_Template, 20, 3, "ng-container", 6);
            i0.ɵɵtemplate(11, MrdDatepickerComponent_ng_container_11_Template, 3, 1, "ng-container", 6);
            i0.ɵɵtemplate(12, MrdDatepickerComponent_ng_container_12_Template, 3, 1, "ng-container", 6);
            i0.ɵɵelementEnd()();
        } if (rf & 2) {
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate2("", ctx.months[ctx.monthIndex], " ", ctx.year, "");
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("disabled", ctx.zurueckGesperrt);
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("disabled", ctx.weiterGesperrt);
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("ngIf", ctx.showDays);
            i0.ɵɵadvance(1);
            i0.ɵɵproperty("ngIf", ctx.showYears);
            i0.ɵɵadvance(1);
            i0.ɵɵproperty("ngIf", ctx.showMonths);
        } }, styles: ["[_nghost-%COMP%]{height:300px}.mrd-datepicker-container[_ngcontent-%COMP%]{width:275px;min-height:272px;max-height:312px;background:#fff;border-radius:12px;padding:8px;box-shadow:5px 5px 20px -5px #00000052;-webkit-box-shadow:5px 5px 20px -5px rgba(0,0,0,.3215686275)}.mrd-datepicker-container[_ngcontent-%COMP%]   .mrd-datepicker-header[_ngcontent-%COMP%]{display:flex;flex-direction:row;justify-content:space-between;align-items:center}.mrd-datepicker-container[_ngcontent-%COMP%]   .mrd-datepicker-header[_ngcontent-%COMP%]   .mrd-datepicker-header-navigation[_ngcontent-%COMP%]{display:flex;flex-direction:row;align-items:center}.mrd-datepicker-container[_ngcontent-%COMP%]   .mrd-datepicker-content[_ngcontent-%COMP%]{padding:12px}.mrd-datepicker-container[_ngcontent-%COMP%]   .mrd-datepicker-content[_ngcontent-%COMP%]   .mrd-datepicker-weekdays[_ngcontent-%COMP%]{display:flex;flex-direction:row;gap:4px}.mrd-datepicker-container[_ngcontent-%COMP%]   .mrd-datepicker-content[_ngcontent-%COMP%]   .mrd-datepicker-weekdays.wrap[_ngcontent-%COMP%]{flex-wrap:wrap}.mrd-datepicker-container[_ngcontent-%COMP%]   .mrd-datepicker-content[_ngcontent-%COMP%]   .mrd-datepicker-weekdays[_ngcontent-%COMP%]   .mrd-datepicker-weekday[_ngcontent-%COMP%]{width:30px;height:30px;text-align:center;font-weight:700;color:#666;border-radius:50%}.mrd-datepicker-container[_ngcontent-%COMP%]   .mrd-datepicker-content[_ngcontent-%COMP%]   .mrd-datepicker-weekdays[_ngcontent-%COMP%]   .mrd-datepicker-weekday.today[_ngcontent-%COMP%]{border:1px solid #000}.mrd-datepicker-container[_ngcontent-%COMP%]   .mrd-datepicker-content[_ngcontent-%COMP%]   .mrd-datepicker-weekdays[_ngcontent-%COMP%]   .mrd-datepicker-weekday.betweenRange[_ngcontent-%COMP%]{background:#69b02288}.mrd-datepicker-container[_ngcontent-%COMP%]   .mrd-datepicker-content[_ngcontent-%COMP%]   .mrd-datepicker-weekdays[_ngcontent-%COMP%]   .mrd-datepicker-weekday.rangeHover[_ngcontent-%COMP%]{border:1px dotted #666}.mrd-datepicker-container[_ngcontent-%COMP%]   .mrd-datepicker-content[_ngcontent-%COMP%]   .mrd-datepicker-weekdays[_ngcontent-%COMP%]   .mrd-datepicker-weekday.rangeHover.rangeHoverBetween[_ngcontent-%COMP%]{border-radius:0}.mrd-datepicker-container[_ngcontent-%COMP%]   .mrd-datepicker-content[_ngcontent-%COMP%]   .mrd-datepicker-weekdays[_ngcontent-%COMP%]   .mrd-datepicker-weekday.selected[_ngcontent-%COMP%], .mrd-datepicker-container[_ngcontent-%COMP%]   .mrd-datepicker-content[_ngcontent-%COMP%]   .mrd-datepicker-weekdays[_ngcontent-%COMP%]   .mrd-datepicker-weekday.rangeSelected[_ngcontent-%COMP%]{background:#68b022}.mrd-datepicker-container[_ngcontent-%COMP%]   .mrd-datepicker-content[_ngcontent-%COMP%]   .mrd-datepicker-weekdays[_ngcontent-%COMP%]     .mrd-datepicker-weekday.selected .mrd-button-text-content, .mrd-datepicker-container[_ngcontent-%COMP%]   .mrd-datepicker-content[_ngcontent-%COMP%]   .mrd-datepicker-weekdays[_ngcontent-%COMP%]     .mrd-datepicker-weekday.rangeSelected .mrd-button-text-content, .mrd-datepicker-container[_ngcontent-%COMP%]   .mrd-datepicker-content[_ngcontent-%COMP%]   .mrd-datepicker-weekdays[_ngcontent-%COMP%]     .mrd-datepicker-weekday.betweenRange .mrd-button-text-content{color:#fff}.mrd-datepicker-container[_ngcontent-%COMP%]   .mrd-datepicker-content[_ngcontent-%COMP%]   .mrd-datepicker-years[_ngcontent-%COMP%], .mrd-datepicker-container[_ngcontent-%COMP%]   .mrd-datepicker-content[_ngcontent-%COMP%]   .mrd-datepicker-months[_ngcontent-%COMP%]{display:flex;flex-direction:row;flex-wrap:wrap;justify-content:space-between;gap:8px}.mrd-datepicker-container[_ngcontent-%COMP%]   .mrd-datepicker-content[_ngcontent-%COMP%]   .mrd-datepicker-months[_ngcontent-%COMP%]   mrd-button[_ngcontent-%COMP%]{width:105px}.mrd-datepicker-container[_ngcontent-%COMP%]   .mrd-datepicker-content[_ngcontent-%COMP%]     .mrd-datepicker-years .selected .mrd-button-container, .mrd-datepicker-container[_ngcontent-%COMP%]   .mrd-datepicker-content[_ngcontent-%COMP%]     .mrd-datepicker-months .selected .mrd-button-container{border-color:#68b022;border-width:2px}"], changeDetection: 0 });
}
(function () { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(MrdDatepickerComponent, [{
        type: Component,
        args: [{ selector: 'mrd-datepicker', changeDetection: ChangeDetectionStrategy.OnPush, template: "<div class=\"mrd-datepicker-container\">\n    <div class=\"mrd-datepicker-header\">\n        <mrd-button (click)=\"changeView()\">{{months[monthIndex]}} {{year}}</mrd-button>\n        <div class=\"mrd-datepicker-header-navigation\">\n            <mrd-button icon-button [disabled]=\"zurueckGesperrt\" (click)=\"previous()\"><</mrd-button>\n            <mrd-button icon-button [disabled]=\"weiterGesperrt\" (click)=\"next()\">></mrd-button>\n        </div>\n    </div>\n    <div class=\"mrd-datepicker-content\">\n        <ng-container *ngIf=\"showDays\">\n            <div class=\"mrd-datepicker-weekdays\">\n                <div class=\"mrd-datepicker-weekday\">Mo</div>\n                <div class=\"mrd-datepicker-weekday\">Di</div>\n                <div class=\"mrd-datepicker-weekday\">Mi</div>\n                <div class=\"mrd-datepicker-weekday\">Do</div>\n                <div class=\"mrd-datepicker-weekday\">Fr</div>\n                <div class=\"mrd-datepicker-weekday\">Sa</div>\n                <div class=\"mrd-datepicker-weekday\">So</div>\n            </div>\n            <div class=\"mrd-datepicker-weekdays wrap\">\n                <div class=\"mrd-datepicker-weekday\" *ngFor=\"let p of placeholder\"></div>\n                <ng-container *ngIf=\"!range\">\n                    <mrd-button icon-button fullIcon diameter=\"2em\" [class]=\"{'today': d.isToday && !d.isSelected.value, 'selected': d.isSelected.value}\"\n                        class=\"mrd-datepicker-weekday\" *ngFor=\"let d of days\" [disabled]=\"d.isDisabled.value\" (click)=\"dateSelected(d)\">\n                        {{d.day}}\n                    </mrd-button>\n                </ng-container>\n                <ng-container *ngIf=\"range\">\n                    <mrd-button icon-button fullIcon diameter=\"2em\" \n                    [class.today]=\"d.isToday && !d.isSelected.value\" \n                    [class.selected]=\"d.isSelected.value\" \n                    [class.rangeSelected]=\"d.rangeSelected.value\"\n                    [class.betweenRange]=\"d.betweenRange.value\"\n                    [class.rangeHover]=\"d.rangeHover.value\"\n                    [class.rangeHoverBetween]=\"d.rangeHoverBetween.value\"\n                        class=\"mrd-datepicker-weekday\" *ngFor=\"let d of days; trackBy: trackById\" [disabled]=\"d.isDisabled.value\" (click)=\"dateSelected(d)\"\n                        [mrdDateRangeIndicator]=\"d\" [startDate]=\"startDate\" [endDate]=\"endDate\" [hoverEndDate]=\"endHoverDate\" (isHovering)=\"endHoverDate = $event\">\n                        {{d.day}}\n                    </mrd-button>\n                </ng-container>\n            </div>\n        </ng-container>\n        <ng-container *ngIf=\"showYears\">\n            <div class=\"mrd-datepicker-years\">\n                <mrd-button outline-button diameter=\"2em\" [class]=\"{'selected': y === year}\" *ngFor=\"let y of yearRange;\" [disabled]=\"jahrGesperrt(y)\"\n                    (click)=\"yearSelected(y)\">\n                    {{y}}\n                </mrd-button>\n            </div>\n        </ng-container>\n        <ng-container *ngIf=\"showMonths\">\n            <div class=\"mrd-datepicker-months\">\n                <mrd-button outline-button diameter=\"2em\" [class]=\"{'selected': i === monthIndex}\" *ngFor=\"let m of fullMonths; let i = index\" [disabled]=\"monatGesperrt(i)\"\n                    (click)=\"monthSelected(i)\">\n                    {{m}}\n                </mrd-button>\n            </div>\n        </ng-container>\n    </div>\n</div>", styles: [":host{height:300px}.mrd-datepicker-container{width:275px;min-height:272px;max-height:312px;background:#fff;border-radius:12px;padding:8px;box-shadow:5px 5px 20px -5px #00000052;-webkit-box-shadow:5px 5px 20px -5px rgba(0,0,0,.3215686275)}.mrd-datepicker-container .mrd-datepicker-header{display:flex;flex-direction:row;justify-content:space-between;align-items:center}.mrd-datepicker-container .mrd-datepicker-header .mrd-datepicker-header-navigation{display:flex;flex-direction:row;align-items:center}.mrd-datepicker-container .mrd-datepicker-content{padding:12px}.mrd-datepicker-container .mrd-datepicker-content .mrd-datepicker-weekdays{display:flex;flex-direction:row;gap:4px}.mrd-datepicker-container .mrd-datepicker-content .mrd-datepicker-weekdays.wrap{flex-wrap:wrap}.mrd-datepicker-container .mrd-datepicker-content .mrd-datepicker-weekdays .mrd-datepicker-weekday{width:30px;height:30px;text-align:center;font-weight:700;color:#666;border-radius:50%}.mrd-datepicker-container .mrd-datepicker-content .mrd-datepicker-weekdays .mrd-datepicker-weekday.today{border:1px solid #000}.mrd-datepicker-container .mrd-datepicker-content .mrd-datepicker-weekdays .mrd-datepicker-weekday.betweenRange{background:#69b02288}.mrd-datepicker-container .mrd-datepicker-content .mrd-datepicker-weekdays .mrd-datepicker-weekday.rangeHover{border:1px dotted #666}.mrd-datepicker-container .mrd-datepicker-content .mrd-datepicker-weekdays .mrd-datepicker-weekday.rangeHover.rangeHoverBetween{border-radius:0}.mrd-datepicker-container .mrd-datepicker-content .mrd-datepicker-weekdays .mrd-datepicker-weekday.selected,.mrd-datepicker-container .mrd-datepicker-content .mrd-datepicker-weekdays .mrd-datepicker-weekday.rangeSelected{background:#68b022}.mrd-datepicker-container .mrd-datepicker-content .mrd-datepicker-weekdays ::ng-deep .mrd-datepicker-weekday.selected .mrd-button-text-content,.mrd-datepicker-container .mrd-datepicker-content .mrd-datepicker-weekdays ::ng-deep .mrd-datepicker-weekday.rangeSelected .mrd-button-text-content,.mrd-datepicker-container .mrd-datepicker-content .mrd-datepicker-weekdays ::ng-deep .mrd-datepicker-weekday.betweenRange .mrd-button-text-content{color:#fff}.mrd-datepicker-container .mrd-datepicker-content .mrd-datepicker-years,.mrd-datepicker-container .mrd-datepicker-content .mrd-datepicker-months{display:flex;flex-direction:row;flex-wrap:wrap;justify-content:space-between;gap:8px}.mrd-datepicker-container .mrd-datepicker-content .mrd-datepicker-months mrd-button{width:105px}.mrd-datepicker-container .mrd-datepicker-content ::ng-deep .mrd-datepicker-years .selected .mrd-button-container,.mrd-datepicker-container .mrd-datepicker-content ::ng-deep .mrd-datepicker-months .selected .mrd-button-container{border-color:#68b022;border-width:2px}\n"] }]
    }], function () { return [{ type: i0.ChangeDetectorRef }]; }, { date: [{
            type: Input
        }], range: [{
            type: Input,
            args: [{ transform: booleanAttribute, alias: 'range-picker' }]
        }], startDate: [{
            type: Input
        }], endDate: [{
            type: Input
        }], min: [{
            type: Input
        }], max: [{
            type: Input
        }], startView: [{
            type: Input
        }], dateChanged: [{
            type: Output
        }], dateRangeChanged: [{
            type: Output
        }] }); })();
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibXJkLWRhdGVwaWNrZXIuY29tcG9uZW50LmpzIiwic291cmNlUm9vdCI6IiIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vcHJvamVjdHMvbXJkLWNvcmUtdWkvc3JjL2xpYi9tb2R1bGVzL21yZC1mb3JtLWZpZWxkL2NvbXBvbmVudHMvbXJkLWRhdGVwaWNrZXIvbXJkLWRhdGVwaWNrZXIuY29tcG9uZW50LnRzIiwiLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vcHJvamVjdHMvbXJkLWNvcmUtdWkvc3JjL2xpYi9tb2R1bGVzL21yZC1mb3JtLWZpZWxkL2NvbXBvbmVudHMvbXJkLWRhdGVwaWNrZXIvbXJkLWRhdGVwaWNrZXIuY29tcG9uZW50Lmh0bWwiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUEsT0FBTyxFQUFFLGdCQUFnQixFQUFFLHVCQUF1QixFQUFxQixTQUFTLEVBQUUsWUFBWSxFQUFFLEtBQUssRUFBVSxNQUFNLEVBQUUsTUFBTSxlQUFlLENBQUM7QUFDN0ksT0FBTyxNQUFNLEVBQUUsRUFBRSxRQUFRLEVBQVUsTUFBTSxRQUFRLENBQUM7QUFDbEQsT0FBTyxFQUFFLGVBQWUsRUFBRSxJQUFJLEVBQUUsTUFBTSxVQUFVLENBQUM7QUFDakQsT0FBTyxFQUFFLFlBQVksRUFBRSxNQUFNLG9DQUFvQyxDQUFDOzs7SUNpQmxELHlCQUF3RTs7Ozs7SUFFcEUsc0NBQ29IO0lBQTFCLHdRQUFTLGVBQUEseUJBQWUsQ0FBQSxJQUFDO0lBQy9HLFlBQ0o7SUFBQSxpQkFBYTs7O0lBSG1DLHdHQUFxRjtJQUMzRSxnREFBK0I7SUFDckYsZUFDSjtJQURJLHlDQUNKOzs7SUFKSiw2QkFBNkI7SUFDekIsc0hBR2E7SUFDakIsMEJBQWU7OztJQUhzQyxlQUFPO0lBQVAscUNBQU87Ozs7SUFLeEQsc0NBUStJO0lBRGpDLDBRQUFTLGVBQUEsMkJBQWUsQ0FBQSxJQUFDLHFRQUFBO0lBRW5JLFlBQ0o7SUFBQSxpQkFBYTs7OztJQVRiLGlFQUFnRCxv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QUNFLGdCQUFnQixtQkFHVCx1QkFBdUIsQ0FBQyxNQUFNO29FQUl0QyxJQUFJO2tCQUFaLEtBQUs7WUFDdUQsS0FBSztrQkFBakUsS0FBSzttQkFBQyxFQUFDLFNBQVMsRUFBRSxnQkFBZ0IsRUFBRSxLQUFLLEVBQUUsY0FBYyxFQUFDO1lBQ2xELFNBQVM7a0JBQWpCLEtBQUs7WUFDRyxPQUFPO2tCQUFmLEtBQUs7WUFHTyxHQUFHO2tCQUFmLEtBQUs7WUFVTyxHQUFHO2tCQUFmLEtBQUs7WUFVRyxTQUFTO2tCQUFqQixLQUFLO1lBRUksV0FBVztrQkFBcEIsTUFBTTtZQUNHLGdCQUFnQjtrQkFBekIsTUFBTSIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7IGJvb2xlYW5BdHRyaWJ1dGUsIENoYW5nZURldGVjdGlvblN0cmF0ZWd5LCBDaGFuZ2VEZXRlY3RvclJlZiwgQ29tcG9uZW50LCBFdmVudEVtaXR0ZXIsIElucHV0LCBPbkluaXQsIE91dHB1dCB9IGZyb20gJ0Bhbmd1bGFyL2NvcmUnO1xuaW1wb3J0IG1vbWVudCwgeyBpc01vbWVudCwgTW9tZW50IH0gZnJvbSAnbW9tZW50JztcbmltcG9ydCB7IE9ic2VydmFibGVWYWx1ZSwgVXRpbCB9IGZyb20gJ21yZC1jb3JlJztcbmltcG9ydCB7IE1yZERhdHVtVXRpbCB9IGZyb20gJy4uLy4uLy4uLy4uL2NvbW1vbi91dGlsL2RhdHVtLnV0aWwnO1xuXG5AQ29tcG9uZW50KHtcbiAgc2VsZWN0b3I6ICdtcmQtZGF0ZXBpY2tlcicsXG4gIHRlbXBsYXRlVXJsOiAnLi9tcmQtZGF0ZXBpY2tlci5jb21wb25lbnQuaHRtbCcsXG4gIHN0eWxlVXJsczogWycuL21yZC1kYXRlcGlja2VyLmNvbXBvbmVudC5zY3NzJ10sXG4gIGNoYW5nZURldGVjdGlvbjogQ2hhbmdlRGV0ZWN0aW9uU3RyYXRlZ3kuT25QdXNoXG59KVxuZXhwb3J0IGNsYXNzIE1yZERhdGVwaWNrZXJDb21wb25lbnQgaW1wbGVtZW50cyBPbkluaXQge1xuXG4gIEBJbnB1dCgpIGRhdGU6IHN0cmluZyB8IE1vbWVudCB8IG51bGwgPSBudWxsO1xuICBASW5wdXQoe3RyYW5zZm9ybTogYm9vbGVhbkF0dHJpYnV0ZSwgYWxpYXM6ICdyYW5nZS1waWNrZXInfSkgcmFuZ2U6IGJvb2xlYW4gPSBmYWxzZTtcbiAgQElucHV0KCkgc3RhcnREYXRlOiBNb21lbnQgfCBudWxsID0gbnVsbDtcbiAgQElucHV0KCkgZW5kRGF0ZTogTW9tZW50IHwgbnVsbCA9IG51bGw7XG5cbiAgLyoqIEZydWVoZXN0ZXMgd2FlaGxiYXJlcyBEYXR1bTogTW9tZW50LCBEYXRlIG9kZXIgVGV4dCAoXCIwMS4wMS4yMDAwXCIsIFwiMjAwMC0wMS0wMVwiKSAqL1xuICBASW5wdXQoKSBzZXQgbWluKHdlcnQ6IE1yZERhdHVtc2dyZW56ZSkge1xuICAgIHRoaXMuX21pbiA9IE1yZERhdHVtVXRpbC5ncmVuemUod2VydCk7XG4gICAgdGhpcy5zcGVycmVuQWt0dWFsaXNpZXJlbigpO1xuICB9XG4gIGdldCBtaW4oKTogTW9tZW50IHwgbnVsbCB7XG4gICAgcmV0dXJuIHRoaXMuX21pbjtcbiAgfVxuICBwcml2YXRlIF9taW46IE1vbWVudCB8IG51bGwgPSBudWxsO1xuXG4gIC8qKiBTcGFldGVzdGVzIHdhZWhsYmFyZXMgRGF0dW06IE1vbWVudCwgRGF0ZSBvZGVyIFRleHQgKFwiMzEuMTIuMjAzMFwiLCBcIjIwMzAtMTItMzFcIikgKi9cbiAgQElucHV0KCkgc2V0IG1heCh3ZXJ0OiBNcmREYXR1bXNncmVuemUpIHtcbiAgICB0aGlzLl9tYXggPSBNcmREYXR1bVV0aWwuZ3JlbnplKHdlcnQpO1xuICAgIHRoaXMuc3BlcnJlbkFrdHVhbGlzaWVyZW4oKTtcbiAgfVxuICBnZXQgbWF4KCk6IE1vbWVudCB8IG51bGwge1xuICAgIHJldHVybiB0aGlzLl9tYXg7XG4gIH1cbiAgcHJpdmF0ZSBfbWF4OiBNb21lbnQgfCBudWxsID0gbnVsbDtcblxuICAvKiogQW5zaWNodCBiZWltIE9lZmZuZW46IFRhZ2UgKGBtb250aGApLCBNb25hdGUgZWluZXMgSmFocmVzIChgeWVhcmApIG9kZXIgSmFocmUgKGBtdWx0aS15ZWFyYCwgei4gQi4gZnVlcnMgR2VidXJ0c2RhdHVtKSAqL1xuICBASW5wdXQoKSBzdGFydFZpZXc6IE1yZERhdGVwaWNrZXJBbnNpY2h0ID0gJ21vbnRoJztcblxuICBAT3V0cHV0KCkgZGF0ZUNoYW5nZWQgPSBuZXcgRXZlbnRFbWl0dGVyPE1vbWVudD4oKTtcbiAgQE91dHB1dCgpIGRhdGVSYW5nZUNoYW5nZWQgPSBuZXcgRXZlbnRFbWl0dGVyPHsgc3RhcnQ6IE1vbWVudCB8IG51bGwsIGVuZDogTW9tZW50IHwgbnVsbCB9PigpO1xuXG4gIHB1YmxpYyBwbGFjZWhvbGRlcjogc3RyaW5nW10gPSBbXTtcbiAgcHVibGljIGRheXM6IERheVtdID0gW107XG5cbiAgcHVibGljIGVuZEhvdmVyRGF0ZTogTW9tZW50IHwgbnVsbCA9IG51bGw7XG4gIFxuICBwdWJsaWMgbW9udGhJbmRleDogbnVtYmVyID0gMDtcbiAgcHVibGljIG1vbnRoczogc3RyaW5nW10gPSBbJ0pBTicsICdGRUInLCAnTcOEUicsICdBUFInLCAnTUFJJywgJ0pVTicsICdKVUwnLCAnQVVHJywgJ1NFUCcsICdPS1QnLCAnTk9WJywgJ0RFWiddO1xuICBwdWJsaWMgZnVsbE1vbnRoczogc3RyaW5nW10gPSBbJ0phbnVhcicsICdGZWJydWFyJywgJ03DpHJ6JywgJ0FwcmlsJywgJ01haScsICdKdW5pJywgJ0p1bGknLCAnQXVndXN0JywgJ1NlcHRlbWJlcicsICdPa3RvYmVyJywgJ05vdmVtYmVyJywgJ0RlemVtYmVyJ107XG4gIHB1YmxpYyB5ZWFyOiBudW1iZXIgPSAwO1xuICBwdWJsaWMgeWVhclJhbmdlOiBudW1iZXJbXSA9IFtdO1xuXG4gIHB1YmxpYyBzaG93RGF5czogYm9vbGVhbiA9IHRydWU7XG4gIHB1YmxpYyBzaG93TW9udGhzOiBib29sZWFuID0gZmFsc2U7XG4gIHB1YmxpYyBzaG93WWVhcnM6IGJvb2xlYW4gPSBmYWxzZTtcblxuICBwcml2YXRlIHRvZGF5OiBNb21lbnQgPSBtb21lbnQoKS51dGModHJ1ZSk7XG4gIHByaXZhdGUgY2FsZW5kYXJEYXRlOiBNb21lbnQgPSBtb21lbnQoKS51dGModHJ1ZSk7XG4gIFxuICBjb25zdHJ1Y3RvcihcbiAgICBwcml2YXRlIGNkcjogQ2hhbmdlRGV0ZWN0b3JSZWZcbiAgKSB7fVxuXG4gIC8vIEluIG5nT25Jbml0IHN0YXR0IG5nQWZ0ZXJWaWV3SW5pdDogS2FsZW5kZXIgdW5kIEphaHJlIHN0ZWhlbiBiZWltIGVyc3RlbiBSZW5kZXJuIGZlc3QgKHNvbnN0IE5HMDEwMCBhdXNzZXJoYWxiIGRlcyBPdmVybGF5cylcbiAgbmdPbkluaXQoKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLnJhbmdlKSB7XG4gICAgICB0aGlzLmRhdGUgPSB0aGlzLmNoZWNrRGF0ZSh0aGlzLmRhdGUpO1xuXG4gICAgICBpZiAoVXRpbC5pc0RlZmluZWQodGhpcy5kYXRlKSAmJiB0aGlzLmRhdGUuaXNWYWxpZCgpKSB7XG4gICAgICAgIHRoaXMuY2FsZW5kYXJEYXRlID0gdGhpcy5kYXRlLmNsb25lKCkudXRjKHRydWUpO1xuICAgICAgfVxuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLnN0YXJ0RGF0ZSA9IHRoaXMuY2hlY2tEYXRlKHRoaXMuc3RhcnREYXRlKTtcbiAgICAgIHRoaXMuZW5kRGF0ZSA9IHRoaXMuY2hlY2tEYXRlKHRoaXMuZW5kRGF0ZSk7XG5cbiAgICAgIGlmIChVdGlsLmlzRGVmaW5lZCh0aGlzLnN0YXJ0RGF0ZSkgJiYgdGhpcy5zdGFydERhdGUuaXNWYWxpZCgpKSB7XG4gICAgICAgIHRoaXMuY2FsZW5kYXJEYXRlID0gdGhpcy5zdGFydERhdGUuY2xvbmUoKS51dGModHJ1ZSk7XG4gICAgICB9IGVsc2UgaWYgKFV0aWwuaXNEZWZpbmVkKHRoaXMuZW5kRGF0ZSkgJiYgdGhpcy5lbmREYXRlLmlzVmFsaWQoKSkge1xuICAgICAgICB0aGlzLmNhbGVuZGFyRGF0ZSA9IHRoaXMuZW5kRGF0ZS5jbG9uZSgpLnV0Yyh0cnVlKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBPaG5lIERhdHVtIG9lZmZuZXQgZGVyIEthbGVuZGVyIGJlaSBoZXV0ZTsgbGllZ3QgaGV1dGUgYXVzc2VyaGFsYiBkZXIgR3JlbnplbiwgYW4gZGVyIG5hZWNoc3RlbiBHcmVuemVcbiAgICBjb25zdCBvaG5lRGF0dW06IGJvb2xlYW4gPSB0aGlzLnJhbmdlID8gIVV0aWwuaXNEZWZpbmVkKHRoaXMuc3RhcnREYXRlKSAmJiAhVXRpbC5pc0RlZmluZWQodGhpcy5lbmREYXRlKSA6ICFVdGlsLmlzRGVmaW5lZCh0aGlzLmRhdGUpO1xuICAgIGlmIChvaG5lRGF0dW0pIHtcbiAgICAgIGlmIChVdGlsLmlzRGVmaW5lZCh0aGlzLl9taW4pICYmIHRoaXMuY2FsZW5kYXJEYXRlLmlzQmVmb3JlKHRoaXMuX21pbiwgJ2RheScpKSB7XG4gICAgICAgIHRoaXMuY2FsZW5kYXJEYXRlID0gdGhpcy5fbWluLmNsb25lKCk7XG4gICAgICB9IGVsc2UgaWYgKFV0aWwuaXNEZWZpbmVkKHRoaXMuX21heCkgJiYgdGhpcy5jYWxlbmRhckRhdGUuaXNBZnRlcih0aGlzLl9tYXgsICdkYXknKSkge1xuICAgICAgICB0aGlzLmNhbGVuZGFyRGF0ZSA9IHRoaXMuX21heC5jbG9uZSgpO1xuICAgICAgfVxuICAgIH1cblxuICAgIHRoaXMuaW5pdENhbGVuZGFyKHRoaXMuY2FsZW5kYXJEYXRlLnN0YXJ0T2YoJ21vbnRoJykpO1xuXG4gICAgdGhpcy5pbml0WWVhclJhbmdlKCk7XG5cbiAgICB0aGlzLnNob3dEYXlzID0gdGhpcy5zdGFydFZpZXcgPT09ICdtb250aCc7XG4gICAgdGhpcy5zaG93TW9udGhzID0gdGhpcy5zdGFydFZpZXcgPT09ICd5ZWFyJztcbiAgICB0aGlzLnNob3dZZWFycyA9IHRoaXMuc3RhcnRWaWV3ID09PSAnbXVsdGkteWVhcic7XG5cbiAgICB0aGlzLmNkci5tYXJrRm9yQ2hlY2soKTtcbiAgfVxuXG4gIHByaXZhdGUgY2hlY2tEYXRlKGRhdGVWYWx1ZTogc3RyaW5nfE1vbWVudHxudWxsKTogTW9tZW50fG51bGwge1xuICAgIGlmICghVXRpbC5pc0RlZmluZWQoZGF0ZVZhbHVlKSkge1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICAgIGlmICghaXNNb21lbnQoZGF0ZVZhbHVlKSkge1xuICAgICAgZGF0ZVZhbHVlID0gbW9tZW50KGRhdGVWYWx1ZSwgJ0RELk1NLllZWVknKS51dGModHJ1ZSk7XG4gICAgfSBlbHNlIGlmICghZGF0ZVZhbHVlLmlzVmFsaWQoKSkge1xuICAgICAgZGF0ZVZhbHVlID0gbW9tZW50KCkudXRjKHRydWUpO1xuICAgIH1cbiAgICByZXR1cm4gZGF0ZVZhbHVlO1xuICB9XG5cbiAgLyoqIEphaHJlc3NlaXRlIG1pdCBkZW0gSmFociwgYmVpIGRlbSBkZXIgS2FsZW5kZXIgc3RlaHQgKERhdHVtLCBzb25zdCBoZXV0ZSBiencuIGRpZSBuYWVjaHN0ZSBHcmVuemUpICovXG4gIHByaXZhdGUgaW5pdFllYXJSYW5nZSgpOiB2b2lkIHtcbiAgICBsZXQgdG9kYXlZZWFyID0gdGhpcy50b2RheS55ZWFyKCk7XG4gICAgdGhpcy55ZWFyUmFuZ2UgPSBBcnJheS5mcm9tKHsgbGVuZ3RoOiAxNSB9LCAoXywgaSkgPT4gdG9kYXlZZWFyIC0gNyArIGkpO1xuXG4gICAgbGV0IGNhbGVuZGFyWWVhciA9IHRoaXMuY2FsZW5kYXJEYXRlLnllYXIoKTtcbiAgICB3aGlsZSAoY2FsZW5kYXJZZWFyIDwgdGhpcy55ZWFyUmFuZ2VbMF0pIHtcbiAgICAgIHRoaXMueWVhclJhbmdlID0gdGhpcy55ZWFyUmFuZ2UubWFwKHkgPT4geSAtIDE1KTtcbiAgICB9XG4gICAgd2hpbGUgKGNhbGVuZGFyWWVhciA+IHRoaXMueWVhclJhbmdlW3RoaXMueWVhclJhbmdlLmxlbmd0aCAtIDFdKSB7XG4gICAgICB0aGlzLnllYXJSYW5nZSA9IHRoaXMueWVhclJhbmdlLm1hcCh5ID0+IHkgKyAxNSk7XG4gICAgfVxuICAgIHRoaXMuY2RyLm1hcmtGb3JDaGVjaygpO1xuICB9XG5cbiAgcHJpdmF0ZSB0YWdHZXNwZXJydCh0YWc6IE1vbWVudCk6IGJvb2xlYW4ge1xuICAgIHJldHVybiAoVXRpbC5pc0RlZmluZWQodGhpcy5fbWluKSAmJiB0YWcuaXNCZWZvcmUodGhpcy5fbWluLCAnZGF5JykpIHx8IChVdGlsLmlzRGVmaW5lZCh0aGlzLl9tYXgpICYmIHRhZy5pc0FmdGVyKHRoaXMuX21heCwgJ2RheScpKTtcbiAgfVxuXG4gIC8qKiBNb25hdCBpbSBhbmdlemVpZ3RlbiBKYWhyLCBkZXIga2VpbmVuIHdhZWhsYmFyZW4gVGFnIGVudGhhZWx0ICovXG4gIHB1YmxpYyBtb25hdEdlc3BlcnJ0KG1vbmF0OiBudW1iZXIpOiBib29sZWFuIHtcbiAgICBjb25zdCBiZWdpbm46IE1vbWVudCA9IG1vbWVudC51dGMoW3RoaXMueWVhciwgbW9uYXQsIDFdKTtcbiAgICBjb25zdCBlbmRlOiBNb21lbnQgPSBiZWdpbm4uY2xvbmUoKS5lbmRPZignbW9udGgnKTtcbiAgICByZXR1cm4gKFV0aWwuaXNEZWZpbmVkKHRoaXMuX21pbikgJiYgZW5kZS5pc0JlZm9yZSh0aGlzLl9taW4sICdkYXknKSkgfHwgKFV0aWwuaXNEZWZpbmVkKHRoaXMuX21heCkgJiYgYmVnaW5uLmlzQWZ0ZXIodGhpcy5fbWF4LCAnZGF5JykpO1xuICB9XG5cbiAgcHVibGljIGphaHJHZXNwZXJydChqYWhyOiBudW1iZXIpOiBib29sZWFuIHtcbiAgICByZXR1cm4gKFV0aWwuaXNEZWZpbmVkKHRoaXMuX21pbikgJiYgamFociA8IHRoaXMuX21pbi55ZWFyKCkpIHx8IChVdGlsLmlzRGVmaW5lZCh0aGlzLl9tYXgpICYmIGphaHIgPiB0aGlzLl9tYXgueWVhcigpKTtcbiAgfVxuXG4gIC8qKiBadXJ1ZWNrIGZ1ZWhydCBudXIgZG9ydGhpbiwgd28gbm9jaCBldHdhcyB3YWVobGJhciBpc3QgKi9cbiAgcHVibGljIGdldCB6dXJ1ZWNrR2VzcGVycnQoKTogYm9vbGVhbiB7XG4gICAgaWYgKHRoaXMuc2hvd1llYXJzKSB7XG4gICAgICByZXR1cm4gdGhpcy5qYWhyR2VzcGVycnQodGhpcy55ZWFyUmFuZ2VbMF0gLSAxKTtcbiAgICB9XG4gICAgaWYgKHRoaXMuc2hvd01vbnRocykge1xuICAgICAgcmV0dXJuIHRoaXMuamFockdlc3BlcnJ0KHRoaXMueWVhciAtIDEpO1xuICAgIH1cbiAgICByZXR1cm4gVXRpbC5pc0RlZmluZWQodGhpcy5fbWluKSAmJiB0aGlzLmNhbGVuZGFyRGF0ZS5jbG9uZSgpLnN0YXJ0T2YoJ21vbnRoJykuaXNTYW1lT3JCZWZvcmUodGhpcy5fbWluLCAnZGF5Jyk7XG4gIH1cblxuICBwdWJsaWMgZ2V0IHdlaXRlckdlc3BlcnJ0KCk6IGJvb2xlYW4ge1xuICAgIGlmICh0aGlzLnNob3dZZWFycykge1xuICAgICAgcmV0dXJuIHRoaXMuamFockdlc3BlcnJ0KHRoaXMueWVhclJhbmdlW3RoaXMueWVhclJhbmdlLmxlbmd0aCAtIDFdICsgMSk7XG4gICAgfVxuICAgIGlmICh0aGlzLnNob3dNb250aHMpIHtcbiAgICAgIHJldHVybiB0aGlzLmphaHJHZXNwZXJydCh0aGlzLnllYXIgKyAxKTtcbiAgICB9XG4gICAgcmV0dXJuIFV0aWwuaXNEZWZpbmVkKHRoaXMuX21heCkgJiYgdGhpcy5jYWxlbmRhckRhdGUuY2xvbmUoKS5lbmRPZignbW9udGgnKS5pc1NhbWVPckFmdGVyKHRoaXMuX21heCwgJ2RheScpO1xuICB9XG5cbiAgLyoqIEdyZW56ZW4ga29lbm5lbiBzaWNoIG5hY2ggZGVtIE9lZmZuZW4gYWVuZGVybjsgZGllIGFuZ2V6ZWlndGVuIFRhZ2UgZm9sZ2VuIGlobmVuICovXG4gIHByaXZhdGUgc3BlcnJlbkFrdHVhbGlzaWVyZW4oKTogdm9pZCB7XG4gICAgdGhpcy5kYXlzLmZvckVhY2goKHRhZzogRGF5KSA9PiB0YWcuaXNEaXNhYmxlZC52YWx1ZSA9IHRoaXMudGFnR2VzcGVycnQodGFnLmRhdGUpKTtcbiAgICB0aGlzLmNkci5tYXJrRm9yQ2hlY2soKTtcbiAgfVxuXG4gIHByaXZhdGUgaW5pdENhbGVuZGFyKHN0YXJ0T2ZNb250aDogTW9tZW50KTogdm9pZCB7XG4gICAgbGV0IHN0YXJ0RGF5T2ZXZWVrID0gKHN0YXJ0T2ZNb250aC5jbG9uZSgpLndlZWtkYXkoKSArIDYpICUgNzsgLy8gQWRqdXN0IHRvIHN0YXJ0IG9uIE1vbmRheTtcbiAgICBsZXQgbW9udGhEYXlzID0gc3RhcnRPZk1vbnRoLmNsb25lKCkuZGF5c0luTW9udGgoKTtcblxuICAgIHRoaXMubW9udGhJbmRleCA9IHN0YXJ0T2ZNb250aC5jbG9uZSgpLm1vbnRoKCk7XG4gICAgdGhpcy55ZWFyID0gc3RhcnRPZk1vbnRoLmNsb25lKCkueWVhcigpO1xuXG4gICAgdGhpcy5kYXlzID0gW107XG4gICAgdGhpcy5wbGFjZWhvbGRlciA9IFtdO1xuICAgIHRoaXMuY2RyLmRldGVjdENoYW5nZXMoKTtcbiAgICB0aGlzLnBsYWNlaG9sZGVyID0gQXJyYXkuZnJvbSh7IGxlbmd0aDogc3RhcnREYXlPZldlZWsgfSwgKF8sIGkpID0+ICcnKTtcbiAgICBcbiAgICB0aGlzLmRheXMgPSBBcnJheS5mcm9tKHsgbGVuZ3RoOiBtb250aERheXMgfSwgKF8sIGkpID0+IHtcbiAgICAgIGxldCBkYXlNb21lbnQgPSBtb21lbnQoc3RhcnRPZk1vbnRoKS5hZGQoaSwgJ2RheXMnKTtcbiAgICAgIGxldCBkYXkgPSB7XG4gICAgICAgIGRhdGU6IGRheU1vbWVudCxcbiAgICAgICAgZGF5OiBkYXlNb21lbnQuZm9ybWF0KCdEJyksXG4gICAgICAgIGlzVG9kYXk6IGRheU1vbWVudC5pc1NhbWUodGhpcy50b2RheSwgJ2RheScpLFxuICAgICAgICBpc1NlbGVjdGVkOiBuZXcgT2JzZXJ2YWJsZVZhbHVlKHRoaXMuZGF0ZSAmJiBkYXlNb21lbnQuaXNTYW1lKHRoaXMuZGF0ZSwgJ2RheScpKSxcbiAgICAgICAgaXNXZWVrZW5kOiBkYXlNb21lbnQuZGF5KCkgPT09IDAgfHwgZGF5TW9tZW50LmRheSgpID09PSA2LFxuICAgICAgICBpc0Rpc2FibGVkOiBuZXcgT2JzZXJ2YWJsZVZhbHVlKHRoaXMudGFnR2VzcGVycnQoZGF5TW9tZW50KSksXG4gICAgICAgIGJldHdlZW5SYW5nZTogbmV3IE9ic2VydmFibGVWYWx1ZShmYWxzZSksXG4gICAgICAgIHJhbmdlU2VsZWN0ZWQ6IG5ldyBPYnNlcnZhYmxlVmFsdWUoZmFsc2UpLFxuICAgICAgICByYW5nZUhvdmVyOiBuZXcgT2JzZXJ2YWJsZVZhbHVlKGZhbHNlKSxcbiAgICAgICAgcmFuZ2VIb3ZlckJldHdlZW46IG5ldyBPYnNlcnZhYmxlVmFsdWUoZmFsc2UpLFxuICAgICAgICBjaGFuZ2VkOiAoKSA9PiB7XG4gICAgICAgICAgLy8gbGV0IHRlbXBBcnJheSA9IHRoaXMuZGF5cy5zbGljZSgpO1xuICAgICAgICAgIC8vIHRoaXMuZGF5cyA9IFtdO1xuICAgICAgICAgIC8vIHRoaXMuY2RyLmRldGVjdENoYW5nZXMoKTtcbiAgICAgICAgICAvLyB0aGlzLmRheXMgPSB0ZW1wQXJyYXk7XG4gICAgICAgICAgLy8gdGhpcy5kYXlzID0gWy4uLnRoaXMuZGF5c107IC8vIFRyaWdnZXIgY2hhbmdlIGRldGVjdGlvbiBmb3IgdGhlIGRheXMgYXJyYXlcbiAgICAgICAgICAvLyBzZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgICAgICAvLyB0aGlzLnNob3dEYXlzID0gZmFsc2U7XG4gICAgICAgICAgLy8gdGhpcy5jZHIuZGV0ZWN0Q2hhbmdlcygpO1xuICAgICAgICAgIC8vIHRoaXMuc2hvd0RheXMgPSB0cnVlO1xuICAgICAgICAgICAgdGhpcy5jZHIuZGV0ZWN0Q2hhbmdlcygpO1xuICAgICAgICAgICAgdGhpcy5jZHIubWFya0ZvckNoZWNrKCk7IFxuICAgICAgICAgIC8vIH0sMTAwKTtcbiAgICAgICAgICBcbiAgICAgICAgfVxuICAgICAgfTtcbiAgICAgIGRheS5pc1NlbGVjdGVkLmNoYW5nZWQuc3Vic2NyaWJlKCgpID0+IHt0aGlzLmNkci5tYXJrRm9yQ2hlY2soKTsgfSk7XG4gICAgICBkYXkucmFuZ2VTZWxlY3RlZC5jaGFuZ2VkLnN1YnNjcmliZSgoKSA9PiB7dGhpcy5jZHIubWFya0ZvckNoZWNrKCk7IH0pO1xuICAgICAgZGF5LmJldHdlZW5SYW5nZS5jaGFuZ2VkLnN1YnNjcmliZSgoKSA9PiB7dGhpcy5jZHIubWFya0ZvckNoZWNrKCk7IH0pO1xuICAgICAgZGF5LnJhbmdlSG92ZXIuY2hhbmdlZC5zdWJzY3JpYmUoKCkgPT4ge3RoaXMuY2RyLm1hcmtGb3JDaGVjaygpOyB9KTtcbiAgICAgIGRheS5yYW5nZUhvdmVyQmV0d2Vlbi5jaGFuZ2VkLnN1YnNjcmliZSgoKSA9PiB7dGhpcy5jZHIubWFya0ZvckNoZWNrKCk7IH0pO1xuICAgICAgZGF5LmlzRGlzYWJsZWQuY2hhbmdlZC5zdWJzY3JpYmUoKCkgPT4ge3RoaXMuY2RyLm1hcmtGb3JDaGVjaygpOyB9KTtcbiAgICAgIHJldHVybiBkYXk7XG4gICAgfSk7XG4gICAgdGhpcy5jZHIubWFya0ZvckNoZWNrKCk7XG4gIH1cblxuICAvLyBnZXREYXlzKCk6IERheVtdIHtcbiAgLy8gICByZXR1cm4gWy4uLnRoaXMuZGF5c107XG4gIC8vIH1cblxuICB0cmFja0J5SWQoaW5kZXg6IG51bWJlciwgaXRlbTogRGF5KSB7XG4gICAgcmV0dXJuIGl0ZW0uZGF5O1xuICB9XG5cbiAgcHVibGljIGRhdGVTZWxlY3RlZChkYXk6IERheSk6IHZvaWQge1xuICAgIGlmICghdGhpcy5yYW5nZSkge1xuICAgICAgaWYgKCFkYXkuaXNEaXNhYmxlZC52YWx1ZSkge1xuICAgICAgICBsZXQgc2VsZWN0ZWQgPSB0aGlzLmRheXMuZmluZChkID0+IGQuaXNTZWxlY3RlZC52YWx1ZSk7XG4gICAgICAgIGlmIChzZWxlY3RlZCkge1xuICAgICAgICAgIHNlbGVjdGVkLmlzU2VsZWN0ZWQudmFsdWUgPSBmYWxzZTtcbiAgICAgICAgfVxuXG4gICAgICAgIHRoaXMuZGF0ZSA9IGRheS5kYXRlO1xuICAgICAgICBkYXkuaXNTZWxlY3RlZC52YWx1ZSA9IHRydWU7XG4gICAgICAgIHRoaXMuZGF0ZUNoYW5nZWQuZW1pdCh0aGlzLmRhdGUpO1xuICAgICAgfVxuICAgIFxuICAgICAgbGV0IHRlbXBBcnJheSA9IHRoaXMuZGF5cy5zbGljZSgpO1xuICAgICAgdGhpcy5kYXlzID0gW107XG4gICAgICB0aGlzLmNkci5kZXRlY3RDaGFuZ2VzKCk7XG4gICAgICB0aGlzLmRheXMgPSB0ZW1wQXJyYXk7XG4gICAgICB0aGlzLmNkci5tYXJrRm9yQ2hlY2soKTtcbiAgICB9IGVsc2Uge1xuICAgICAgaWYgKCFkYXkuaXNEaXNhYmxlZC52YWx1ZSkge1xuICAgICAgICBpZiAodGhpcy5zdGFydERhdGUgJiYgdGhpcy5lbmREYXRlKSB7XG4gICAgICAgICAgdGhpcy5zdGFydERhdGUgPSBudWxsO1xuICAgICAgICAgIHRoaXMuZW5kRGF0ZSA9IG51bGw7XG4gICAgICAgICAgLy8gdGhpcy5kYXlzLmZvckVhY2goZCA9PiB7XG4gICAgICAgICAgLy8gICBkLmlzU2VsZWN0ZWQgPSBmYWxzZTtcbiAgICAgICAgICAvLyAgIGQucmFuZ2VTZWxlY3RlZCA9IGZhbHNlO1xuICAgICAgICAgIC8vICAgZC5iZXR3ZWVuUmFuZ2UgPSBmYWxzZTtcbiAgICAgICAgICAvLyB9KTtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmICghdGhpcy5zdGFydERhdGUpIHtcbiAgICAgICAgICB0aGlzLnN0YXJ0RGF0ZSA9IGRheS5kYXRlLmNsb25lKCk7XG4gICAgICAgIH0gZWxzZSBpZiAoIXRoaXMuZW5kRGF0ZSAmJiBkYXkuZGF0ZS5pc0FmdGVyKHRoaXMuc3RhcnREYXRlKSkge1xuICAgICAgICAgIHRoaXMuZW5kRGF0ZSA9IGRheS5kYXRlLmNsb25lKCk7XG4gICAgICAgIH0gZWxzZSBpZiAoZGF5LmRhdGUuaXNCZWZvcmUodGhpcy5zdGFydERhdGUpKSB7XG4gICAgICAgICAgdGhpcy5lbmREYXRlID0gdGhpcy5zdGFydERhdGUuY2xvbmUoKTtcbiAgICAgICAgICB0aGlzLnN0YXJ0RGF0ZSA9IGRheS5kYXRlLmNsb25lKCk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgcmV0dXJuOyAvLyBJbnZhbGlkIHNlbGVjdGlvblxuICAgICAgICB9XG5cbiAgICAgICAgLy8gbGV0IHNlbGVjdGVkU3RhcnQgPSB0aGlzLmRheXMuZmluZChkID0+IGQuaXNTZWxlY3RlZCk7XG4gICAgICAgIC8vIGxldCBzZWxlY3RlZEVuZCA9IHRoaXMuZGF5cy5maW5kKGQgPT4gZC5yYW5nZVNlbGVjdGVkKTtcbiAgICAgICAgLy8gaWYgKHNlbGVjdGVkU3RhcnQpIHtcbiAgICAgICAgLy8gICBzZWxlY3RlZFN0YXJ0LmlzU2VsZWN0ZWQgPSBmYWxzZTtcbiAgICAgICAgLy8gfVxuICAgICAgICBcbiAgICAgICAgLy8gaWYgKHNlbGVjdGVkRW5kKSB7XG4gICAgICAgIC8vICAgc2VsZWN0ZWRFbmQucmFuZ2VTZWxlY3RlZCA9IGZhbHNlO1xuICAgICAgICAvLyB9XG5cbiAgICAgICAgLy8gZGF5LmlzU2VsZWN0ZWQgPSB0cnVlO1xuXG4gICAgICAgIHRoaXMuZGF0ZVJhbmdlQ2hhbmdlZC5lbWl0KHsgc3RhcnQ6IHRoaXMuc3RhcnREYXRlLCBlbmQ6IHRoaXMuZW5kRGF0ZSB9KTtcbiAgICAgICAgdGhpcy5jZHIuZGV0ZWN0Q2hhbmdlcygpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyB5ZWFyU2VsZWN0ZWQoeWVhcjogbnVtYmVyKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuamFockdlc3BlcnJ0KHllYXIpKSB7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHRoaXMueWVhciA9IHllYXI7XG4gICAgdGhpcy5zaG93WWVhcnMgPSBmYWxzZTtcbiAgICB0aGlzLnNob3dNb250aHMgPSB0cnVlO1xuICAgIHRoaXMuc2hvd0RheXMgPSBmYWxzZTtcblxuICAgIHRoaXMuY2FsZW5kYXJEYXRlID0gdGhpcy5jYWxlbmRhckRhdGUueWVhcih5ZWFyKTtcbiAgICBcbiAgICB0aGlzLmluaXRDYWxlbmRhcih0aGlzLmNhbGVuZGFyRGF0ZS5zdGFydE9mKCdtb250aCcpKTtcbiAgfVxuXG4gIHB1YmxpYyBtb250aFNlbGVjdGVkKG1vbnRoOiBudW1iZXIpIHtcbiAgICBpZiAodGhpcy5tb25hdEdlc3BlcnJ0KG1vbnRoKSkge1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICB0aGlzLm1vbnRoSW5kZXggPSBtb250aDtcbiAgICB0aGlzLnNob3dZZWFycyA9IGZhbHNlO1xuICAgIHRoaXMuc2hvd01vbnRocyA9IGZhbHNlO1xuICAgIHRoaXMuc2hvd0RheXMgPSB0cnVlO1xuXG4gICAgdGhpcy5jYWxlbmRhckRhdGUgPSB0aGlzLmNhbGVuZGFyRGF0ZS5tb250aChtb250aCk7XG4gICAgXG4gICAgdGhpcy5pbml0Q2FsZW5kYXIodGhpcy5jYWxlbmRhckRhdGUuc3RhcnRPZignbW9udGgnKSk7XG4gIH1cblxuICBwdWJsaWMgY2hhbmdlVmlldygpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zaG93RGF5cykge1xuICAgICAgdGhpcy5zaG93RGF5cyA9IGZhbHNlO1xuICAgICAgdGhpcy5zaG93TW9udGhzID0gZmFsc2U7XG4gICAgICB0aGlzLnNob3dZZWFycyA9IHRydWU7XG4gICAgfSBlbHNlIGlmICh0aGlzLnNob3dNb250aHMpIHtcbiAgICAgIHRoaXMuc2hvd0RheXMgPSB0cnVlO1xuICAgICAgdGhpcy5zaG93TW9udGhzID0gZmFsc2U7XG4gICAgICB0aGlzLnNob3dZZWFycyA9IGZhbHNlO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLnNob3dEYXlzID0gZmFsc2U7XG4gICAgICB0aGlzLnNob3dNb250aHMgPSB0cnVlO1xuICAgICAgdGhpcy5zaG93WWVhcnMgPSBmYWxzZTtcbiAgICB9XG4gICAgdGhpcy5jZHIubWFya0ZvckNoZWNrKCk7XG4gIH1cblxuICBwdWJsaWMgcHJldmlvdXMoKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuenVydWVja0dlc3BlcnJ0KSB7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGlmICh0aGlzLnNob3dEYXlzKSB7XG4gICAgICB0aGlzLmNhbGVuZGFyRGF0ZSA9IHRoaXMuY2FsZW5kYXJEYXRlLnN1YnRyYWN0KDEsICdtb250aCcpO1xuICAgICAgdGhpcy5pbml0Q2FsZW5kYXIodGhpcy5jYWxlbmRhckRhdGUuc3RhcnRPZignbW9udGgnKSk7XG4gICAgfVxuICAgIGlmICh0aGlzLnNob3dNb250aHMpIHtcbiAgICAgIHRoaXMuY2FsZW5kYXJEYXRlID0gdGhpcy5jYWxlbmRhckRhdGUuc3VidHJhY3QoMSwgJ3llYXInKTtcbiAgICAgIHRoaXMuaW5pdENhbGVuZGFyKHRoaXMuY2FsZW5kYXJEYXRlLnN0YXJ0T2YoJ21vbnRoJykpO1xuICAgIH1cbiAgICBpZiAodGhpcy5zaG93WWVhcnMpIHtcbiAgICAgIHRoaXMueWVhclJhbmdlID0gdGhpcy55ZWFyUmFuZ2UubWFwKHkgPT4geSAtIDE1KTtcbiAgICAgIHRoaXMuY2RyLm1hcmtGb3JDaGVjaygpO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBuZXh0KCk6IHZvaWQge1xuICAgIGlmICh0aGlzLndlaXRlckdlc3BlcnJ0KSB7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGlmICh0aGlzLnNob3dEYXlzKSB7XG4gICAgICB0aGlzLmNhbGVuZGFyRGF0ZSA9IHRoaXMuY2FsZW5kYXJEYXRlLmFkZCgxLCAnbW9udGgnKTtcbiAgICAgIHRoaXMuaW5pdENhbGVuZGFyKHRoaXMuY2FsZW5kYXJEYXRlLnN0YXJ0T2YoJ21vbnRoJykpO1xuICAgIH1cbiAgICBpZiAodGhpcy5zaG93TW9udGhzKSB7XG4gICAgICB0aGlzLmNhbGVuZGFyRGF0ZSA9IHRoaXMuY2FsZW5kYXJEYXRlLmFkZCgxLCAneWVhcicpO1xuICAgICAgdGhpcy5pbml0Q2FsZW5kYXIodGhpcy5jYWxlbmRhckRhdGUuc3RhcnRPZignbW9udGgnKSk7XG4gICAgfVxuICAgIGlmICh0aGlzLnNob3dZZWFycykge1xuICAgICAgdGhpcy55ZWFyUmFuZ2UgPSB0aGlzLnllYXJSYW5nZS5tYXAoeSA9PiB5ICsgMTUpO1xuICAgICAgdGhpcy5jZHIubWFya0ZvckNoZWNrKCk7XG4gICAgfVxuICB9XG59XG5cbi8qKiBXaWUgYmVpIE1hdGVyaWFsOiBUYWdlIGVpbmVzIE1vbmF0cywgTW9uYXRlIGVpbmVzIEphaHJlcywgbWVocmVyZSBKYWhyZSAqL1xuZXhwb3J0IHR5cGUgTXJkRGF0ZXBpY2tlckFuc2ljaHQgPSAnbW9udGgnIHwgJ3llYXInIHwgJ211bHRpLXllYXInO1xuXG4vKiogR3JlbnplIGZ1ZXIgYG1pbmAvYG1heGAgZGVyIERhdHVtc2F1c3dhaGwgKi9cbmV4cG9ydCB0eXBlIE1yZERhdHVtc2dyZW56ZSA9IE1vbWVudCB8IERhdGUgfCBzdHJpbmcgfCBudWxsIHwgdW5kZWZpbmVkO1xuXG5leHBvcnQgaW50ZXJmYWNlIERheSB7XG4gIGRhdGU6IE1vbWVudDtcbiAgZGF5OiBzdHJpbmc7XG4gIGlzVG9kYXk/OiBib29sZWFuO1xuICBpc1NlbGVjdGVkPzogT2JzZXJ2YWJsZVZhbHVlPGJvb2xlYW4+O1xuICBpc1dlZWtlbmQ/OiBib29sZWFuO1xuICBpc0Rpc2FibGVkPzogT2JzZXJ2YWJsZVZhbHVlPGJvb2xlYW4+O1xuXG4gIGJldHdlZW5SYW5nZT86IE9ic2VydmFibGVWYWx1ZTxib29sZWFuPjtcbiAgcmFuZ2VTZWxlY3RlZD86IE9ic2VydmFibGVWYWx1ZTxib29sZWFuPjtcbiAgcmFuZ2VIb3Zlcj86IE9ic2VydmFibGVWYWx1ZTxib29sZWFuPjtcbiAgcmFuZ2VIb3ZlckJldHdlZW4/OiBPYnNlcnZhYmxlVmFsdWU8Ym9vbGVhbj47XG5cbiAgY2hhbmdlZDogKCkgPT4gdm9pZDtcbn0iLCI8ZGl2IGNsYXNzPVwibXJkLWRhdGVwaWNrZXItY29udGFpbmVyXCI+XG4gICAgPGRpdiBjbGFzcz1cIm1yZC1kYXRlcGlja2VyLWhlYWRlclwiPlxuICAgICAgICA8bXJkLWJ1dHRvbiAoY2xpY2spPVwiY2hhbmdlVmlldygpXCI+e3ttb250aHNbbW9udGhJbmRleF19fSB7e3llYXJ9fTwvbXJkLWJ1dHRvbj5cbiAgICAgICAgPGRpdiBjbGFzcz1cIm1yZC1kYXRlcGlja2VyLWhlYWRlci1uYXZpZ2F0aW9uXCI+XG4gICAgICAgICAgICA8bXJkLWJ1dHRvbiBpY29uLWJ1dHRvbiBbZGlzYWJsZWRdPVwienVydWVja0dlc3BlcnJ0XCIgKGNsaWNrKT1cInByZXZpb3VzKClcIj48PC9tcmQtYnV0dG9uPlxuICAgICAgICAgICAgPG1yZC1idXR0b24gaWNvbi1idXR0b24gW2Rpc2FibGVkXT1cIndlaXRlckdlc3BlcnJ0XCIgKGNsaWNrKT1cIm5leHQoKVwiPj48L21yZC1idXR0b24+XG4gICAgICAgIDwvZGl2PlxuICAgIDwvZGl2PlxuICAgIDxkaXYgY2xhc3M9XCJtcmQtZGF0ZXBpY2tlci1jb250ZW50XCI+XG4gICAgICAgIDxuZy1jb250YWluZXIgKm5nSWY9XCJzaG93RGF5c1wiPlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cIm1yZC1kYXRlcGlja2VyLXdlZWtkYXlzXCI+XG4gICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cIm1yZC1kYXRlcGlja2VyLXdlZWtkYXlcIj5NbzwvZGl2PlxuICAgICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJtcmQtZGF0ZXBpY2tlci13ZWVrZGF5XCI+RGk8L2Rpdj5cbiAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwibXJkLWRhdGVwaWNrZXItd2Vla2RheVwiPk1pPC9kaXY+XG4gICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cIm1yZC1kYXRlcGlja2VyLXdlZWtkYXlcIj5EbzwvZGl2PlxuICAgICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJtcmQtZGF0ZXBpY2tlci13ZWVrZGF5XCI+RnI8L2Rpdj5cbiAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwibXJkLWRhdGVwaWNrZXItd2Vla2RheVwiPlNhPC9kaXY+XG4gICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cIm1yZC1kYXRlcGlja2VyLXdlZWtkYXlcIj5TbzwvZGl2PlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwibXJkLWRhdGVwaWNrZXItd2Vla2RheXMgd3JhcFwiPlxuICAgICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJtcmQtZGF0ZXBpY2tlci13ZWVrZGF5XCIgKm5nRm9yPVwibGV0IHAgb2YgcGxhY2Vob2xkZXJcIj48L2Rpdj5cbiAgICAgICAgICAgICAgICA8bmctY29udGFpbmVyICpuZ0lmPVwiIXJhbmdlXCI+XG4gICAgICAgICAgICAgICAgICAgIDxtcmQtYnV0dG9uIGljb24tYnV0dG9uIGZ1bGxJY29uIGRpYW1ldGVyPVwiMmVtXCIgW2NsYXNzXT1cInsndG9kYXknOiBkLmlzVG9kYXkgJiYgIWQuaXNTZWxlY3RlZC52YWx1ZSwgJ3NlbGVjdGVkJzogZC5pc1NlbGVjdGVkLnZhbHVlfVwiXG4gICAgICAgICAgICAgICAgICAgICAgICBjbGFzcz1cIm1yZC1kYXRlcGlja2VyLXdlZWtkYXlcIiAqbmdGb3I9XCJsZXQgZCBvZiBkYXlzXCIgW2Rpc2FibGVkXT1cImQuaXNEaXNhYmxlZC52YWx1ZVwiIChjbGljayk9XCJkYXRlU2VsZWN0ZWQoZClcIj5cbiAgICAgICAgICAgICAgICAgICAgICAgIHt7ZC5kYXl9fVxuICAgICAgICAgICAgICAgICAgICA8L21yZC1idXR0b24+XG4gICAgICAgICAgICAgICAgPC9uZy1jb250YWluZXI+XG4gICAgICAgICAgICAgICAgPG5nLWNvbnRhaW5lciAqbmdJZj1cInJhbmdlXCI+XG4gICAgICAgICAgICAgICAgICAgIDxtcmQtYnV0dG9uIGljb24tYnV0dG9uIGZ1bGxJY29uIGRpYW1ldGVyPVwiMmVtXCIgXG4gICAgICAgICAgICAgICAgICAgIFtjbGFzcy50b2RheV09XCJkLmlzVG9kYXkgJiYgIWQuaXNTZWxlY3RlZC52YWx1ZVwiIFxuICAgICAgICAgICAgICAgICAgICBbY2xhc3Muc2VsZWN0ZWRdPVwiZC5pc1NlbGVjdGVkLnZhbHVlXCIgXG4gICAgICAgICAgICAgICAgICAgIFtjbGFzcy5yYW5nZVNlbGVjdGVkXT1cImQucmFuZ2VTZWxlY3RlZC52YWx1ZVwiXG4gICAgICAgICAgICAgICAgICAgIFtjbGFzcy5iZXR3ZWVuUmFuZ2VdPVwiZC5iZXR3ZWVuUmFuZ2UudmFsdWVcIlxuICAgICAgICAgICAgICAgICAgICBbY2xhc3MucmFuZ2VIb3Zlcl09XCJkLnJhbmdlSG92ZXIudmFsdWVcIlxuICAgICAgICAgICAgICAgICAgICBbY2xhc3MucmFuZ2VIb3ZlckJldHdlZW5dPVwiZC5yYW5nZUhvdmVyQmV0d2Vlbi52YWx1ZVwiXG4gICAgICAgICAgICAgICAgICAgICAgICBjbGFzcz1cIm1yZC1kYXRlcGlja2VyLXdlZWtkYXlcIiAqbmdGb3I9XCJsZXQgZCBvZiBkYXlzOyB0cmFja0J5OiB0cmFja0J5SWRcIiBbZGlzYWJsZWRdPVwiZC5pc0Rpc2FibGVkLnZhbHVlXCIgKGNsaWNrKT1cImRhdGVTZWxlY3RlZChkKVwiXG4gICAgICAgICAgICAgICAgICAgICAgICBbbXJkRGF0ZVJhbmdlSW5kaWNhdG9yXT1cImRcIiBbc3RhcnREYXRlXT1cInN0YXJ0RGF0ZVwiIFtlbmREYXRlXT1cImVuZERhdGVcIiBbaG92ZXJFbmREYXRlXT1cImVuZEhvdmVyRGF0ZVwiIChpc0hvdmVyaW5nKT1cImVuZEhvdmVyRGF0ZSA9ICRldmVudFwiPlxuICAgICAgICAgICAgICAgICAgICAgICAge3tkLmRheX19XG4gICAgICAgICAgICAgICAgICAgIDwvbXJkLWJ1dHRvbj5cbiAgICAgICAgICAgICAgICA8L25nLWNvbnRhaW5lcj5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICA8L25nLWNvbnRhaW5lcj5cbiAgICAgICAgPG5nLWNvbnRhaW5lciAqbmdJZj1cInNob3dZZWFyc1wiPlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cIm1yZC1kYXRlcGlja2VyLXllYXJzXCI+XG4gICAgICAgICAgICAgICAgPG1yZC1idXR0b24gb3V0bGluZS1idXR0b24gZGlhbWV0ZXI9XCIyZW1cIiBbY2xhc3NdPVwieydzZWxlY3RlZCc6IHkgPT09IHllYXJ9XCIgKm5nRm9yPVwibGV0IHkgb2YgeWVhclJhbmdlO1wiIFtkaXNhYmxlZF09XCJqYWhyR2VzcGVycnQoeSlcIlxuICAgICAgICAgICAgICAgICAgICAoY2xpY2spPVwieWVhclNlbGVjdGVkKHkpXCI+XG4gICAgICAgICAgICAgICAgICAgIHt7eX19XG4gICAgICAgICAgICAgICAgPC9tcmQtYnV0dG9uPlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgIDwvbmctY29udGFpbmVyPlxuICAgICAgICA8bmctY29udGFpbmVyICpuZ0lmPVwic2hvd01vbnRoc1wiPlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cIm1yZC1kYXRlcGlja2VyLW1vbnRoc1wiPlxuICAgICAgICAgICAgICAgIDxtcmQtYnV0dG9uIG91dGxpbmUtYnV0dG9uIGRpYW1ldGVyPVwiMmVtXCIgW2NsYXNzXT1cInsnc2VsZWN0ZWQnOiBpID09PSBtb250aEluZGV4fVwiICpuZ0Zvcj1cImxldCBtIG9mIGZ1bGxNb250aHM7IGxldCBpID0gaW5kZXhcIiBbZGlzYWJsZWRdPVwibW9uYXRHZXNwZXJydChpKVwiXG4gICAgICAgICAgICAgICAgICAgIChjbGljayk9XCJtb250aFNlbGVjdGVkKGkpXCI+XG4gICAgICAgICAgICAgICAgICAgIHt7bX19XG4gICAgICAgICAgICAgICAgPC9tcmQtYnV0dG9uPlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgIDwvbmctY29udGFpbmVyPlxuICAgIDwvZGl2PlxuPC9kaXY+Il19