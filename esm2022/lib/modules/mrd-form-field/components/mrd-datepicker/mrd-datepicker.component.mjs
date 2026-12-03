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
        args: [{ selector: 'mrd-datepicker', changeDetection: ChangeDetectionStrategy.OnPush, template: "<div class=\"mrd-datepicker-container\">\r\n    <div class=\"mrd-datepicker-header\">\r\n        <mrd-button (click)=\"changeView()\">{{months[monthIndex]}} {{year}}</mrd-button>\r\n        <div class=\"mrd-datepicker-header-navigation\">\r\n            <mrd-button icon-button [disabled]=\"zurueckGesperrt\" (click)=\"previous()\"><</mrd-button>\r\n            <mrd-button icon-button [disabled]=\"weiterGesperrt\" (click)=\"next()\">></mrd-button>\r\n        </div>\r\n    </div>\r\n    <div class=\"mrd-datepicker-content\">\r\n        <ng-container *ngIf=\"showDays\">\r\n            <div class=\"mrd-datepicker-weekdays\">\r\n                <div class=\"mrd-datepicker-weekday\">Mo</div>\r\n                <div class=\"mrd-datepicker-weekday\">Di</div>\r\n                <div class=\"mrd-datepicker-weekday\">Mi</div>\r\n                <div class=\"mrd-datepicker-weekday\">Do</div>\r\n                <div class=\"mrd-datepicker-weekday\">Fr</div>\r\n                <div class=\"mrd-datepicker-weekday\">Sa</div>\r\n                <div class=\"mrd-datepicker-weekday\">So</div>\r\n            </div>\r\n            <div class=\"mrd-datepicker-weekdays wrap\">\r\n                <div class=\"mrd-datepicker-weekday\" *ngFor=\"let p of placeholder\"></div>\r\n                <ng-container *ngIf=\"!range\">\r\n                    <mrd-button icon-button fullIcon diameter=\"2em\" [class]=\"{'today': d.isToday && !d.isSelected.value, 'selected': d.isSelected.value}\"\r\n                        class=\"mrd-datepicker-weekday\" *ngFor=\"let d of days\" [disabled]=\"d.isDisabled.value\" (click)=\"dateSelected(d)\">\r\n                        {{d.day}}\r\n                    </mrd-button>\r\n                </ng-container>\r\n                <ng-container *ngIf=\"range\">\r\n                    <mrd-button icon-button fullIcon diameter=\"2em\" \r\n                    [class.today]=\"d.isToday && !d.isSelected.value\" \r\n                    [class.selected]=\"d.isSelected.value\" \r\n                    [class.rangeSelected]=\"d.rangeSelected.value\"\r\n                    [class.betweenRange]=\"d.betweenRange.value\"\r\n                    [class.rangeHover]=\"d.rangeHover.value\"\r\n                    [class.rangeHoverBetween]=\"d.rangeHoverBetween.value\"\r\n                        class=\"mrd-datepicker-weekday\" *ngFor=\"let d of days; trackBy: trackById\" [disabled]=\"d.isDisabled.value\" (click)=\"dateSelected(d)\"\r\n                        [mrdDateRangeIndicator]=\"d\" [startDate]=\"startDate\" [endDate]=\"endDate\" [hoverEndDate]=\"endHoverDate\" (isHovering)=\"endHoverDate = $event\">\r\n                        {{d.day}}\r\n                    </mrd-button>\r\n                </ng-container>\r\n            </div>\r\n        </ng-container>\r\n        <ng-container *ngIf=\"showYears\">\r\n            <div class=\"mrd-datepicker-years\">\r\n                <mrd-button outline-button diameter=\"2em\" [class]=\"{'selected': y === year}\" *ngFor=\"let y of yearRange;\" [disabled]=\"jahrGesperrt(y)\"\r\n                    (click)=\"yearSelected(y)\">\r\n                    {{y}}\r\n                </mrd-button>\r\n            </div>\r\n        </ng-container>\r\n        <ng-container *ngIf=\"showMonths\">\r\n            <div class=\"mrd-datepicker-months\">\r\n                <mrd-button outline-button diameter=\"2em\" [class]=\"{'selected': i === monthIndex}\" *ngFor=\"let m of fullMonths; let i = index\" [disabled]=\"monatGesperrt(i)\"\r\n                    (click)=\"monthSelected(i)\">\r\n                    {{m}}\r\n                </mrd-button>\r\n            </div>\r\n        </ng-container>\r\n    </div>\r\n</div>", styles: [":host{height:300px}.mrd-datepicker-container{width:275px;min-height:272px;max-height:312px;background:#fff;border-radius:12px;padding:8px;box-shadow:5px 5px 20px -5px #00000052;-webkit-box-shadow:5px 5px 20px -5px rgba(0,0,0,.3215686275)}.mrd-datepicker-container .mrd-datepicker-header{display:flex;flex-direction:row;justify-content:space-between;align-items:center}.mrd-datepicker-container .mrd-datepicker-header .mrd-datepicker-header-navigation{display:flex;flex-direction:row;align-items:center}.mrd-datepicker-container .mrd-datepicker-content{padding:12px}.mrd-datepicker-container .mrd-datepicker-content .mrd-datepicker-weekdays{display:flex;flex-direction:row;gap:4px}.mrd-datepicker-container .mrd-datepicker-content .mrd-datepicker-weekdays.wrap{flex-wrap:wrap}.mrd-datepicker-container .mrd-datepicker-content .mrd-datepicker-weekdays .mrd-datepicker-weekday{width:30px;height:30px;text-align:center;font-weight:700;color:#666;border-radius:50%}.mrd-datepicker-container .mrd-datepicker-content .mrd-datepicker-weekdays .mrd-datepicker-weekday.today{border:1px solid #000}.mrd-datepicker-container .mrd-datepicker-content .mrd-datepicker-weekdays .mrd-datepicker-weekday.betweenRange{background:#69b02288}.mrd-datepicker-container .mrd-datepicker-content .mrd-datepicker-weekdays .mrd-datepicker-weekday.rangeHover{border:1px dotted #666}.mrd-datepicker-container .mrd-datepicker-content .mrd-datepicker-weekdays .mrd-datepicker-weekday.rangeHover.rangeHoverBetween{border-radius:0}.mrd-datepicker-container .mrd-datepicker-content .mrd-datepicker-weekdays .mrd-datepicker-weekday.selected,.mrd-datepicker-container .mrd-datepicker-content .mrd-datepicker-weekdays .mrd-datepicker-weekday.rangeSelected{background:#68b022}.mrd-datepicker-container .mrd-datepicker-content .mrd-datepicker-weekdays ::ng-deep .mrd-datepicker-weekday.selected .mrd-button-text-content,.mrd-datepicker-container .mrd-datepicker-content .mrd-datepicker-weekdays ::ng-deep .mrd-datepicker-weekday.rangeSelected .mrd-button-text-content,.mrd-datepicker-container .mrd-datepicker-content .mrd-datepicker-weekdays ::ng-deep .mrd-datepicker-weekday.betweenRange .mrd-button-text-content{color:#fff}.mrd-datepicker-container .mrd-datepicker-content .mrd-datepicker-years,.mrd-datepicker-container .mrd-datepicker-content .mrd-datepicker-months{display:flex;flex-direction:row;flex-wrap:wrap;justify-content:space-between;gap:8px}.mrd-datepicker-container .mrd-datepicker-content .mrd-datepicker-months mrd-button{width:105px}.mrd-datepicker-container .mrd-datepicker-content ::ng-deep .mrd-datepicker-years .selected .mrd-button-container,.mrd-datepicker-container .mrd-datepicker-content ::ng-deep .mrd-datepicker-months .selected .mrd-button-container{border-color:#68b022;border-width:2px}\n"] }]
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
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibXJkLWRhdGVwaWNrZXIuY29tcG9uZW50LmpzIiwic291cmNlUm9vdCI6IiIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vcHJvamVjdHMvbXJkLWNvcmUtdWkvc3JjL2xpYi9tb2R1bGVzL21yZC1mb3JtLWZpZWxkL2NvbXBvbmVudHMvbXJkLWRhdGVwaWNrZXIvbXJkLWRhdGVwaWNrZXIuY29tcG9uZW50LnRzIiwiLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vcHJvamVjdHMvbXJkLWNvcmUtdWkvc3JjL2xpYi9tb2R1bGVzL21yZC1mb3JtLWZpZWxkL2NvbXBvbmVudHMvbXJkLWRhdGVwaWNrZXIvbXJkLWRhdGVwaWNrZXIuY29tcG9uZW50Lmh0bWwiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUEsT0FBTyxFQUFFLGdCQUFnQixFQUFFLHVCQUF1QixFQUFxQixTQUFTLEVBQUUsWUFBWSxFQUFFLEtBQUssRUFBVSxNQUFNLEVBQUUsTUFBTSxlQUFlLENBQUM7QUFDN0ksT0FBTyxNQUFNLEVBQUUsRUFBRSxRQUFRLEVBQVUsTUFBTSxRQUFRLENBQUM7QUFDbEQsT0FBTyxFQUFFLGVBQWUsRUFBRSxJQUFJLEVBQUUsTUFBTSxVQUFVLENBQUM7QUFDakQsT0FBTyxFQUFFLFlBQVksRUFBRSxNQUFNLG9DQUFvQyxDQUFDOzs7SUNpQmxELHlCQUF3RTs7Ozs7SUFFcEUsc0NBQ29IO0lBQTFCLHdRQUFTLGVBQUEseUJBQWUsQ0FBQSxJQUFDO0lBQy9HLFlBQ0o7SUFBQSxpQkFBYTs7O0lBSG1DLHdHQUFxRjtJQUMzRSxnREFBK0I7SUFDckYsZUFDSjtJQURJLHlDQUNKOzs7SUFKSiw2QkFBNkI7SUFDekIsc0hBR2E7SUFDakIsMEJBQWU7OztJQUhzQyxlQUFPO0lBQVAscUNBQU87Ozs7SUFLeEQsc0NBUStJO0lBRGpDLDBRQUFTLGVBQUEsMkJBQWUsQ0FBQSxJQUFDLHFRQUFBO0lBRW5JLFlBQ0o7SUFBQSxpQkFBYTs7OztJQVRiLGlFQUFnRCxvQ0FBQSw0Q0FBQSwwQ0FBQSxzQ0FBQSxvREFBQTtJQU04QixpREFBK0IsZ0NBQUEsZ0NBQUEsNEJBQUEsc0NBQUE7SUFFekcsZUFDSjtJQURJLDBDQUNKOzs7SUFYSiw2QkFBNEI7SUFDeEIsdUhBVWE7SUFDakIsMEJBQWU7OztJQUpzQyxlQUFTO0lBQVQscUNBQVMsa0NBQUE7OztJQTFCdEUsNkJBQStCO0lBQzNCLDhCQUFxQyxhQUFBO0lBQ0csa0JBQUU7SUFBQSxpQkFBTTtJQUM1Qyw4QkFBb0M7SUFBQSxrQkFBRTtJQUFBLGlCQUFNO0lBQzVDLDhCQUFvQztJQUFBLGtCQUFFO0lBQUEsaUJBQU07SUFDNUMsOEJBQW9DO0lBQUEsa0JBQUU7SUFBQSxpQkFBTTtJQUM1QywrQkFBb0M7SUFBQSxtQkFBRTtJQUFBLGlCQUFNO0lBQzVDLCtCQUFvQztJQUFBLG1CQUFFO0lBQUEsaUJBQU07SUFDNUMsK0JBQW9DO0lBQUEsbUJBQUU7SUFBQSxpQkFBTSxFQUFBO0lBRWhELCtCQUEwQztJQUN0QywwRkFBd0U7SUFDeEUsMkdBS2U7SUFDZiwyR0FZZTtJQUNuQixpQkFBTTtJQUNWLDBCQUFlOzs7SUFyQjJDLGdCQUFjO0lBQWQsNENBQWM7SUFDakQsZUFBWTtJQUFaLG9DQUFZO0lBTVosZUFBVztJQUFYLG1DQUFXOzs7OztJQWlCMUIsc0NBQzhCO0lBQTFCLDBQQUFTLGVBQUEsMkJBQWUsQ0FBQSxJQUFDO0lBQ3pCLFlBQ0o7SUFBQSxpQkFBYTs7OztJQUg2QixpRUFBa0M7SUFBOEIsc0RBQTRCO0lBRWxJLGVBQ0o7SUFESSxzQ0FDSjs7O0lBTFIsNkJBQWdDO0lBQzVCLCtCQUFrQztJQUM5QixzR0FHYTtJQUNqQixpQkFBTTtJQUNWLDBCQUFlOzs7SUFMb0YsZUFBYTtJQUFiLDBDQUFhOzs7O0lBUXhHLHNDQUMrQjtJQUEzQixzUEFBUyxlQUFBLDRCQUFnQixDQUFBLElBQUM7SUFDMUIsWUFDSjtJQUFBLGlCQUFhOzs7OztJQUg2Qix1RUFBd0M7SUFBNkMsdURBQTZCO0lBRXhKLGVBQ0o7SUFESSxzQ0FDSjs7O0lBTFIsNkJBQWlDO0lBQzdCLCtCQUFtQztJQUMvQixzR0FHYTtJQUNqQixpQkFBTTtJQUNWLDBCQUFlOzs7SUFMMEYsZUFBZTtJQUFmLDJDQUFlOztBRHpDaEksTUFBTSxPQUFPLHNCQUFzQjtJQW9EdkI7SUFsREQsSUFBSSxHQUEyQixJQUFJLENBQUM7SUFDZ0IsS0FBSyxHQUFZLEtBQUssQ0FBQztJQUMzRSxTQUFTLEdBQWtCLElBQUksQ0FBQztJQUNoQyxPQUFPLEdBQWtCLElBQUksQ0FBQztJQUV2Qyx1RkFBdUY7SUFDdkYsSUFBYSxHQUFHLENBQUMsSUFBcUI7UUFDcEMsSUFBSSxDQUFDLElBQUksR0FBRyxZQUFZLENBQUMsTUFBTSxDQUFDLElBQUksQ0FBQyxDQUFDO1FBQ3RDLElBQUksQ0FBQyxvQkFBb0IsRUFBRSxDQUFDO0lBQzlCLENBQUM7SUFDRCxJQUFJLEdBQUc7UUFDTCxPQUFPLElBQUksQ0FBQyxJQUFJLENBQUM7SUFDbkIsQ0FBQztJQUNPLElBQUksR0FBa0IsSUFBSSxDQUFDO0lBRW5DLHVGQUF1RjtJQUN2RixJQUFhLEdBQUcsQ0FBQyxJQUFxQjtRQUNwQyxJQUFJLENBQUMsSUFBSSxHQUFHLFlBQVksQ0FBQyxNQUFNLENBQUMsSUFBSSxDQUFDLENBQUM7UUFDdEMsSUFBSSxDQUFDLG9CQUFvQixFQUFFLENBQUM7SUFDOUIsQ0FBQztJQUNELElBQUksR0FBRztRQUNMLE9BQU8sSUFBSSxDQUFDLElBQUksQ0FBQztJQUNuQixDQUFDO0lBQ08sSUFBSSxHQUFrQixJQUFJLENBQUM7SUFFbkMsNkhBQTZIO0lBQ3BILFNBQVMsR0FBeUIsT0FBTyxDQUFDO0lBRXpDLFdBQVcsR0FBRyxJQUFJLFlBQVksRUFBVSxDQUFDO0lBQ3pDLGdCQUFnQixHQUFHLElBQUksWUFBWSxFQUFnRCxDQUFDO0lBRXZGLFdBQVcsR0FBYSxFQUFFLENBQUM7SUFDM0IsSUFBSSxHQUFVLEVBQUUsQ0FBQztJQUVqQixZQUFZLEdBQWtCLElBQUksQ0FBQztJQUVuQyxVQUFVLEdBQVcsQ0FBQyxDQUFDO0lBQ3ZCLE1BQU0sR0FBYSxDQUFDLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxDQUFDLENBQUM7SUFDeEcsVUFBVSxHQUFhLENBQUMsUUFBUSxFQUFFLFNBQVMsRUFBRSxNQUFNLEVBQUUsT0FBTyxFQUFFLEtBQUssRUFBRSxNQUFNLEVBQUUsTUFBTSxFQUFFLFFBQVEsRUFBRSxXQUFXLEVBQUUsU0FBUyxFQUFFLFVBQVUsRUFBRSxVQUFVLENBQUMsQ0FBQztJQUMvSSxJQUFJLEdBQVcsQ0FBQyxDQUFDO0lBQ2pCLFNBQVMsR0FBYSxFQUFFLENBQUM7SUFFekIsUUFBUSxHQUFZLElBQUksQ0FBQztJQUN6QixVQUFVLEdBQVksS0FBSyxDQUFDO0lBQzVCLFNBQVMsR0FBWSxLQUFLLENBQUM7SUFFMUIsS0FBSyxHQUFXLE1BQU0sRUFBRSxDQUFDLEdBQUcsQ0FBQyxJQUFJLENBQUMsQ0FBQztJQUNuQyxZQUFZLEdBQVcsTUFBTSxFQUFFLENBQUMsR0FBRyxDQUFDLElBQUksQ0FBQyxDQUFDO0lBRWxELFlBQ1UsR0FBc0I7UUFBdEIsUUFBRyxHQUFILEdBQUcsQ0FBbUI7SUFDN0IsQ0FBQztJQUVKLCtIQUErSDtJQUMvSCxRQUFRO1FBQ04sSUFBSSxDQUFDLElBQUksQ0FBQyxLQUFLLEVBQUU7WUFDZixJQUFJLENBQUMsSUFBSSxHQUFHLElBQUksQ0FBQyxTQUFTLENBQUMsSUFBSSxDQUFDLElBQUksQ0FBQyxDQUFDO1lBRXRDLElBQUksSUFBSSxDQUFDLFNBQVMsQ0FBQyxJQUFJLENBQUMsSUFBSSxDQUFDLElBQUksSUFBSSxDQUFDLElBQUksQ0FBQyxPQUFPLEVBQUUsRUFBRTtnQkFDcEQsSUFBSSxDQUFDLFlBQVksR0FBRyxJQUFJLENBQUMsSUFBSSxDQUFDLEtBQUssRUFBRSxDQUFDLEdBQUcsQ0FBQyxJQUFJLENBQUMsQ0FBQzthQUNqRDtTQUNGO2FBQU07WUFDTCxJQUFJLENBQUMsU0FBUyxHQUFHLElBQUksQ0FBQyxTQUFTLENBQUMsSUFBSSxDQUFDLFNBQVMsQ0FBQyxDQUFDO1lBQ2hELElBQUksQ0FBQyxPQUFPLEdBQUcsSUFBSSxDQUFDLFNBQVMsQ0FBQyxJQUFJLENBQUMsT0FBTyxDQUFDLENBQUM7WUFFNUMsSUFBSSxJQUFJLENBQUMsU0FBUyxDQUFDLElBQUksQ0FBQyxTQUFTLENBQUMsSUFBSSxJQUFJLENBQUMsU0FBUyxDQUFDLE9BQU8sRUFBRSxFQUFFO2dCQUM5RCxJQUFJLENBQUMsWUFBWSxHQUFHLElBQUksQ0FBQyxTQUFTLENBQUMsS0FBSyxFQUFFLENBQUMsR0FBRyxDQUFDLElBQUksQ0FBQyxDQUFDO2FBQ3REO2lCQUFNLElBQUksSUFBSSxDQUFDLFNBQVMsQ0FBQyxJQUFJLENBQUMsT0FBTyxDQUFDLElBQUksSUFBSSxDQUFDLE9BQU8sQ0FBQyxPQUFPLEVBQUUsRUFBRTtnQkFDakUsSUFBSSxDQUFDLFlBQVksR0FBRyxJQUFJLENBQUMsT0FBTyxDQUFDLEtBQUssRUFBRSxDQUFDLEdBQUcsQ0FBQyxJQUFJLENBQUMsQ0FBQzthQUNwRDtTQUNGO1FBRUQseUdBQXlHO1FBQ3pHLE1BQU0sU0FBUyxHQUFZLElBQUksQ0FBQyxLQUFLLENBQUMsQ0FBQyxDQUFDLENBQUMsSUFBSSxDQUFDLFNBQVMsQ0FBQyxJQUFJLENBQUMsU0FBUyxDQUFDLElBQUksQ0FBQyxJQUFJLENBQUMsU0FBUyxDQUFDLElBQUksQ0FBQyxPQUFPLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxJQUFJLENBQUMsU0FBUyxDQUFDLElBQUksQ0FBQyxJQUFJLENBQUMsQ0FBQztRQUN0SSxJQUFJLFNBQVMsRUFBRTtZQUNiLElBQUksSUFBSSxDQUFDLFNBQVMsQ0FBQyxJQUFJLENBQUMsSUFBSSxDQUFDLElBQUksSUFBSSxDQUFDLFlBQVksQ0FBQyxRQUFRLENBQUMsSUFBSSxDQUFDLElBQUksRUFBRSxLQUFLLENBQUMsRUFBRTtnQkFDN0UsSUFBSSxDQUFDLFlBQVksR0FBRyxJQUFJLENBQUMsSUFBSSxDQUFDLEtBQUssRUFBRSxDQUFDO2FBQ3ZDO2lCQUFNLElBQUksSUFBSSxDQUFDLFNBQVMsQ0FBQyxJQUFJLENBQUMsSUFBSSxDQUFDLElBQUksSUFBSSxDQUFDLFlBQVksQ0FBQyxPQUFPLENBQUMsSUFBSSxDQUFDLElBQUksRUFBRSxLQUFLLENBQUMsRUFBRTtnQkFDbkYsSUFBSSxDQUFDLFlBQVksR0FBRyxJQUFJLENBQUMsSUFBSSxDQUFDLEtBQUssRUFBRSxDQUFDO2FBQ3ZDO1NBQ0Y7UUFFRCxJQUFJLENBQUMsWUFBWSxDQUFDLElBQUksQ0FBQyxZQUFZLENBQUMsT0FBTyxDQUFDLE9BQU8sQ0FBQyxDQUFDLENBQUM7UUFFdEQsSUFBSSxDQUFDLGFBQWEsRUFBRSxDQUFDO1FBRXJCLElBQUksQ0FBQyxRQUFRLEdBQUcsSUFBSSxDQUFDLFNBQVMsS0FBSyxPQUFPLENBQUM7UUFDM0MsSUFBSSxDQUFDLFVBQVUsR0FBRyxJQUFJLENBQUMsU0FBUyxLQUFLLE1BQU0sQ0FBQztRQUM1QyxJQUFJLENBQUMsU0FBUyxHQUFHLElBQUksQ0FBQyxTQUFTLEtBQUssWUFBWSxDQUFDO1FBRWpELElBQUksQ0FBQyxHQUFHLENBQUMsWUFBWSxFQUFFLENBQUM7SUFDMUIsQ0FBQztJQUVPLFNBQVMsQ0FBQyxTQUE2QjtRQUM3QyxJQUFJLENBQUMsSUFBSSxDQUFDLFNBQVMsQ0FBQyxTQUFTLENBQUMsRUFBRTtZQUM5QixPQUFPLElBQUksQ0FBQztTQUNiO1FBQ0QsSUFBSSxDQUFDLFFBQVEsQ0FBQyxTQUFTLENBQUMsRUFBRTtZQUN4QixTQUFTLEdBQUcsTUFBTSxDQUFDLFNBQVMsRUFBRSxZQUFZLENBQUMsQ0FBQyxHQUFHLENBQUMsSUFBSSxDQUFDLENBQUM7U0FDdkQ7YUFBTSxJQUFJLENBQUMsU0FBUyxDQUFDLE9BQU8sRUFBRSxFQUFFO1lBQy9CLFNBQVMsR0FBRyxNQUFNLEVBQUUsQ0FBQyxHQUFHLENBQUMsSUFBSSxDQUFDLENBQUM7U0FDaEM7UUFDRCxPQUFPLFNBQVMsQ0FBQztJQUNuQixDQUFDO0lBRUQseUdBQXlHO0lBQ2pHLGFBQWE7UUFDbkIsSUFBSSxTQUFTLEdBQUcsSUFBSSxDQUFDLEtBQUssQ0FBQyxJQUFJLEVBQUUsQ0FBQztRQUNsQyxJQUFJLENBQUMsU0FBUyxHQUFHLEtBQUssQ0FBQyxJQUFJLENBQUMsRUFBRSxNQUFNLEVBQUUsRUFBRSxFQUFFLEVBQUUsQ0FBQyxDQUFDLEVBQUUsQ0FBQyxFQUFFLEVBQUUsQ0FBQyxTQUFTLEdBQUcsQ0FBQyxHQUFHLENBQUMsQ0FBQyxDQUFDO1FBRXpFLElBQUksWUFBWSxHQUFHLElBQUksQ0FBQyxZQUFZLENBQUMsSUFBSSxFQUFFLENBQUM7UUFDNUMsT0FBTyxZQUFZLEdBQUcsSUFBSSxDQUFDLFNBQVMsQ0FBQyxDQUFDLENBQUMsRUFBRTtZQUN2QyxJQUFJLENBQUMsU0FBUyxHQUFHLElBQUksQ0FBQyxTQUFTLENBQUMsR0FBRyxDQUFDLENBQUMsQ0FBQyxFQUFFLENBQUMsQ0FBQyxHQUFHLEVBQUUsQ0FBQyxDQUFDO1NBQ2xEO1FBQ0QsT0FBTyxZQUFZLEdBQUcsSUFBSSxDQUFDLFNBQVMsQ0FBQyxJQUFJLENBQUMsU0FBUyxDQUFDLE1BQU0sR0FBRyxDQUFDLENBQUMsRUFBRTtZQUMvRCxJQUFJLENBQUMsU0FBUyxHQUFHLElBQUksQ0FBQyxTQUFTLENBQUMsR0FBRyxDQUFDLENBQUMsQ0FBQyxFQUFFLENBQUMsQ0FBQyxHQUFHLEVBQUUsQ0FBQyxDQUFDO1NBQ2xEO1FBQ0QsSUFBSSxDQUFDLEdBQUcsQ0FBQyxZQUFZLEVBQUUsQ0FBQztJQUMxQixDQUFDO0lBRU8sV0FBVyxDQUFDLEdBQVc7UUFDN0IsT0FBTyxDQUFDLElBQUksQ0FBQyxTQUFTLENBQUMsSUFBSSxDQUFDLElBQUksQ0FBQyxJQUFJLEdBQUcsQ0FBQyxRQUFRLENBQUMsSUFBSSxDQUFDLElBQUksRUFBRSxLQUFLLENBQUMsQ0FBQyxJQUFJLENBQUMsSUFBSSxDQUFDLFNBQVMsQ0FBQyxJQUFJLENBQUMsSUFBSSxDQUFDLElBQUksR0FBRyxDQUFDLE9BQU8sQ0FBQyxJQUFJLENBQUMsSUFBSSxFQUFFLEtBQUssQ0FBQyxDQUFDLENBQUM7SUFDdkksQ0FBQztJQUVELG9FQUFvRTtJQUM3RCxhQUFhLENBQUMsS0FBYTtRQUNoQyxNQUFNLE1BQU0sR0FBVyxNQUFNLENBQUMsR0FBRyxDQUFDLENBQUMsSUFBSSxDQUFDLElBQUksRUFBRSxLQUFLLEVBQUUsQ0FBQyxDQUFDLENBQUMsQ0FBQztRQUN6RCxNQUFNLElBQUksR0FBVyxNQUFNLENBQUMsS0FBSyxFQUFFLENBQUMsS0FBSyxDQUFDLE9BQU8sQ0FBQyxDQUFDO1FBQ25ELE9BQU8sQ0FBQyxJQUFJLENBQUMsU0FBUyxDQUFDLElBQUksQ0FBQyxJQUFJLENBQUMsSUFBSSxJQUFJLENBQUMsUUFBUSxDQUFDLElBQUksQ0FBQyxJQUFJLEVBQUUsS0FBSyxDQUFDLENBQUMsSUFBSSxDQUFDLElBQUksQ0FBQyxTQUFTLENBQUMsSUFBSSxDQUFDLElBQUksQ0FBQyxJQUFJLE1BQU0sQ0FBQyxPQUFPLENBQUMsSUFBSSxDQUFDLElBQUksRUFBRSxLQUFLLENBQUMsQ0FBQyxDQUFDO0lBQzNJLENBQUM7SUFFTSxZQUFZLENBQUMsSUFBWTtRQUM5QixPQUFPLENBQUMsSUFBSSxDQUFDLFNBQVMsQ0FBQyxJQUFJLENBQUMsSUFBSSxDQUFDLElBQUksSUFBSSxHQUFHLElBQUksQ0FBQyxJQUFJLENBQUMsSUFBSSxFQUFFLENBQUMsSUFBSSxDQUFDLElBQUksQ0FBQyxTQUFTLENBQUMsSUFBSSxDQUFDLElBQUksQ0FBQyxJQUFJLElBQUksR0FBRyxJQUFJLENBQUMsSUFBSSxDQUFDLElBQUksRUFBRSxDQUFDLENBQUM7SUFDMUgsQ0FBQztJQUVELDZEQUE2RDtJQUM3RCxJQUFXLGVBQWU7UUFDeEIsSUFBSSxJQUFJLENBQUMsU0FBUyxFQUFFO1lBQ2xCLE9BQU8sSUFBSSxDQUFDLFlBQVksQ0FBQyxJQUFJLENBQUMsU0FBUyxDQUFDLENBQUMsQ0FBQyxHQUFHLENBQUMsQ0FBQyxDQUFDO1NBQ2pEO1FBQ0QsSUFBSSxJQUFJLENBQUMsVUFBVSxFQUFFO1lBQ25CLE9BQU8sSUFBSSxDQUFDLFlBQVksQ0FBQyxJQUFJLENBQUMsSUFBSSxHQUFHLENBQUMsQ0FBQyxDQUFDO1NBQ3pDO1FBQ0QsT0FBTyxJQUFJLENBQUMsU0FBUyxDQUFDLElBQUksQ0FBQyxJQUFJLENBQUMsSUFBSSxJQUFJLENBQUMsWUFBWSxDQUFDLEtBQUssRUFBRSxDQUFDLE9BQU8sQ0FBQyxPQUFPLENBQUMsQ0FBQyxjQUFjLENBQUMsSUFBSSxDQUFDLElBQUksRUFBRSxLQUFLLENBQUMsQ0FBQztJQUNsSCxDQUFDO0lBRUQsSUFBVyxjQUFjO1FBQ3ZCLElBQUksSUFBSSxDQUFDLFNBQVMsRUFBRTtZQUNsQixPQUFPLElBQUksQ0FBQyxZQUFZLENBQUMsSUFBSSxDQUFDLFNBQVMsQ0FBQyxJQUFJLENBQUMsU0FBUyxDQUFDLE1BQU0sR0FBRyxDQUFDLENBQUMsR0FBRyxDQUFDLENBQUMsQ0FBQztTQUN6RTtRQUNELElBQUksSUFBSSxDQUFDLFVBQVUsRUFBRTtZQUNuQixPQUFPLElBQUksQ0FBQyxZQUFZLENBQUMsSUFBSSxDQUFDLElBQUksR0FBRyxDQUFDLENBQUMsQ0FBQztTQUN6QztRQUNELE9BQU8sSUFBSSxDQUFDLFNBQVMsQ0FBQyxJQUFJLENBQUMsSUFBSSxDQUFDLElBQUksSUFBSSxDQUFDLFlBQVksQ0FBQyxLQUFLLEVBQUUsQ0FBQyxLQUFLLENBQUMsT0FBTyxDQUFDLENBQUMsYUFBYSxDQUFDLElBQUksQ0FBQyxJQUFJLEVBQUUsS0FBSyxDQUFDLENBQUM7SUFDL0csQ0FBQztJQUVELHVGQUF1RjtJQUMvRSxvQkFBb0I7UUFDMUIsSUFBSSxDQUFDLElBQUksQ0FBQyxPQUFPLENBQUMsQ0FBQyxHQUFRLEVBQUUsRUFBRSxDQUFDLEdBQUcsQ0FBQyxVQUFVLENBQUMsS0FBSyxHQUFHLElBQUksQ0FBQyxXQUFXLENBQUMsR0FBRyxDQUFDLElBQUksQ0FBQyxDQUFDLENBQUM7UUFDbkYsSUFBSSxDQUFDLEdBQUcsQ0FBQyxZQUFZLEVBQUUsQ0FBQztJQUMxQixDQUFDO0lBRU8sWUFBWSxDQUFDLFlBQW9CO1FBQ3ZDLElBQUksY0FBYyxHQUFHLENBQUMsWUFBWSxDQUFDLEtBQUssRUFBRSxDQUFDLE9BQU8sRUFBRSxHQUFHLENBQUMsQ0FBQyxHQUFHLENBQUMsQ0FBQyxDQUFDLDZCQUE2QjtRQUM1RixJQUFJLFNBQVMsR0FBRyxZQUFZLENBQUMsS0FBSyxFQUFFLENBQUMsV0FBVyxFQUFFLENBQUM7UUFFbkQsSUFBSSxDQUFDLFVBQVUsR0FBRyxZQUFZLENBQUMsS0FBSyxFQUFFLENBQUMsS0FBSyxFQUFFLENBQUM7UUFDL0MsSUFBSSxDQUFDLElBQUksR0FBRyxZQUFZLENBQUMsS0FBSyxFQUFFLENBQUMsSUFBSSxFQUFFLENBQUM7UUFFeEMsSUFBSSxDQUFDLElBQUksR0FBRyxFQUFFLENBQUM7UUFDZixJQUFJLENBQUMsV0FBVyxHQUFHLEVBQUUsQ0FBQztRQUN0QixJQUFJLENBQUMsR0FBRyxDQUFDLGFBQWEsRUFBRSxDQUFDO1FBQ3pCLElBQUksQ0FBQyxXQUFXLEdBQUcsS0FBSyxDQUFDLElBQUksQ0FBQyxFQUFFLE1BQU0sRUFBRSxjQUFjLEVBQUUsRUFBRSxDQUFDLENBQUMsRUFBRSxDQUFDLEVBQUUsRUFBRSxDQUFDLEVBQUUsQ0FBQyxDQUFDO1FBRXhFLElBQUksQ0FBQyxJQUFJLEdBQUcsS0FBSyxDQUFDLElBQUksQ0FBQyxFQUFFLE1BQU0sRUFBRSxTQUFTLEVBQUUsRUFBRSxDQUFDLENBQUMsRUFBRSxDQUFDLEVBQUUsRUFBRTtZQUNyRCxJQUFJLFNBQVMsR0FBRyxNQUFNLENBQUMsWUFBWSxDQUFDLENBQUMsR0FBRyxDQUFDLENBQUMsRUFBRSxNQUFNLENBQUMsQ0FBQztZQUNwRCxJQUFJLEdBQUcsR0FBRztnQkFDUixJQUFJLEVBQUUsU0FBUztnQkFDZixHQUFHLEVBQUUsU0FBUyxDQUFDLE1BQU0sQ0FBQyxHQUFHLENBQUM7Z0JBQzFCLE9BQU8sRUFBRSxTQUFTLENBQUMsTUFBTSxDQUFDLElBQUksQ0FBQyxLQUFLLEVBQUUsS0FBSyxDQUFDO2dCQUM1QyxVQUFVLEVBQUUsSUFBSSxlQUFlLENBQUMsSUFBSSxDQUFDLElBQUksSUFBSSxTQUFTLENBQUMsTUFBTSxDQUFDLElBQUksQ0FBQyxJQUFJLEVBQUUsS0FBSyxDQUFDLENBQUM7Z0JBQ2hGLFNBQVMsRUFBRSxTQUFTLENBQUMsR0FBRyxFQUFFLEtBQUssQ0FBQyxJQUFJLFNBQVMsQ0FBQyxHQUFHLEVBQUUsS0FBSyxDQUFDO2dCQUN6RCxVQUFVLEVBQUUsSUFBSSxlQUFlLENBQUMsSUFBSSxDQUFDLFdBQVcsQ0FBQyxTQUFTLENBQUMsQ0FBQztnQkFDNUQsWUFBWSxFQUFFLElBQUksZUFBZSxDQUFDLEtBQUssQ0FBQztnQkFDeEMsYUFBYSxFQUFFLElBQUksZUFBZSxDQUFDLEtBQUssQ0FBQztnQkFDekMsVUFBVSxFQUFFLElBQUksZUFBZSxDQUFDLEtBQUssQ0FBQztnQkFDdEMsaUJBQWlCLEVBQUUsSUFBSSxlQUFlLENBQUMsS0FBSyxDQUFDO2dCQUM3QyxPQUFPLEVBQUUsR0FBRyxFQUFFO29CQUNaLHFDQUFxQztvQkFDckMsa0JBQWtCO29CQUNsQiw0QkFBNEI7b0JBQzVCLHlCQUF5QjtvQkFDekIsNkVBQTZFO29CQUM3RSxxQkFBcUI7b0JBQ3JCLHlCQUF5QjtvQkFDekIsNEJBQTRCO29CQUM1Qix3QkFBd0I7b0JBQ3RCLElBQUksQ0FBQyxHQUFHLENBQUMsYUFBYSxFQUFFLENBQUM7b0JBQ3pCLElBQUksQ0FBQyxHQUFHLENBQUMsWUFBWSxFQUFFLENBQUM7b0JBQzFCLFVBQVU7Z0JBRVosQ0FBQzthQUNGLENBQUM7WUFDRixHQUFHLENBQUMsVUFBVSxDQUFDLE9BQU8sQ0FBQyxTQUFTLENBQUMsR0FBRyxFQUFFLEdBQUUsSUFBSSxDQUFDLEdBQUcsQ0FBQyxZQUFZLEVBQUUsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDO1lBQ3BFLEdBQUcsQ0FBQyxhQUFhLENBQUMsT0FBTyxDQUFDLFNBQVMsQ0FBQyxHQUFHLEVBQUUsR0FBRSxJQUFJLENBQUMsR0FBRyxDQUFDLFlBQVksRUFBRSxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUM7WUFDdkUsR0FBRyxDQUFDLFlBQVksQ0FBQyxPQUFPLENBQUMsU0FBUyxDQUFDLEdBQUcsRUFBRSxHQUFFLElBQUksQ0FBQyxHQUFHLENBQUMsWUFBWSxFQUFFLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQztZQUN0RSxHQUFHLENBQUMsVUFBVSxDQUFDLE9BQU8sQ0FBQyxTQUFTLENBQUMsR0FBRyxFQUFFLEdBQUUsSUFBSSxDQUFDLEdBQUcsQ0FBQyxZQUFZLEVBQUUsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDO1lBQ3BFLEdBQUcsQ0FBQyxpQkFBaUIsQ0FBQyxPQUFPLENBQUMsU0FBUyxDQUFDLEdBQUcsRUFBRSxHQUFFLElBQUksQ0FBQyxHQUFHLENBQUMsWUFBWSxFQUFFLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQztZQUMzRSxHQUFHLENBQUMsVUFBVSxDQUFDLE9BQU8sQ0FBQyxTQUFTLENBQUMsR0FBRyxFQUFFLEdBQUUsSUFBSSxDQUFDLEdBQUcsQ0FBQyxZQUFZLEVBQUUsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDO1lBQ3BFLE9BQU8sR0FBRyxDQUFDO1FBQ2IsQ0FBQyxDQUFDLENBQUM7UUFDSCxJQUFJLENBQUMsR0FBRyxDQUFDLFlBQVksRUFBRSxDQUFDO0lBQzFCLENBQUM7SUFFRCxxQkFBcUI7SUFDckIsMkJBQTJCO0lBQzNCLElBQUk7SUFFSixTQUFTLENBQUMsS0FBYSxFQUFFLElBQVM7UUFDaEMsT0FBTyxJQUFJLENBQUMsR0FBRyxDQUFDO0lBQ2xCLENBQUM7SUFFTSxZQUFZLENBQUMsR0FBUTtRQUMxQixJQUFJLENBQUMsSUFBSSxDQUFDLEtBQUssRUFBRTtZQUNmLElBQUksQ0FBQyxHQUFHLENBQUMsVUFBVSxDQUFDLEtBQUssRUFBRTtnQkFDekIsSUFBSSxRQUFRLEdBQUcsSUFBSSxDQUFDLElBQUksQ0FBQyxJQUFJLENBQUMsQ0FBQyxDQUFDLEVBQUUsQ0FBQyxDQUFDLENBQUMsVUFBVSxDQUFDLEtBQUssQ0FBQyxDQUFDO2dCQUN2RCxJQUFJLFFBQVEsRUFBRTtvQkFDWixRQUFRLENBQUMsVUFBVSxDQUFDLEtBQUssR0FBRyxLQUFLLENBQUM7aUJBQ25DO2dCQUVELElBQUksQ0FBQyxJQUFJLEdBQUcsR0FBRyxDQUFDLElBQUksQ0FBQztnQkFDckIsR0FBRyxDQUFDLFVBQVUsQ0FBQyxLQUFLLEdBQUcsSUFBSSxDQUFDO2dCQUM1QixJQUFJLENBQUMsV0FBVyxDQUFDLElBQUksQ0FBQyxJQUFJLENBQUMsSUFBSSxDQUFDLENBQUM7YUFDbEM7WUFFRCxJQUFJLFNBQVMsR0FBRyxJQUFJLENBQUMsSUFBSSxDQUFDLEtBQUssRUFBRSxDQUFDO1lBQ2xDLElBQUksQ0FBQyxJQUFJLEdBQUcsRUFBRSxDQUFDO1lBQ2YsSUFBSSxDQUFDLEdBQUcsQ0FBQyxhQUFhLEVBQUUsQ0FBQztZQUN6QixJQUFJLENBQUMsSUFBSSxHQUFHLFNBQVMsQ0FBQztZQUN0QixJQUFJLENBQUMsR0FBRyxDQUFDLFlBQVksRUFBRSxDQUFDO1NBQ3pCO2FBQU07WUFDTCxJQUFJLENBQUMsR0FBRyxDQUFDLFVBQVUsQ0FBQyxLQUFLLEVBQUU7Z0JBQ3pCLElBQUksSUFBSSxDQUFDLFNBQVMsSUFBSSxJQUFJLENBQUMsT0FBTyxFQUFFO29CQUNsQyxJQUFJLENBQUMsU0FBUyxHQUFHLElBQUksQ0FBQztvQkFDdEIsSUFBSSxDQUFDLE9BQU8sR0FBRyxJQUFJLENBQUM7b0JBQ3BCLDJCQUEyQjtvQkFDM0IsMEJBQTBCO29CQUMxQiw2QkFBNkI7b0JBQzdCLDRCQUE0QjtvQkFDNUIsTUFBTTtpQkFDUDtnQkFFRCxJQUFJLENBQUMsSUFBSSxDQUFDLFNBQVMsRUFBRTtvQkFDbkIsSUFBSSxDQUFDLFNBQVMsR0FBRyxHQUFHLENBQUMsSUFBSSxDQUFDLEtBQUssRUFBRSxDQUFDO2lCQUNuQztxQkFBTSxJQUFJLENBQUMsSUFBSSxDQUFDLE9BQU8sSUFBSSxHQUFHLENBQUMsSUFBSSxDQUFDLE9BQU8sQ0FBQyxJQUFJLENBQUMsU0FBUyxDQUFDLEVBQUU7b0JBQzVELElBQUksQ0FBQyxPQUFPLEdBQUcsR0FBRyxDQUFDLElBQUksQ0FBQyxLQUFLLEVBQUUsQ0FBQztpQkFDakM7cUJBQU0sSUFBSSxHQUFHLENBQUMsSUFBSSxDQUFDLFFBQVEsQ0FBQyxJQUFJLENBQUMsU0FBUyxDQUFDLEVBQUU7b0JBQzVDLElBQUksQ0FBQyxPQUFPLEdBQUcsSUFBSSxDQUFDLFNBQVMsQ0FBQyxLQUFLLEVBQUUsQ0FBQztvQkFDdEMsSUFBSSxDQUFDLFNBQVMsR0FBRyxHQUFHLENBQUMsSUFBSSxDQUFDLEtBQUssRUFBRSxDQUFDO2lCQUNuQztxQkFBTTtvQkFDTCxPQUFPLENBQUMsb0JBQW9CO2lCQUM3QjtnQkFFRCx5REFBeUQ7Z0JBQ3pELDBEQUEwRDtnQkFDMUQsdUJBQXVCO2dCQUN2QixzQ0FBc0M7Z0JBQ3RDLElBQUk7Z0JBRUoscUJBQXFCO2dCQUNyQix1Q0FBdUM7Z0JBQ3ZDLElBQUk7Z0JBRUoseUJBQXlCO2dCQUV6QixJQUFJLENBQUMsZ0JBQWdCLENBQUMsSUFBSSxDQUFDLEVBQUUsS0FBSyxFQUFFLElBQUksQ0FBQyxTQUFTLEVBQUUsR0FBRyxFQUFFLElBQUksQ0FBQyxPQUFPLEVBQUUsQ0FBQyxDQUFDO2dCQUN6RSxJQUFJLENBQUMsR0FBRyxDQUFDLGFBQWEsRUFBRSxDQUFDO2FBQzFCO1NBQ0Y7SUFDSCxDQUFDO0lBRU0sWUFBWSxDQUFDLElBQVk7UUFDOUIsSUFBSSxJQUFJLENBQUMsWUFBWSxDQUFDLElBQUksQ0FBQyxFQUFFO1lBQzNCLE9BQU87U0FDUjtRQUNELElBQUksQ0FBQyxJQUFJLEdBQUcsSUFBSSxDQUFDO1FBQ2pCLElBQUksQ0FBQyxTQUFTLEdBQUcsS0FBSyxDQUFDO1FBQ3ZCLElBQUksQ0FBQyxVQUFVLEdBQUcsSUFBSSxDQUFDO1FBQ3ZCLElBQUksQ0FBQyxRQUFRLEdBQUcsS0FBSyxDQUFDO1FBRXRCLElBQUksQ0FBQyxZQUFZLEdBQUcsSUFBSSxDQUFDLFlBQVksQ0FBQyxJQUFJLENBQUMsSUFBSSxDQUFDLENBQUM7UUFFakQsSUFBSSxDQUFDLFlBQVksQ0FBQyxJQUFJLENBQUMsWUFBWSxDQUFDLE9BQU8sQ0FBQyxPQUFPLENBQUMsQ0FBQyxDQUFDO0lBQ3hELENBQUM7SUFFTSxhQUFhLENBQUMsS0FBYTtRQUNoQyxJQUFJLElBQUksQ0FBQyxhQUFhLENBQUMsS0FBSyxDQUFDLEVBQUU7WUFDN0IsT0FBTztTQUNSO1FBQ0QsSUFBSSxDQUFDLFVBQVUsR0FBRyxLQUFLLENBQUM7UUFDeEIsSUFBSSxDQUFDLFNBQVMsR0FBRyxLQUFLLENBQUM7UUFDdkIsSUFBSSxDQUFDLFVBQVUsR0FBRyxLQUFLLENBQUM7UUFDeEIsSUFBSSxDQUFDLFFBQVEsR0FBRyxJQUFJLENBQUM7UUFFckIsSUFBSSxDQUFDLFlBQVksR0FBRyxJQUFJLENBQUMsWUFBWSxDQUFDLEtBQUssQ0FBQyxLQUFLLENBQUMsQ0FBQztRQUVuRCxJQUFJLENBQUMsWUFBWSxDQUFDLElBQUksQ0FBQyxZQUFZLENBQUMsT0FBTyxDQUFDLE9BQU8sQ0FBQyxDQUFDLENBQUM7SUFDeEQsQ0FBQztJQUVNLFVBQVU7UUFDZixJQUFJLElBQUksQ0FBQyxRQUFRLEVBQUU7WUFDakIsSUFBSSxDQUFDLFFBQVEsR0FBRyxLQUFLLENBQUM7WUFDdEIsSUFBSSxDQUFDLFVBQVUsR0FBRyxLQUFLLENBQUM7WUFDeEIsSUFBSSxDQUFDLFNBQVMsR0FBRyxJQUFJLENBQUM7U0FDdkI7YUFBTSxJQUFJLElBQUksQ0FBQyxVQUFVLEVBQUU7WUFDMUIsSUFBSSxDQUFDLFFBQVEsR0FBRyxJQUFJLENBQUM7WUFDckIsSUFBSSxDQUFDLFVBQVUsR0FBRyxLQUFLLENBQUM7WUFDeEIsSUFBSSxDQUFDLFNBQVMsR0FBRyxLQUFLLENBQUM7U0FDeEI7YUFBTTtZQUNMLElBQUksQ0FBQyxRQUFRLEdBQUcsS0FBSyxDQUFDO1lBQ3RCLElBQUksQ0FBQyxVQUFVLEdBQUcsSUFBSSxDQUFDO1lBQ3ZCLElBQUksQ0FBQyxTQUFTLEdBQUcsS0FBSyxDQUFDO1NBQ3hCO1FBQ0QsSUFBSSxDQUFDLEdBQUcsQ0FBQyxZQUFZLEVBQUUsQ0FBQztJQUMxQixDQUFDO0lBRU0sUUFBUTtRQUNiLElBQUksSUFBSSxDQUFDLGVBQWUsRUFBRTtZQUN4QixPQUFPO1NBQ1I7UUFDRCxJQUFJLElBQUksQ0FBQyxRQUFRLEVBQUU7WUFDakIsSUFBSSxDQUFDLFlBQVksR0FBRyxJQUFJLENBQUMsWUFBWSxDQUFDLFFBQVEsQ0FBQyxDQUFDLEVBQUUsT0FBTyxDQUFDLENBQUM7WUFDM0QsSUFBSSxDQUFDLFlBQVksQ0FBQyxJQUFJLENBQUMsWUFBWSxDQUFDLE9BQU8sQ0FBQyxPQUFPLENBQUMsQ0FBQyxDQUFDO1NBQ3ZEO1FBQ0QsSUFBSSxJQUFJLENBQUMsVUFBVSxFQUFFO1lBQ25CLElBQUksQ0FBQyxZQUFZLEdBQUcsSUFBSSxDQUFDLFlBQVksQ0FBQyxRQUFRLENBQUMsQ0FBQyxFQUFFLE1BQU0sQ0FBQyxDQUFDO1lBQzFELElBQUksQ0FBQyxZQUFZLENBQUMsSUFBSSxDQUFDLFlBQVksQ0FBQyxPQUFPLENBQUMsT0FBTyxDQUFDLENBQUMsQ0FBQztTQUN2RDtRQUNELElBQUksSUFBSSxDQUFDLFNBQVMsRUFBRTtZQUNsQixJQUFJLENBQUMsU0FBUyxHQUFHLElBQUksQ0FBQyxTQUFTLENBQUMsR0FBRyxDQUFDLENBQUMsQ0FBQyxFQUFFLENBQUMsQ0FBQyxHQUFHLEVBQUUsQ0FBQyxDQUFDO1lBQ2pELElBQUksQ0FBQyxHQUFHLENBQUMsWUFBWSxFQUFFLENBQUM7U0FDekI7SUFDSCxDQUFDO0lBRU0sSUFBSTtRQUNULElBQUksSUFBSSxDQUFDLGNBQWMsRUFBRTtZQUN2QixPQUFPO1NBQ1I7UUFDRCxJQUFJLElBQUksQ0FBQyxRQUFRLEVBQUU7WUFDakIsSUFBSSxDQUFDLFlBQVksR0FBRyxJQUFJLENBQUMsWUFBWSxDQUFDLEdBQUcsQ0FBQyxDQUFDLEVBQUUsT0FBTyxDQUFDLENBQUM7WUFDdEQsSUFBSSxDQUFDLFlBQVksQ0FBQyxJQUFJLENBQUMsWUFBWSxDQUFDLE9BQU8sQ0FBQyxPQUFPLENBQUMsQ0FBQyxDQUFDO1NBQ3ZEO1FBQ0QsSUFBSSxJQUFJLENBQUMsVUFBVSxFQUFFO1lBQ25CLElBQUksQ0FBQyxZQUFZLEdBQUcsSUFBSSxDQUFDLFlBQVksQ0FBQyxHQUFHLENBQUMsQ0FBQyxFQUFFLE1BQU0sQ0FBQyxDQUFDO1lBQ3JELElBQUksQ0FBQyxZQUFZLENBQUMsSUFBSSxDQUFDLFlBQVksQ0FBQyxPQUFPLENBQUMsT0FBTyxDQUFDLENBQUMsQ0FBQztTQUN2RDtRQUNELElBQUksSUFBSSxDQUFDLFNBQVMsRUFBRTtZQUNsQixJQUFJLENBQUMsU0FBUyxHQUFHLElBQUksQ0FBQyxTQUFTLENBQUMsR0FBRyxDQUFDLENBQUMsQ0FBQyxFQUFFLENBQUMsQ0FBQyxHQUFHLEVBQUUsQ0FBQyxDQUFDO1lBQ2pELElBQUksQ0FBQyxHQUFHLENBQUMsWUFBWSxFQUFFLENBQUM7U0FDekI7SUFDSCxDQUFDO21HQTFXVSxzQkFBc0I7NEZBQXRCLHNCQUFzQiw0RkFHZCxnQkFBZ0I7WUNkckMsOEJBQXNDLGFBQUEsb0JBQUE7WUFFbEIsdUdBQVMsZ0JBQVksSUFBQztZQUFDLFlBQStCO1lBQUEsaUJBQWE7WUFDL0UsOEJBQThDLG9CQUFBO1lBQ1csdUdBQVMsY0FBVSxJQUFDO1lBQUMsaUJBQUM7WUFBQSxpQkFBYTtZQUN4RixxQ0FBcUU7WUFBakIsdUdBQVMsVUFBTSxJQUFDO1lBQUMsaUJBQUM7WUFBQSxpQkFBYSxFQUFBLEVBQUE7WUFHM0YsOEJBQW9DO1lBQ2hDLDRGQWdDZTtZQUNmLDJGQU9lO1lBQ2YsMkZBT2U7WUFDbkIsaUJBQU0sRUFBQTs7WUF4RGlDLGVBQStCO1lBQS9CLHdFQUErQjtZQUV0QyxlQUE0QjtZQUE1Qiw4Q0FBNEI7WUFDNUIsZUFBMkI7WUFBM0IsNkNBQTJCO1lBSXhDLGVBQWM7WUFBZCxtQ0FBYztZQWlDZCxlQUFlO1lBQWYsb0NBQWU7WUFRZixlQUFnQjtZQUFoQixxQ0FBZ0I7Ozt1RkR2QzFCLHNCQUFzQjtjQU5sQyxTQUFTOzJCQUNFLGdCQUFnQixtQkFHVCx1QkFBdUIsQ0FBQyxNQUFNO29FQUl0QyxJQUFJO2tCQUFaLEtBQUs7WUFDdUQsS0FBSztrQkFBakUsS0FBSzttQkFBQyxFQUFDLFNBQVMsRUFBRSxnQkFBZ0IsRUFBRSxLQUFLLEVBQUUsY0FBYyxFQUFDO1lBQ2xELFNBQVM7a0JBQWpCLEtBQUs7WUFDRyxPQUFPO2tCQUFmLEtBQUs7WUFHTyxHQUFHO2tCQUFmLEtBQUs7WUFVTyxHQUFHO2tCQUFmLEtBQUs7WUFVRyxTQUFTO2tCQUFqQixLQUFLO1lBRUksV0FBVztrQkFBcEIsTUFBTTtZQUNHLGdCQUFnQjtrQkFBekIsTUFBTSIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7IGJvb2xlYW5BdHRyaWJ1dGUsIENoYW5nZURldGVjdGlvblN0cmF0ZWd5LCBDaGFuZ2VEZXRlY3RvclJlZiwgQ29tcG9uZW50LCBFdmVudEVtaXR0ZXIsIElucHV0LCBPbkluaXQsIE91dHB1dCB9IGZyb20gJ0Bhbmd1bGFyL2NvcmUnO1xyXG5pbXBvcnQgbW9tZW50LCB7IGlzTW9tZW50LCBNb21lbnQgfSBmcm9tICdtb21lbnQnO1xyXG5pbXBvcnQgeyBPYnNlcnZhYmxlVmFsdWUsIFV0aWwgfSBmcm9tICdtcmQtY29yZSc7XHJcbmltcG9ydCB7IE1yZERhdHVtVXRpbCB9IGZyb20gJy4uLy4uLy4uLy4uL2NvbW1vbi91dGlsL2RhdHVtLnV0aWwnO1xyXG5cclxuQENvbXBvbmVudCh7XHJcbiAgc2VsZWN0b3I6ICdtcmQtZGF0ZXBpY2tlcicsXHJcbiAgdGVtcGxhdGVVcmw6ICcuL21yZC1kYXRlcGlja2VyLmNvbXBvbmVudC5odG1sJyxcclxuICBzdHlsZVVybHM6IFsnLi9tcmQtZGF0ZXBpY2tlci5jb21wb25lbnQuc2NzcyddLFxyXG4gIGNoYW5nZURldGVjdGlvbjogQ2hhbmdlRGV0ZWN0aW9uU3RyYXRlZ3kuT25QdXNoXHJcbn0pXHJcbmV4cG9ydCBjbGFzcyBNcmREYXRlcGlja2VyQ29tcG9uZW50IGltcGxlbWVudHMgT25Jbml0IHtcclxuXHJcbiAgQElucHV0KCkgZGF0ZTogc3RyaW5nIHwgTW9tZW50IHwgbnVsbCA9IG51bGw7XHJcbiAgQElucHV0KHt0cmFuc2Zvcm06IGJvb2xlYW5BdHRyaWJ1dGUsIGFsaWFzOiAncmFuZ2UtcGlja2VyJ30pIHJhbmdlOiBib29sZWFuID0gZmFsc2U7XHJcbiAgQElucHV0KCkgc3RhcnREYXRlOiBNb21lbnQgfCBudWxsID0gbnVsbDtcclxuICBASW5wdXQoKSBlbmREYXRlOiBNb21lbnQgfCBudWxsID0gbnVsbDtcclxuXHJcbiAgLyoqIEZydWVoZXN0ZXMgd2FlaGxiYXJlcyBEYXR1bTogTW9tZW50LCBEYXRlIG9kZXIgVGV4dCAoXCIwMS4wMS4yMDAwXCIsIFwiMjAwMC0wMS0wMVwiKSAqL1xyXG4gIEBJbnB1dCgpIHNldCBtaW4od2VydDogTXJkRGF0dW1zZ3JlbnplKSB7XHJcbiAgICB0aGlzLl9taW4gPSBNcmREYXR1bVV0aWwuZ3JlbnplKHdlcnQpO1xyXG4gICAgdGhpcy5zcGVycmVuQWt0dWFsaXNpZXJlbigpO1xyXG4gIH1cclxuICBnZXQgbWluKCk6IE1vbWVudCB8IG51bGwge1xyXG4gICAgcmV0dXJuIHRoaXMuX21pbjtcclxuICB9XHJcbiAgcHJpdmF0ZSBfbWluOiBNb21lbnQgfCBudWxsID0gbnVsbDtcclxuXHJcbiAgLyoqIFNwYWV0ZXN0ZXMgd2FlaGxiYXJlcyBEYXR1bTogTW9tZW50LCBEYXRlIG9kZXIgVGV4dCAoXCIzMS4xMi4yMDMwXCIsIFwiMjAzMC0xMi0zMVwiKSAqL1xyXG4gIEBJbnB1dCgpIHNldCBtYXgod2VydDogTXJkRGF0dW1zZ3JlbnplKSB7XHJcbiAgICB0aGlzLl9tYXggPSBNcmREYXR1bVV0aWwuZ3JlbnplKHdlcnQpO1xyXG4gICAgdGhpcy5zcGVycmVuQWt0dWFsaXNpZXJlbigpO1xyXG4gIH1cclxuICBnZXQgbWF4KCk6IE1vbWVudCB8IG51bGwge1xyXG4gICAgcmV0dXJuIHRoaXMuX21heDtcclxuICB9XHJcbiAgcHJpdmF0ZSBfbWF4OiBNb21lbnQgfCBudWxsID0gbnVsbDtcclxuXHJcbiAgLyoqIEFuc2ljaHQgYmVpbSBPZWZmbmVuOiBUYWdlIChgbW9udGhgKSwgTW9uYXRlIGVpbmVzIEphaHJlcyAoYHllYXJgKSBvZGVyIEphaHJlIChgbXVsdGkteWVhcmAsIHouIEIuIGZ1ZXJzIEdlYnVydHNkYXR1bSkgKi9cclxuICBASW5wdXQoKSBzdGFydFZpZXc6IE1yZERhdGVwaWNrZXJBbnNpY2h0ID0gJ21vbnRoJztcclxuXHJcbiAgQE91dHB1dCgpIGRhdGVDaGFuZ2VkID0gbmV3IEV2ZW50RW1pdHRlcjxNb21lbnQ+KCk7XHJcbiAgQE91dHB1dCgpIGRhdGVSYW5nZUNoYW5nZWQgPSBuZXcgRXZlbnRFbWl0dGVyPHsgc3RhcnQ6IE1vbWVudCB8IG51bGwsIGVuZDogTW9tZW50IHwgbnVsbCB9PigpO1xyXG5cclxuICBwdWJsaWMgcGxhY2Vob2xkZXI6IHN0cmluZ1tdID0gW107XHJcbiAgcHVibGljIGRheXM6IERheVtdID0gW107XHJcblxyXG4gIHB1YmxpYyBlbmRIb3ZlckRhdGU6IE1vbWVudCB8IG51bGwgPSBudWxsO1xyXG4gIFxyXG4gIHB1YmxpYyBtb250aEluZGV4OiBudW1iZXIgPSAwO1xyXG4gIHB1YmxpYyBtb250aHM6IHN0cmluZ1tdID0gWydKQU4nLCAnRkVCJywgJ03DhFInLCAnQVBSJywgJ01BSScsICdKVU4nLCAnSlVMJywgJ0FVRycsICdTRVAnLCAnT0tUJywgJ05PVicsICdERVonXTtcclxuICBwdWJsaWMgZnVsbE1vbnRoczogc3RyaW5nW10gPSBbJ0phbnVhcicsICdGZWJydWFyJywgJ03DpHJ6JywgJ0FwcmlsJywgJ01haScsICdKdW5pJywgJ0p1bGknLCAnQXVndXN0JywgJ1NlcHRlbWJlcicsICdPa3RvYmVyJywgJ05vdmVtYmVyJywgJ0RlemVtYmVyJ107XHJcbiAgcHVibGljIHllYXI6IG51bWJlciA9IDA7XHJcbiAgcHVibGljIHllYXJSYW5nZTogbnVtYmVyW10gPSBbXTtcclxuXHJcbiAgcHVibGljIHNob3dEYXlzOiBib29sZWFuID0gdHJ1ZTtcclxuICBwdWJsaWMgc2hvd01vbnRoczogYm9vbGVhbiA9IGZhbHNlO1xyXG4gIHB1YmxpYyBzaG93WWVhcnM6IGJvb2xlYW4gPSBmYWxzZTtcclxuXHJcbiAgcHJpdmF0ZSB0b2RheTogTW9tZW50ID0gbW9tZW50KCkudXRjKHRydWUpO1xyXG4gIHByaXZhdGUgY2FsZW5kYXJEYXRlOiBNb21lbnQgPSBtb21lbnQoKS51dGModHJ1ZSk7XHJcbiAgXHJcbiAgY29uc3RydWN0b3IoXHJcbiAgICBwcml2YXRlIGNkcjogQ2hhbmdlRGV0ZWN0b3JSZWZcclxuICApIHt9XHJcblxyXG4gIC8vIEluIG5nT25Jbml0IHN0YXR0IG5nQWZ0ZXJWaWV3SW5pdDogS2FsZW5kZXIgdW5kIEphaHJlIHN0ZWhlbiBiZWltIGVyc3RlbiBSZW5kZXJuIGZlc3QgKHNvbnN0IE5HMDEwMCBhdXNzZXJoYWxiIGRlcyBPdmVybGF5cylcclxuICBuZ09uSW5pdCgpOiB2b2lkIHtcclxuICAgIGlmICghdGhpcy5yYW5nZSkge1xyXG4gICAgICB0aGlzLmRhdGUgPSB0aGlzLmNoZWNrRGF0ZSh0aGlzLmRhdGUpO1xyXG5cclxuICAgICAgaWYgKFV0aWwuaXNEZWZpbmVkKHRoaXMuZGF0ZSkgJiYgdGhpcy5kYXRlLmlzVmFsaWQoKSkge1xyXG4gICAgICAgIHRoaXMuY2FsZW5kYXJEYXRlID0gdGhpcy5kYXRlLmNsb25lKCkudXRjKHRydWUpO1xyXG4gICAgICB9XHJcbiAgICB9IGVsc2Uge1xyXG4gICAgICB0aGlzLnN0YXJ0RGF0ZSA9IHRoaXMuY2hlY2tEYXRlKHRoaXMuc3RhcnREYXRlKTtcclxuICAgICAgdGhpcy5lbmREYXRlID0gdGhpcy5jaGVja0RhdGUodGhpcy5lbmREYXRlKTtcclxuXHJcbiAgICAgIGlmIChVdGlsLmlzRGVmaW5lZCh0aGlzLnN0YXJ0RGF0ZSkgJiYgdGhpcy5zdGFydERhdGUuaXNWYWxpZCgpKSB7XHJcbiAgICAgICAgdGhpcy5jYWxlbmRhckRhdGUgPSB0aGlzLnN0YXJ0RGF0ZS5jbG9uZSgpLnV0Yyh0cnVlKTtcclxuICAgICAgfSBlbHNlIGlmIChVdGlsLmlzRGVmaW5lZCh0aGlzLmVuZERhdGUpICYmIHRoaXMuZW5kRGF0ZS5pc1ZhbGlkKCkpIHtcclxuICAgICAgICB0aGlzLmNhbGVuZGFyRGF0ZSA9IHRoaXMuZW5kRGF0ZS5jbG9uZSgpLnV0Yyh0cnVlKTtcclxuICAgICAgfVxyXG4gICAgfVxyXG5cclxuICAgIC8vIE9obmUgRGF0dW0gb2VmZm5ldCBkZXIgS2FsZW5kZXIgYmVpIGhldXRlOyBsaWVndCBoZXV0ZSBhdXNzZXJoYWxiIGRlciBHcmVuemVuLCBhbiBkZXIgbmFlY2hzdGVuIEdyZW56ZVxyXG4gICAgY29uc3Qgb2huZURhdHVtOiBib29sZWFuID0gdGhpcy5yYW5nZSA/ICFVdGlsLmlzRGVmaW5lZCh0aGlzLnN0YXJ0RGF0ZSkgJiYgIVV0aWwuaXNEZWZpbmVkKHRoaXMuZW5kRGF0ZSkgOiAhVXRpbC5pc0RlZmluZWQodGhpcy5kYXRlKTtcclxuICAgIGlmIChvaG5lRGF0dW0pIHtcclxuICAgICAgaWYgKFV0aWwuaXNEZWZpbmVkKHRoaXMuX21pbikgJiYgdGhpcy5jYWxlbmRhckRhdGUuaXNCZWZvcmUodGhpcy5fbWluLCAnZGF5JykpIHtcclxuICAgICAgICB0aGlzLmNhbGVuZGFyRGF0ZSA9IHRoaXMuX21pbi5jbG9uZSgpO1xyXG4gICAgICB9IGVsc2UgaWYgKFV0aWwuaXNEZWZpbmVkKHRoaXMuX21heCkgJiYgdGhpcy5jYWxlbmRhckRhdGUuaXNBZnRlcih0aGlzLl9tYXgsICdkYXknKSkge1xyXG4gICAgICAgIHRoaXMuY2FsZW5kYXJEYXRlID0gdGhpcy5fbWF4LmNsb25lKCk7XHJcbiAgICAgIH1cclxuICAgIH1cclxuXHJcbiAgICB0aGlzLmluaXRDYWxlbmRhcih0aGlzLmNhbGVuZGFyRGF0ZS5zdGFydE9mKCdtb250aCcpKTtcclxuXHJcbiAgICB0aGlzLmluaXRZZWFyUmFuZ2UoKTtcclxuXHJcbiAgICB0aGlzLnNob3dEYXlzID0gdGhpcy5zdGFydFZpZXcgPT09ICdtb250aCc7XHJcbiAgICB0aGlzLnNob3dNb250aHMgPSB0aGlzLnN0YXJ0VmlldyA9PT0gJ3llYXInO1xyXG4gICAgdGhpcy5zaG93WWVhcnMgPSB0aGlzLnN0YXJ0VmlldyA9PT0gJ211bHRpLXllYXInO1xyXG5cclxuICAgIHRoaXMuY2RyLm1hcmtGb3JDaGVjaygpO1xyXG4gIH1cclxuXHJcbiAgcHJpdmF0ZSBjaGVja0RhdGUoZGF0ZVZhbHVlOiBzdHJpbmd8TW9tZW50fG51bGwpOiBNb21lbnR8bnVsbCB7XHJcbiAgICBpZiAoIVV0aWwuaXNEZWZpbmVkKGRhdGVWYWx1ZSkpIHtcclxuICAgICAgcmV0dXJuIG51bGw7XHJcbiAgICB9XHJcbiAgICBpZiAoIWlzTW9tZW50KGRhdGVWYWx1ZSkpIHtcclxuICAgICAgZGF0ZVZhbHVlID0gbW9tZW50KGRhdGVWYWx1ZSwgJ0RELk1NLllZWVknKS51dGModHJ1ZSk7XHJcbiAgICB9IGVsc2UgaWYgKCFkYXRlVmFsdWUuaXNWYWxpZCgpKSB7XHJcbiAgICAgIGRhdGVWYWx1ZSA9IG1vbWVudCgpLnV0Yyh0cnVlKTtcclxuICAgIH1cclxuICAgIHJldHVybiBkYXRlVmFsdWU7XHJcbiAgfVxyXG5cclxuICAvKiogSmFocmVzc2VpdGUgbWl0IGRlbSBKYWhyLCBiZWkgZGVtIGRlciBLYWxlbmRlciBzdGVodCAoRGF0dW0sIHNvbnN0IGhldXRlIGJ6dy4gZGllIG5hZWNoc3RlIEdyZW56ZSkgKi9cclxuICBwcml2YXRlIGluaXRZZWFyUmFuZ2UoKTogdm9pZCB7XHJcbiAgICBsZXQgdG9kYXlZZWFyID0gdGhpcy50b2RheS55ZWFyKCk7XHJcbiAgICB0aGlzLnllYXJSYW5nZSA9IEFycmF5LmZyb20oeyBsZW5ndGg6IDE1IH0sIChfLCBpKSA9PiB0b2RheVllYXIgLSA3ICsgaSk7XHJcblxyXG4gICAgbGV0IGNhbGVuZGFyWWVhciA9IHRoaXMuY2FsZW5kYXJEYXRlLnllYXIoKTtcclxuICAgIHdoaWxlIChjYWxlbmRhclllYXIgPCB0aGlzLnllYXJSYW5nZVswXSkge1xyXG4gICAgICB0aGlzLnllYXJSYW5nZSA9IHRoaXMueWVhclJhbmdlLm1hcCh5ID0+IHkgLSAxNSk7XHJcbiAgICB9XHJcbiAgICB3aGlsZSAoY2FsZW5kYXJZZWFyID4gdGhpcy55ZWFyUmFuZ2VbdGhpcy55ZWFyUmFuZ2UubGVuZ3RoIC0gMV0pIHtcclxuICAgICAgdGhpcy55ZWFyUmFuZ2UgPSB0aGlzLnllYXJSYW5nZS5tYXAoeSA9PiB5ICsgMTUpO1xyXG4gICAgfVxyXG4gICAgdGhpcy5jZHIubWFya0ZvckNoZWNrKCk7XHJcbiAgfVxyXG5cclxuICBwcml2YXRlIHRhZ0dlc3BlcnJ0KHRhZzogTW9tZW50KTogYm9vbGVhbiB7XHJcbiAgICByZXR1cm4gKFV0aWwuaXNEZWZpbmVkKHRoaXMuX21pbikgJiYgdGFnLmlzQmVmb3JlKHRoaXMuX21pbiwgJ2RheScpKSB8fCAoVXRpbC5pc0RlZmluZWQodGhpcy5fbWF4KSAmJiB0YWcuaXNBZnRlcih0aGlzLl9tYXgsICdkYXknKSk7XHJcbiAgfVxyXG5cclxuICAvKiogTW9uYXQgaW0gYW5nZXplaWd0ZW4gSmFociwgZGVyIGtlaW5lbiB3YWVobGJhcmVuIFRhZyBlbnRoYWVsdCAqL1xyXG4gIHB1YmxpYyBtb25hdEdlc3BlcnJ0KG1vbmF0OiBudW1iZXIpOiBib29sZWFuIHtcclxuICAgIGNvbnN0IGJlZ2lubjogTW9tZW50ID0gbW9tZW50LnV0YyhbdGhpcy55ZWFyLCBtb25hdCwgMV0pO1xyXG4gICAgY29uc3QgZW5kZTogTW9tZW50ID0gYmVnaW5uLmNsb25lKCkuZW5kT2YoJ21vbnRoJyk7XHJcbiAgICByZXR1cm4gKFV0aWwuaXNEZWZpbmVkKHRoaXMuX21pbikgJiYgZW5kZS5pc0JlZm9yZSh0aGlzLl9taW4sICdkYXknKSkgfHwgKFV0aWwuaXNEZWZpbmVkKHRoaXMuX21heCkgJiYgYmVnaW5uLmlzQWZ0ZXIodGhpcy5fbWF4LCAnZGF5JykpO1xyXG4gIH1cclxuXHJcbiAgcHVibGljIGphaHJHZXNwZXJydChqYWhyOiBudW1iZXIpOiBib29sZWFuIHtcclxuICAgIHJldHVybiAoVXRpbC5pc0RlZmluZWQodGhpcy5fbWluKSAmJiBqYWhyIDwgdGhpcy5fbWluLnllYXIoKSkgfHwgKFV0aWwuaXNEZWZpbmVkKHRoaXMuX21heCkgJiYgamFociA+IHRoaXMuX21heC55ZWFyKCkpO1xyXG4gIH1cclxuXHJcbiAgLyoqIFp1cnVlY2sgZnVlaHJ0IG51ciBkb3J0aGluLCB3byBub2NoIGV0d2FzIHdhZWhsYmFyIGlzdCAqL1xyXG4gIHB1YmxpYyBnZXQgenVydWVja0dlc3BlcnJ0KCk6IGJvb2xlYW4ge1xyXG4gICAgaWYgKHRoaXMuc2hvd1llYXJzKSB7XHJcbiAgICAgIHJldHVybiB0aGlzLmphaHJHZXNwZXJydCh0aGlzLnllYXJSYW5nZVswXSAtIDEpO1xyXG4gICAgfVxyXG4gICAgaWYgKHRoaXMuc2hvd01vbnRocykge1xyXG4gICAgICByZXR1cm4gdGhpcy5qYWhyR2VzcGVycnQodGhpcy55ZWFyIC0gMSk7XHJcbiAgICB9XHJcbiAgICByZXR1cm4gVXRpbC5pc0RlZmluZWQodGhpcy5fbWluKSAmJiB0aGlzLmNhbGVuZGFyRGF0ZS5jbG9uZSgpLnN0YXJ0T2YoJ21vbnRoJykuaXNTYW1lT3JCZWZvcmUodGhpcy5fbWluLCAnZGF5Jyk7XHJcbiAgfVxyXG5cclxuICBwdWJsaWMgZ2V0IHdlaXRlckdlc3BlcnJ0KCk6IGJvb2xlYW4ge1xyXG4gICAgaWYgKHRoaXMuc2hvd1llYXJzKSB7XHJcbiAgICAgIHJldHVybiB0aGlzLmphaHJHZXNwZXJydCh0aGlzLnllYXJSYW5nZVt0aGlzLnllYXJSYW5nZS5sZW5ndGggLSAxXSArIDEpO1xyXG4gICAgfVxyXG4gICAgaWYgKHRoaXMuc2hvd01vbnRocykge1xyXG4gICAgICByZXR1cm4gdGhpcy5qYWhyR2VzcGVycnQodGhpcy55ZWFyICsgMSk7XHJcbiAgICB9XHJcbiAgICByZXR1cm4gVXRpbC5pc0RlZmluZWQodGhpcy5fbWF4KSAmJiB0aGlzLmNhbGVuZGFyRGF0ZS5jbG9uZSgpLmVuZE9mKCdtb250aCcpLmlzU2FtZU9yQWZ0ZXIodGhpcy5fbWF4LCAnZGF5Jyk7XHJcbiAgfVxyXG5cclxuICAvKiogR3JlbnplbiBrb2VubmVuIHNpY2ggbmFjaCBkZW0gT2VmZm5lbiBhZW5kZXJuOyBkaWUgYW5nZXplaWd0ZW4gVGFnZSBmb2xnZW4gaWhuZW4gKi9cclxuICBwcml2YXRlIHNwZXJyZW5Ba3R1YWxpc2llcmVuKCk6IHZvaWQge1xyXG4gICAgdGhpcy5kYXlzLmZvckVhY2goKHRhZzogRGF5KSA9PiB0YWcuaXNEaXNhYmxlZC52YWx1ZSA9IHRoaXMudGFnR2VzcGVycnQodGFnLmRhdGUpKTtcclxuICAgIHRoaXMuY2RyLm1hcmtGb3JDaGVjaygpO1xyXG4gIH1cclxuXHJcbiAgcHJpdmF0ZSBpbml0Q2FsZW5kYXIoc3RhcnRPZk1vbnRoOiBNb21lbnQpOiB2b2lkIHtcclxuICAgIGxldCBzdGFydERheU9mV2VlayA9IChzdGFydE9mTW9udGguY2xvbmUoKS53ZWVrZGF5KCkgKyA2KSAlIDc7IC8vIEFkanVzdCB0byBzdGFydCBvbiBNb25kYXk7XHJcbiAgICBsZXQgbW9udGhEYXlzID0gc3RhcnRPZk1vbnRoLmNsb25lKCkuZGF5c0luTW9udGgoKTtcclxuXHJcbiAgICB0aGlzLm1vbnRoSW5kZXggPSBzdGFydE9mTW9udGguY2xvbmUoKS5tb250aCgpO1xyXG4gICAgdGhpcy55ZWFyID0gc3RhcnRPZk1vbnRoLmNsb25lKCkueWVhcigpO1xyXG5cclxuICAgIHRoaXMuZGF5cyA9IFtdO1xyXG4gICAgdGhpcy5wbGFjZWhvbGRlciA9IFtdO1xyXG4gICAgdGhpcy5jZHIuZGV0ZWN0Q2hhbmdlcygpO1xyXG4gICAgdGhpcy5wbGFjZWhvbGRlciA9IEFycmF5LmZyb20oeyBsZW5ndGg6IHN0YXJ0RGF5T2ZXZWVrIH0sIChfLCBpKSA9PiAnJyk7XHJcbiAgICBcclxuICAgIHRoaXMuZGF5cyA9IEFycmF5LmZyb20oeyBsZW5ndGg6IG1vbnRoRGF5cyB9LCAoXywgaSkgPT4ge1xyXG4gICAgICBsZXQgZGF5TW9tZW50ID0gbW9tZW50KHN0YXJ0T2ZNb250aCkuYWRkKGksICdkYXlzJyk7XHJcbiAgICAgIGxldCBkYXkgPSB7XHJcbiAgICAgICAgZGF0ZTogZGF5TW9tZW50LFxyXG4gICAgICAgIGRheTogZGF5TW9tZW50LmZvcm1hdCgnRCcpLFxyXG4gICAgICAgIGlzVG9kYXk6IGRheU1vbWVudC5pc1NhbWUodGhpcy50b2RheSwgJ2RheScpLFxyXG4gICAgICAgIGlzU2VsZWN0ZWQ6IG5ldyBPYnNlcnZhYmxlVmFsdWUodGhpcy5kYXRlICYmIGRheU1vbWVudC5pc1NhbWUodGhpcy5kYXRlLCAnZGF5JykpLFxyXG4gICAgICAgIGlzV2Vla2VuZDogZGF5TW9tZW50LmRheSgpID09PSAwIHx8IGRheU1vbWVudC5kYXkoKSA9PT0gNixcclxuICAgICAgICBpc0Rpc2FibGVkOiBuZXcgT2JzZXJ2YWJsZVZhbHVlKHRoaXMudGFnR2VzcGVycnQoZGF5TW9tZW50KSksXHJcbiAgICAgICAgYmV0d2VlblJhbmdlOiBuZXcgT2JzZXJ2YWJsZVZhbHVlKGZhbHNlKSxcclxuICAgICAgICByYW5nZVNlbGVjdGVkOiBuZXcgT2JzZXJ2YWJsZVZhbHVlKGZhbHNlKSxcclxuICAgICAgICByYW5nZUhvdmVyOiBuZXcgT2JzZXJ2YWJsZVZhbHVlKGZhbHNlKSxcclxuICAgICAgICByYW5nZUhvdmVyQmV0d2VlbjogbmV3IE9ic2VydmFibGVWYWx1ZShmYWxzZSksXHJcbiAgICAgICAgY2hhbmdlZDogKCkgPT4ge1xyXG4gICAgICAgICAgLy8gbGV0IHRlbXBBcnJheSA9IHRoaXMuZGF5cy5zbGljZSgpO1xyXG4gICAgICAgICAgLy8gdGhpcy5kYXlzID0gW107XHJcbiAgICAgICAgICAvLyB0aGlzLmNkci5kZXRlY3RDaGFuZ2VzKCk7XHJcbiAgICAgICAgICAvLyB0aGlzLmRheXMgPSB0ZW1wQXJyYXk7XHJcbiAgICAgICAgICAvLyB0aGlzLmRheXMgPSBbLi4udGhpcy5kYXlzXTsgLy8gVHJpZ2dlciBjaGFuZ2UgZGV0ZWN0aW9uIGZvciB0aGUgZGF5cyBhcnJheVxyXG4gICAgICAgICAgLy8gc2V0VGltZW91dCgoKSA9PiB7XHJcbiAgICAgICAgICAvLyB0aGlzLnNob3dEYXlzID0gZmFsc2U7XHJcbiAgICAgICAgICAvLyB0aGlzLmNkci5kZXRlY3RDaGFuZ2VzKCk7XHJcbiAgICAgICAgICAvLyB0aGlzLnNob3dEYXlzID0gdHJ1ZTtcclxuICAgICAgICAgICAgdGhpcy5jZHIuZGV0ZWN0Q2hhbmdlcygpO1xyXG4gICAgICAgICAgICB0aGlzLmNkci5tYXJrRm9yQ2hlY2soKTsgXHJcbiAgICAgICAgICAvLyB9LDEwMCk7XHJcbiAgICAgICAgICBcclxuICAgICAgICB9XHJcbiAgICAgIH07XHJcbiAgICAgIGRheS5pc1NlbGVjdGVkLmNoYW5nZWQuc3Vic2NyaWJlKCgpID0+IHt0aGlzLmNkci5tYXJrRm9yQ2hlY2soKTsgfSk7XHJcbiAgICAgIGRheS5yYW5nZVNlbGVjdGVkLmNoYW5nZWQuc3Vic2NyaWJlKCgpID0+IHt0aGlzLmNkci5tYXJrRm9yQ2hlY2soKTsgfSk7XHJcbiAgICAgIGRheS5iZXR3ZWVuUmFuZ2UuY2hhbmdlZC5zdWJzY3JpYmUoKCkgPT4ge3RoaXMuY2RyLm1hcmtGb3JDaGVjaygpOyB9KTtcclxuICAgICAgZGF5LnJhbmdlSG92ZXIuY2hhbmdlZC5zdWJzY3JpYmUoKCkgPT4ge3RoaXMuY2RyLm1hcmtGb3JDaGVjaygpOyB9KTtcclxuICAgICAgZGF5LnJhbmdlSG92ZXJCZXR3ZWVuLmNoYW5nZWQuc3Vic2NyaWJlKCgpID0+IHt0aGlzLmNkci5tYXJrRm9yQ2hlY2soKTsgfSk7XHJcbiAgICAgIGRheS5pc0Rpc2FibGVkLmNoYW5nZWQuc3Vic2NyaWJlKCgpID0+IHt0aGlzLmNkci5tYXJrRm9yQ2hlY2soKTsgfSk7XHJcbiAgICAgIHJldHVybiBkYXk7XHJcbiAgICB9KTtcclxuICAgIHRoaXMuY2RyLm1hcmtGb3JDaGVjaygpO1xyXG4gIH1cclxuXHJcbiAgLy8gZ2V0RGF5cygpOiBEYXlbXSB7XHJcbiAgLy8gICByZXR1cm4gWy4uLnRoaXMuZGF5c107XHJcbiAgLy8gfVxyXG5cclxuICB0cmFja0J5SWQoaW5kZXg6IG51bWJlciwgaXRlbTogRGF5KSB7XHJcbiAgICByZXR1cm4gaXRlbS5kYXk7XHJcbiAgfVxyXG5cclxuICBwdWJsaWMgZGF0ZVNlbGVjdGVkKGRheTogRGF5KTogdm9pZCB7XHJcbiAgICBpZiAoIXRoaXMucmFuZ2UpIHtcclxuICAgICAgaWYgKCFkYXkuaXNEaXNhYmxlZC52YWx1ZSkge1xyXG4gICAgICAgIGxldCBzZWxlY3RlZCA9IHRoaXMuZGF5cy5maW5kKGQgPT4gZC5pc1NlbGVjdGVkLnZhbHVlKTtcclxuICAgICAgICBpZiAoc2VsZWN0ZWQpIHtcclxuICAgICAgICAgIHNlbGVjdGVkLmlzU2VsZWN0ZWQudmFsdWUgPSBmYWxzZTtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHRoaXMuZGF0ZSA9IGRheS5kYXRlO1xyXG4gICAgICAgIGRheS5pc1NlbGVjdGVkLnZhbHVlID0gdHJ1ZTtcclxuICAgICAgICB0aGlzLmRhdGVDaGFuZ2VkLmVtaXQodGhpcy5kYXRlKTtcclxuICAgICAgfVxyXG4gICAgXHJcbiAgICAgIGxldCB0ZW1wQXJyYXkgPSB0aGlzLmRheXMuc2xpY2UoKTtcclxuICAgICAgdGhpcy5kYXlzID0gW107XHJcbiAgICAgIHRoaXMuY2RyLmRldGVjdENoYW5nZXMoKTtcclxuICAgICAgdGhpcy5kYXlzID0gdGVtcEFycmF5O1xyXG4gICAgICB0aGlzLmNkci5tYXJrRm9yQ2hlY2soKTtcclxuICAgIH0gZWxzZSB7XHJcbiAgICAgIGlmICghZGF5LmlzRGlzYWJsZWQudmFsdWUpIHtcclxuICAgICAgICBpZiAodGhpcy5zdGFydERhdGUgJiYgdGhpcy5lbmREYXRlKSB7XHJcbiAgICAgICAgICB0aGlzLnN0YXJ0RGF0ZSA9IG51bGw7XHJcbiAgICAgICAgICB0aGlzLmVuZERhdGUgPSBudWxsO1xyXG4gICAgICAgICAgLy8gdGhpcy5kYXlzLmZvckVhY2goZCA9PiB7XHJcbiAgICAgICAgICAvLyAgIGQuaXNTZWxlY3RlZCA9IGZhbHNlO1xyXG4gICAgICAgICAgLy8gICBkLnJhbmdlU2VsZWN0ZWQgPSBmYWxzZTtcclxuICAgICAgICAgIC8vICAgZC5iZXR3ZWVuUmFuZ2UgPSBmYWxzZTtcclxuICAgICAgICAgIC8vIH0pO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgaWYgKCF0aGlzLnN0YXJ0RGF0ZSkge1xyXG4gICAgICAgICAgdGhpcy5zdGFydERhdGUgPSBkYXkuZGF0ZS5jbG9uZSgpO1xyXG4gICAgICAgIH0gZWxzZSBpZiAoIXRoaXMuZW5kRGF0ZSAmJiBkYXkuZGF0ZS5pc0FmdGVyKHRoaXMuc3RhcnREYXRlKSkge1xyXG4gICAgICAgICAgdGhpcy5lbmREYXRlID0gZGF5LmRhdGUuY2xvbmUoKTtcclxuICAgICAgICB9IGVsc2UgaWYgKGRheS5kYXRlLmlzQmVmb3JlKHRoaXMuc3RhcnREYXRlKSkge1xyXG4gICAgICAgICAgdGhpcy5lbmREYXRlID0gdGhpcy5zdGFydERhdGUuY2xvbmUoKTtcclxuICAgICAgICAgIHRoaXMuc3RhcnREYXRlID0gZGF5LmRhdGUuY2xvbmUoKTtcclxuICAgICAgICB9IGVsc2Uge1xyXG4gICAgICAgICAgcmV0dXJuOyAvLyBJbnZhbGlkIHNlbGVjdGlvblxyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgLy8gbGV0IHNlbGVjdGVkU3RhcnQgPSB0aGlzLmRheXMuZmluZChkID0+IGQuaXNTZWxlY3RlZCk7XHJcbiAgICAgICAgLy8gbGV0IHNlbGVjdGVkRW5kID0gdGhpcy5kYXlzLmZpbmQoZCA9PiBkLnJhbmdlU2VsZWN0ZWQpO1xyXG4gICAgICAgIC8vIGlmIChzZWxlY3RlZFN0YXJ0KSB7XHJcbiAgICAgICAgLy8gICBzZWxlY3RlZFN0YXJ0LmlzU2VsZWN0ZWQgPSBmYWxzZTtcclxuICAgICAgICAvLyB9XHJcbiAgICAgICAgXHJcbiAgICAgICAgLy8gaWYgKHNlbGVjdGVkRW5kKSB7XHJcbiAgICAgICAgLy8gICBzZWxlY3RlZEVuZC5yYW5nZVNlbGVjdGVkID0gZmFsc2U7XHJcbiAgICAgICAgLy8gfVxyXG5cclxuICAgICAgICAvLyBkYXkuaXNTZWxlY3RlZCA9IHRydWU7XHJcblxyXG4gICAgICAgIHRoaXMuZGF0ZVJhbmdlQ2hhbmdlZC5lbWl0KHsgc3RhcnQ6IHRoaXMuc3RhcnREYXRlLCBlbmQ6IHRoaXMuZW5kRGF0ZSB9KTtcclxuICAgICAgICB0aGlzLmNkci5kZXRlY3RDaGFuZ2VzKCk7XHJcbiAgICAgIH1cclxuICAgIH1cclxuICB9XHJcblxyXG4gIHB1YmxpYyB5ZWFyU2VsZWN0ZWQoeWVhcjogbnVtYmVyKTogdm9pZCB7XHJcbiAgICBpZiAodGhpcy5qYWhyR2VzcGVycnQoeWVhcikpIHtcclxuICAgICAgcmV0dXJuO1xyXG4gICAgfVxyXG4gICAgdGhpcy55ZWFyID0geWVhcjtcclxuICAgIHRoaXMuc2hvd1llYXJzID0gZmFsc2U7XHJcbiAgICB0aGlzLnNob3dNb250aHMgPSB0cnVlO1xyXG4gICAgdGhpcy5zaG93RGF5cyA9IGZhbHNlO1xyXG5cclxuICAgIHRoaXMuY2FsZW5kYXJEYXRlID0gdGhpcy5jYWxlbmRhckRhdGUueWVhcih5ZWFyKTtcclxuICAgIFxyXG4gICAgdGhpcy5pbml0Q2FsZW5kYXIodGhpcy5jYWxlbmRhckRhdGUuc3RhcnRPZignbW9udGgnKSk7XHJcbiAgfVxyXG5cclxuICBwdWJsaWMgbW9udGhTZWxlY3RlZChtb250aDogbnVtYmVyKSB7XHJcbiAgICBpZiAodGhpcy5tb25hdEdlc3BlcnJ0KG1vbnRoKSkge1xyXG4gICAgICByZXR1cm47XHJcbiAgICB9XHJcbiAgICB0aGlzLm1vbnRoSW5kZXggPSBtb250aDtcclxuICAgIHRoaXMuc2hvd1llYXJzID0gZmFsc2U7XHJcbiAgICB0aGlzLnNob3dNb250aHMgPSBmYWxzZTtcclxuICAgIHRoaXMuc2hvd0RheXMgPSB0cnVlO1xyXG5cclxuICAgIHRoaXMuY2FsZW5kYXJEYXRlID0gdGhpcy5jYWxlbmRhckRhdGUubW9udGgobW9udGgpO1xyXG4gICAgXHJcbiAgICB0aGlzLmluaXRDYWxlbmRhcih0aGlzLmNhbGVuZGFyRGF0ZS5zdGFydE9mKCdtb250aCcpKTtcclxuICB9XHJcblxyXG4gIHB1YmxpYyBjaGFuZ2VWaWV3KCk6IHZvaWQge1xyXG4gICAgaWYgKHRoaXMuc2hvd0RheXMpIHtcclxuICAgICAgdGhpcy5zaG93RGF5cyA9IGZhbHNlO1xyXG4gICAgICB0aGlzLnNob3dNb250aHMgPSBmYWxzZTtcclxuICAgICAgdGhpcy5zaG93WWVhcnMgPSB0cnVlO1xyXG4gICAgfSBlbHNlIGlmICh0aGlzLnNob3dNb250aHMpIHtcclxuICAgICAgdGhpcy5zaG93RGF5cyA9IHRydWU7XHJcbiAgICAgIHRoaXMuc2hvd01vbnRocyA9IGZhbHNlO1xyXG4gICAgICB0aGlzLnNob3dZZWFycyA9IGZhbHNlO1xyXG4gICAgfSBlbHNlIHtcclxuICAgICAgdGhpcy5zaG93RGF5cyA9IGZhbHNlO1xyXG4gICAgICB0aGlzLnNob3dNb250aHMgPSB0cnVlO1xyXG4gICAgICB0aGlzLnNob3dZZWFycyA9IGZhbHNlO1xyXG4gICAgfVxyXG4gICAgdGhpcy5jZHIubWFya0ZvckNoZWNrKCk7XHJcbiAgfVxyXG5cclxuICBwdWJsaWMgcHJldmlvdXMoKTogdm9pZCB7XHJcbiAgICBpZiAodGhpcy56dXJ1ZWNrR2VzcGVycnQpIHtcclxuICAgICAgcmV0dXJuO1xyXG4gICAgfVxyXG4gICAgaWYgKHRoaXMuc2hvd0RheXMpIHtcclxuICAgICAgdGhpcy5jYWxlbmRhckRhdGUgPSB0aGlzLmNhbGVuZGFyRGF0ZS5zdWJ0cmFjdCgxLCAnbW9udGgnKTtcclxuICAgICAgdGhpcy5pbml0Q2FsZW5kYXIodGhpcy5jYWxlbmRhckRhdGUuc3RhcnRPZignbW9udGgnKSk7XHJcbiAgICB9XHJcbiAgICBpZiAodGhpcy5zaG93TW9udGhzKSB7XHJcbiAgICAgIHRoaXMuY2FsZW5kYXJEYXRlID0gdGhpcy5jYWxlbmRhckRhdGUuc3VidHJhY3QoMSwgJ3llYXInKTtcclxuICAgICAgdGhpcy5pbml0Q2FsZW5kYXIodGhpcy5jYWxlbmRhckRhdGUuc3RhcnRPZignbW9udGgnKSk7XHJcbiAgICB9XHJcbiAgICBpZiAodGhpcy5zaG93WWVhcnMpIHtcclxuICAgICAgdGhpcy55ZWFyUmFuZ2UgPSB0aGlzLnllYXJSYW5nZS5tYXAoeSA9PiB5IC0gMTUpO1xyXG4gICAgICB0aGlzLmNkci5tYXJrRm9yQ2hlY2soKTtcclxuICAgIH1cclxuICB9XHJcblxyXG4gIHB1YmxpYyBuZXh0KCk6IHZvaWQge1xyXG4gICAgaWYgKHRoaXMud2VpdGVyR2VzcGVycnQpIHtcclxuICAgICAgcmV0dXJuO1xyXG4gICAgfVxyXG4gICAgaWYgKHRoaXMuc2hvd0RheXMpIHtcclxuICAgICAgdGhpcy5jYWxlbmRhckRhdGUgPSB0aGlzLmNhbGVuZGFyRGF0ZS5hZGQoMSwgJ21vbnRoJyk7XHJcbiAgICAgIHRoaXMuaW5pdENhbGVuZGFyKHRoaXMuY2FsZW5kYXJEYXRlLnN0YXJ0T2YoJ21vbnRoJykpO1xyXG4gICAgfVxyXG4gICAgaWYgKHRoaXMuc2hvd01vbnRocykge1xyXG4gICAgICB0aGlzLmNhbGVuZGFyRGF0ZSA9IHRoaXMuY2FsZW5kYXJEYXRlLmFkZCgxLCAneWVhcicpO1xyXG4gICAgICB0aGlzLmluaXRDYWxlbmRhcih0aGlzLmNhbGVuZGFyRGF0ZS5zdGFydE9mKCdtb250aCcpKTtcclxuICAgIH1cclxuICAgIGlmICh0aGlzLnNob3dZZWFycykge1xyXG4gICAgICB0aGlzLnllYXJSYW5nZSA9IHRoaXMueWVhclJhbmdlLm1hcCh5ID0+IHkgKyAxNSk7XHJcbiAgICAgIHRoaXMuY2RyLm1hcmtGb3JDaGVjaygpO1xyXG4gICAgfVxyXG4gIH1cclxufVxyXG5cclxuLyoqIFdpZSBiZWkgTWF0ZXJpYWw6IFRhZ2UgZWluZXMgTW9uYXRzLCBNb25hdGUgZWluZXMgSmFocmVzLCBtZWhyZXJlIEphaHJlICovXHJcbmV4cG9ydCB0eXBlIE1yZERhdGVwaWNrZXJBbnNpY2h0ID0gJ21vbnRoJyB8ICd5ZWFyJyB8ICdtdWx0aS15ZWFyJztcclxuXHJcbi8qKiBHcmVuemUgZnVlciBgbWluYC9gbWF4YCBkZXIgRGF0dW1zYXVzd2FobCAqL1xyXG5leHBvcnQgdHlwZSBNcmREYXR1bXNncmVuemUgPSBNb21lbnQgfCBEYXRlIHwgc3RyaW5nIHwgbnVsbCB8IHVuZGVmaW5lZDtcclxuXHJcbmV4cG9ydCBpbnRlcmZhY2UgRGF5IHtcclxuICBkYXRlOiBNb21lbnQ7XHJcbiAgZGF5OiBzdHJpbmc7XHJcbiAgaXNUb2RheT86IGJvb2xlYW47XHJcbiAgaXNTZWxlY3RlZD86IE9ic2VydmFibGVWYWx1ZTxib29sZWFuPjtcclxuICBpc1dlZWtlbmQ/OiBib29sZWFuO1xyXG4gIGlzRGlzYWJsZWQ/OiBPYnNlcnZhYmxlVmFsdWU8Ym9vbGVhbj47XHJcblxyXG4gIGJldHdlZW5SYW5nZT86IE9ic2VydmFibGVWYWx1ZTxib29sZWFuPjtcclxuICByYW5nZVNlbGVjdGVkPzogT2JzZXJ2YWJsZVZhbHVlPGJvb2xlYW4+O1xyXG4gIHJhbmdlSG92ZXI/OiBPYnNlcnZhYmxlVmFsdWU8Ym9vbGVhbj47XHJcbiAgcmFuZ2VIb3ZlckJldHdlZW4/OiBPYnNlcnZhYmxlVmFsdWU8Ym9vbGVhbj47XHJcblxyXG4gIGNoYW5nZWQ6ICgpID0+IHZvaWQ7XHJcbn0iLCI8ZGl2IGNsYXNzPVwibXJkLWRhdGVwaWNrZXItY29udGFpbmVyXCI+XHJcbiAgICA8ZGl2IGNsYXNzPVwibXJkLWRhdGVwaWNrZXItaGVhZGVyXCI+XHJcbiAgICAgICAgPG1yZC1idXR0b24gKGNsaWNrKT1cImNoYW5nZVZpZXcoKVwiPnt7bW9udGhzW21vbnRoSW5kZXhdfX0ge3t5ZWFyfX08L21yZC1idXR0b24+XHJcbiAgICAgICAgPGRpdiBjbGFzcz1cIm1yZC1kYXRlcGlja2VyLWhlYWRlci1uYXZpZ2F0aW9uXCI+XHJcbiAgICAgICAgICAgIDxtcmQtYnV0dG9uIGljb24tYnV0dG9uIFtkaXNhYmxlZF09XCJ6dXJ1ZWNrR2VzcGVycnRcIiAoY2xpY2spPVwicHJldmlvdXMoKVwiPjw8L21yZC1idXR0b24+XHJcbiAgICAgICAgICAgIDxtcmQtYnV0dG9uIGljb24tYnV0dG9uIFtkaXNhYmxlZF09XCJ3ZWl0ZXJHZXNwZXJydFwiIChjbGljayk9XCJuZXh0KClcIj4+PC9tcmQtYnV0dG9uPlxyXG4gICAgICAgIDwvZGl2PlxyXG4gICAgPC9kaXY+XHJcbiAgICA8ZGl2IGNsYXNzPVwibXJkLWRhdGVwaWNrZXItY29udGVudFwiPlxyXG4gICAgICAgIDxuZy1jb250YWluZXIgKm5nSWY9XCJzaG93RGF5c1wiPlxyXG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwibXJkLWRhdGVwaWNrZXItd2Vla2RheXNcIj5cclxuICAgICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJtcmQtZGF0ZXBpY2tlci13ZWVrZGF5XCI+TW88L2Rpdj5cclxuICAgICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJtcmQtZGF0ZXBpY2tlci13ZWVrZGF5XCI+RGk8L2Rpdj5cclxuICAgICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJtcmQtZGF0ZXBpY2tlci13ZWVrZGF5XCI+TWk8L2Rpdj5cclxuICAgICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJtcmQtZGF0ZXBpY2tlci13ZWVrZGF5XCI+RG88L2Rpdj5cclxuICAgICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJtcmQtZGF0ZXBpY2tlci13ZWVrZGF5XCI+RnI8L2Rpdj5cclxuICAgICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJtcmQtZGF0ZXBpY2tlci13ZWVrZGF5XCI+U2E8L2Rpdj5cclxuICAgICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJtcmQtZGF0ZXBpY2tlci13ZWVrZGF5XCI+U288L2Rpdj5cclxuICAgICAgICAgICAgPC9kaXY+XHJcbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJtcmQtZGF0ZXBpY2tlci13ZWVrZGF5cyB3cmFwXCI+XHJcbiAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwibXJkLWRhdGVwaWNrZXItd2Vla2RheVwiICpuZ0Zvcj1cImxldCBwIG9mIHBsYWNlaG9sZGVyXCI+PC9kaXY+XHJcbiAgICAgICAgICAgICAgICA8bmctY29udGFpbmVyICpuZ0lmPVwiIXJhbmdlXCI+XHJcbiAgICAgICAgICAgICAgICAgICAgPG1yZC1idXR0b24gaWNvbi1idXR0b24gZnVsbEljb24gZGlhbWV0ZXI9XCIyZW1cIiBbY2xhc3NdPVwieyd0b2RheSc6IGQuaXNUb2RheSAmJiAhZC5pc1NlbGVjdGVkLnZhbHVlLCAnc2VsZWN0ZWQnOiBkLmlzU2VsZWN0ZWQudmFsdWV9XCJcclxuICAgICAgICAgICAgICAgICAgICAgICAgY2xhc3M9XCJtcmQtZGF0ZXBpY2tlci13ZWVrZGF5XCIgKm5nRm9yPVwibGV0IGQgb2YgZGF5c1wiIFtkaXNhYmxlZF09XCJkLmlzRGlzYWJsZWQudmFsdWVcIiAoY2xpY2spPVwiZGF0ZVNlbGVjdGVkKGQpXCI+XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIHt7ZC5kYXl9fVxyXG4gICAgICAgICAgICAgICAgICAgIDwvbXJkLWJ1dHRvbj5cclxuICAgICAgICAgICAgICAgIDwvbmctY29udGFpbmVyPlxyXG4gICAgICAgICAgICAgICAgPG5nLWNvbnRhaW5lciAqbmdJZj1cInJhbmdlXCI+XHJcbiAgICAgICAgICAgICAgICAgICAgPG1yZC1idXR0b24gaWNvbi1idXR0b24gZnVsbEljb24gZGlhbWV0ZXI9XCIyZW1cIiBcclxuICAgICAgICAgICAgICAgICAgICBbY2xhc3MudG9kYXldPVwiZC5pc1RvZGF5ICYmICFkLmlzU2VsZWN0ZWQudmFsdWVcIiBcclxuICAgICAgICAgICAgICAgICAgICBbY2xhc3Muc2VsZWN0ZWRdPVwiZC5pc1NlbGVjdGVkLnZhbHVlXCIgXHJcbiAgICAgICAgICAgICAgICAgICAgW2NsYXNzLnJhbmdlU2VsZWN0ZWRdPVwiZC5yYW5nZVNlbGVjdGVkLnZhbHVlXCJcclxuICAgICAgICAgICAgICAgICAgICBbY2xhc3MuYmV0d2VlblJhbmdlXT1cImQuYmV0d2VlblJhbmdlLnZhbHVlXCJcclxuICAgICAgICAgICAgICAgICAgICBbY2xhc3MucmFuZ2VIb3Zlcl09XCJkLnJhbmdlSG92ZXIudmFsdWVcIlxyXG4gICAgICAgICAgICAgICAgICAgIFtjbGFzcy5yYW5nZUhvdmVyQmV0d2Vlbl09XCJkLnJhbmdlSG92ZXJCZXR3ZWVuLnZhbHVlXCJcclxuICAgICAgICAgICAgICAgICAgICAgICAgY2xhc3M9XCJtcmQtZGF0ZXBpY2tlci13ZWVrZGF5XCIgKm5nRm9yPVwibGV0IGQgb2YgZGF5czsgdHJhY2tCeTogdHJhY2tCeUlkXCIgW2Rpc2FibGVkXT1cImQuaXNEaXNhYmxlZC52YWx1ZVwiIChjbGljayk9XCJkYXRlU2VsZWN0ZWQoZClcIlxyXG4gICAgICAgICAgICAgICAgICAgICAgICBbbXJkRGF0ZVJhbmdlSW5kaWNhdG9yXT1cImRcIiBbc3RhcnREYXRlXT1cInN0YXJ0RGF0ZVwiIFtlbmREYXRlXT1cImVuZERhdGVcIiBbaG92ZXJFbmREYXRlXT1cImVuZEhvdmVyRGF0ZVwiIChpc0hvdmVyaW5nKT1cImVuZEhvdmVyRGF0ZSA9ICRldmVudFwiPlxyXG4gICAgICAgICAgICAgICAgICAgICAgICB7e2QuZGF5fX1cclxuICAgICAgICAgICAgICAgICAgICA8L21yZC1idXR0b24+XHJcbiAgICAgICAgICAgICAgICA8L25nLWNvbnRhaW5lcj5cclxuICAgICAgICAgICAgPC9kaXY+XHJcbiAgICAgICAgPC9uZy1jb250YWluZXI+XHJcbiAgICAgICAgPG5nLWNvbnRhaW5lciAqbmdJZj1cInNob3dZZWFyc1wiPlxyXG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwibXJkLWRhdGVwaWNrZXIteWVhcnNcIj5cclxuICAgICAgICAgICAgICAgIDxtcmQtYnV0dG9uIG91dGxpbmUtYnV0dG9uIGRpYW1ldGVyPVwiMmVtXCIgW2NsYXNzXT1cInsnc2VsZWN0ZWQnOiB5ID09PSB5ZWFyfVwiICpuZ0Zvcj1cImxldCB5IG9mIHllYXJSYW5nZTtcIiBbZGlzYWJsZWRdPVwiamFockdlc3BlcnJ0KHkpXCJcclxuICAgICAgICAgICAgICAgICAgICAoY2xpY2spPVwieWVhclNlbGVjdGVkKHkpXCI+XHJcbiAgICAgICAgICAgICAgICAgICAge3t5fX1cclxuICAgICAgICAgICAgICAgIDwvbXJkLWJ1dHRvbj5cclxuICAgICAgICAgICAgPC9kaXY+XHJcbiAgICAgICAgPC9uZy1jb250YWluZXI+XHJcbiAgICAgICAgPG5nLWNvbnRhaW5lciAqbmdJZj1cInNob3dNb250aHNcIj5cclxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cIm1yZC1kYXRlcGlja2VyLW1vbnRoc1wiPlxyXG4gICAgICAgICAgICAgICAgPG1yZC1idXR0b24gb3V0bGluZS1idXR0b24gZGlhbWV0ZXI9XCIyZW1cIiBbY2xhc3NdPVwieydzZWxlY3RlZCc6IGkgPT09IG1vbnRoSW5kZXh9XCIgKm5nRm9yPVwibGV0IG0gb2YgZnVsbE1vbnRoczsgbGV0IGkgPSBpbmRleFwiIFtkaXNhYmxlZF09XCJtb25hdEdlc3BlcnJ0KGkpXCJcclxuICAgICAgICAgICAgICAgICAgICAoY2xpY2spPVwibW9udGhTZWxlY3RlZChpKVwiPlxyXG4gICAgICAgICAgICAgICAgICAgIHt7bX19XHJcbiAgICAgICAgICAgICAgICA8L21yZC1idXR0b24+XHJcbiAgICAgICAgICAgIDwvZGl2PlxyXG4gICAgICAgIDwvbmctY29udGFpbmVyPlxyXG4gICAgPC9kaXY+XHJcbjwvZGl2PiJdfQ==