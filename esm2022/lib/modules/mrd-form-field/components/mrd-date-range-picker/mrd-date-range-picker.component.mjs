import { Component, ContentChildren, Input, ViewChild } from '@angular/core';
import moment from 'moment';
import { ObservableValue, Util } from 'mrd-core';
import { MrdInputComponent } from '../mrd-input/mrd-input.component';
import * as i0 from "@angular/core";
import * as i1 from "@angular/cdk/overlay";
import * as i2 from "../../../mrd-button/components/mrd-button/mrd-button.component";
import * as i3 from "../../../mrd-icon/components/mrd-icon.component";
import * as i4 from "../mrd-datepicker/mrd-datepicker.component";
const _c0 = ["dateInput"];
function MrdDateRangePickerComponent_ng_template_6_Template(rf, ctx) { if (rf & 1) {
    const _r3 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "mrd-datepicker", 5);
    i0.ɵɵlistener("dateRangeChanged", function MrdDateRangePickerComponent_ng_template_6_Template_mrd_datepicker_dateRangeChanged_0_listener($event) { i0.ɵɵrestoreView(_r3); const ctx_r2 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r2.rangeChanged($event)); });
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵproperty("startDate", ctx_r1.startValue)("endDate", ctx_r1.endValue)("min", ctx_r1.min)("max", ctx_r1.max);
} }
const _c1 = [[["mrd-input"]]];
const _c2 = ["mrd-input"];
export class MrdDateRangePickerComponent {
    inputs;
    // static, damit der Overlay-Ursprung schon beim ersten Rendern feststeht (sonst NG0100)
    dateInputElement;
    /** Fruehestes Datum im Kalender; gilt auch fuer die Pruefung von Start- und Endfeld */
    set min(wert) {
        this._min = wert;
        this.grenzenWeitergeben();
    }
    get min() {
        return this._min;
    }
    _min = null;
    /** Spaetestes Datum im Kalender; gilt auch fuer die Pruefung von Start- und Endfeld */
    set max(wert) {
        this._max = wert;
        this.grenzenWeitergeben();
    }
    get max() {
        return this._max;
    }
    _max = null;
    showDatepicker = new ObservableValue(false);
    startValue = null;
    endValue = null;
    startInput = null;
    endInput = null;
    _positions = [
        {
            originX: 'start',
            originY: 'bottom',
            overlayX: 'start',
            overlayY: 'top',
        },
        {
            originX: 'end',
            originY: 'bottom',
            overlayX: 'end',
            overlayY: 'top',
        },
        {
            originX: 'start',
            originY: 'top',
            overlayX: 'start',
            overlayY: 'bottom'
        },
        {
            originX: 'end',
            originY: 'top',
            overlayX: 'end',
            overlayY: 'bottom'
        },
    ];
    constructor() { }
    ngAfterViewInit() {
        this.startInput = this.inputs.find(input => input.rangeStart);
        this.endInput = this.inputs.find(input => input.rangeEnd);
        if (!this.startInput || !this.endInput) {
            throw new Error('Both start and end inputs must be provided in mrd-date-range-picker');
        }
        this.grenzenWeitergeben();
        this.startValue = moment(this.startInput.formControl.value, 'DD.MM.YYYY').utc(true) || null;
        this.endValue = moment(this.endInput.formControl.value, 'DD.MM.YYYY').utc(true) || null;
        this.startInput.formControl.valueChanges.subscribe(value => {
            this.startValue = value ? moment(value, 'DD.MM.YYYY').utc(true) : null;
        });
        this.endInput.formControl.valueChanges.subscribe(value => {
            this.endValue = value ? moment(value, 'DD.MM.YYYY').utc(true) : null;
        });
    }
    /** Nur gesetzte Grenzen: Grenzen direkt an den Feldern bleiben sonst bestehen */
    grenzenWeitergeben() {
        [this.startInput, this.endInput].forEach((input) => {
            if (!Util.isDefined(input)) {
                return;
            }
            if (Util.isDefined(this._min)) {
                input.min = this._min;
            }
            if (Util.isDefined(this._max)) {
                input.max = this._max;
            }
        });
    }
    rangeChanged(value) {
        this.startValue = value.start;
        this.endValue = value.end;
        // Auswahl im Kalender durch den Benutzer: dirty vor setValue, wie bei einer Eingabe in mrd-input
        if (this.startInput) {
            this.startInput.formControl.markAsDirty();
            this.startInput.formControl.setValue(this.startValue);
        }
        if (this.endInput) {
            this.endInput.formControl.markAsDirty();
            this.endInput.formControl.setValue(this.endValue);
        }
        if (Util.isDefined(this.startValue) && Util.isDefined(this.endValue)) {
            this.showDatepicker.value = false;
        }
    }
    /** @nocollapse */ static ɵfac = function MrdDateRangePickerComponent_Factory(t) { return new (t || MrdDateRangePickerComponent)(); };
    /** @nocollapse */ static ɵcmp = /** @pureOrBreakMyCode */ i0.ɵɵdefineComponent({ type: MrdDateRangePickerComponent, selectors: [["mrd-date-range-picker"]], contentQueries: function MrdDateRangePickerComponent_ContentQueries(rf, ctx, dirIndex) { if (rf & 1) {
            i0.ɵɵcontentQuery(dirIndex, MrdInputComponent, 4);
        } if (rf & 2) {
            let _t;
            i0.ɵɵqueryRefresh(_t = i0.ɵɵloadQuery()) && (ctx.inputs = _t);
        } }, viewQuery: function MrdDateRangePickerComponent_Query(rf, ctx) { if (rf & 1) {
            i0.ɵɵviewQuery(_c0, 7);
        } if (rf & 2) {
            let _t;
            i0.ɵɵqueryRefresh(_t = i0.ɵɵloadQuery()) && (ctx.dateInputElement = _t.first);
        } }, inputs: { min: "min", max: "max" }, ngContentSelectors: _c2, decls: 7, vars: 4, consts: [[1, "mrd-date-range-picker-container"], ["dateInput", ""], ["icon-button", "", "fullIcon", "", "diameter", "24", "iconSize", "16", 3, "click"], ["icon", "kalender", "color", "#494949", "size", "16"], ["cdk-connected-overlay", "", "cdkConnectedOverlayBackdropClass", "cdk-overlay-transparent-backdrop", 3, "cdkConnectedOverlayHasBackdrop", "cdkConnectedOverlayOrigin", "cdkConnectedOverlayOpen", "cdkConnectedOverlayPositions", "backdropClick"], ["range-picker", "", 3, "startDate", "endDate", "min", "max", "dateRangeChanged"]], template: function MrdDateRangePickerComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵprojectionDef(_c1);
            i0.ɵɵelementStart(0, "div", 0);
            i0.ɵɵprojection(1);
            i0.ɵɵelement(2, "div", null, 1);
            i0.ɵɵelementStart(4, "mrd-button", 2);
            i0.ɵɵlistener("click", function MrdDateRangePickerComponent_Template_mrd_button_click_4_listener() { return ctx.showDatepicker.value = !ctx.showDatepicker.value; });
            i0.ɵɵelement(5, "mrd-icon", 3);
            i0.ɵɵelementEnd()();
            i0.ɵɵtemplate(6, MrdDateRangePickerComponent_ng_template_6_Template, 1, 4, "ng-template", 4);
            i0.ɵɵlistener("backdropClick", function MrdDateRangePickerComponent_Template_ng_template_backdropClick_6_listener() { return ctx.showDatepicker.value = false; });
        } if (rf & 2) {
            i0.ɵɵadvance(6);
            i0.ɵɵproperty("cdkConnectedOverlayHasBackdrop", true)("cdkConnectedOverlayOrigin", ctx.dateInputElement)("cdkConnectedOverlayOpen", ctx.showDatepicker.value)("cdkConnectedOverlayPositions", ctx._positions);
        } }, dependencies: [i1.CdkConnectedOverlay, i2.MrdButtonComponent, i3.MrdIconComponent, i4.MrdDatepickerComponent], styles: [".mrd-date-range-picker-container[_ngcontent-%COMP%]{display:flex;flex-direction:row}"] });
}
(function () { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(MrdDateRangePickerComponent, [{
        type: Component,
        args: [{ selector: 'mrd-date-range-picker', template: "<div class=\"mrd-date-range-picker-container\">\r\n    <ng-content select=\"mrd-input\"></ng-content>\r\n    <div #dateInput></div>\r\n    <mrd-button icon-button fullIcon diameter=\"24\" iconSize=\"16\" (click)=\"showDatepicker.value = !showDatepicker.value\"><mrd-icon icon=\"kalender\" color=\"#494949\" size=\"16\"></mrd-icon></mrd-button>\r\n</div>\r\n\r\n<ng-template\r\n  cdk-connected-overlay\r\n  [cdkConnectedOverlayHasBackdrop]=\"true\"\r\n  cdkConnectedOverlayBackdropClass=\"cdk-overlay-transparent-backdrop\"\r\n  [cdkConnectedOverlayOrigin]=\"dateInputElement\"\r\n  [cdkConnectedOverlayOpen]=\"showDatepicker.value\"\r\n  [cdkConnectedOverlayPositions]=\"_positions\"\r\n  (backdropClick)=\"showDatepicker.value = false\"\r\n>\r\n  <mrd-datepicker\r\n    range-picker\r\n    [startDate]=\"startValue\"\r\n    [endDate]=\"endValue\"\r\n    [min]=\"min\"\r\n    [max]=\"max\"\r\n    (dateRangeChanged)=\"rangeChanged($event)\"\r\n  ></mrd-datepicker>\r\n</ng-template>", styles: [".mrd-date-range-picker-container{display:flex;flex-direction:row}\n"] }]
    }], function () { return []; }, { inputs: [{
            type: ContentChildren,
            args: [MrdInputComponent]
        }], dateInputElement: [{
            type: ViewChild,
            args: ['dateInput', { static: true }]
        }], min: [{
            type: Input
        }], max: [{
            type: Input
        }] }); })();
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibXJkLWRhdGUtcmFuZ2UtcGlja2VyLmNvbXBvbmVudC5qcyIsInNvdXJjZVJvb3QiOiIiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uL3Byb2plY3RzL21yZC1jb3JlLXVpL3NyYy9saWIvbW9kdWxlcy9tcmQtZm9ybS1maWVsZC9jb21wb25lbnRzL21yZC1kYXRlLXJhbmdlLXBpY2tlci9tcmQtZGF0ZS1yYW5nZS1waWNrZXIuY29tcG9uZW50LnRzIiwiLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vcHJvamVjdHMvbXJkLWNvcmUtdWkvc3JjL2xpYi9tb2R1bGVzL21yZC1mb3JtLWZpZWxkL2NvbXBvbmVudHMvbXJkLWRhdGUtcmFuZ2UtcGlja2VyL21yZC1kYXRlLXJhbmdlLXBpY2tlci5jb21wb25lbnQuaHRtbCJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFDQSxPQUFPLEVBQWlCLFNBQVMsRUFBZ0IsZUFBZSxFQUFjLEtBQUssRUFBYSxTQUFTLEVBQUUsTUFBTSxlQUFlLENBQUM7QUFDakksT0FBTyxNQUFrQixNQUFNLFFBQVEsQ0FBQztBQUN4QyxPQUFPLEVBQUUsZUFBZSxFQUFFLElBQUksRUFBRSxNQUFNLFVBQVUsQ0FBQztBQUNqRCxPQUFPLEVBQUUsaUJBQWlCLEVBQUUsTUFBTSxrQ0FBa0MsQ0FBQzs7Ozs7Ozs7O0lDV25FLHlDQU9DO0lBREMsb05BQW9CLGVBQUEsMkJBQW9CLENBQUEsSUFBQztJQUMxQyxpQkFBaUI7OztJQUxoQiw2Q0FBd0IsNEJBQUEsbUJBQUEsbUJBQUE7Ozs7QURMNUIsTUFBTSxPQUFPLDJCQUEyQjtJQUVLLE1BQU0sQ0FBK0I7SUFDaEYsd0ZBQXdGO0lBQ3pDLGdCQUFnQixDQUEwQjtJQUV6Rix1RkFBdUY7SUFDdkYsSUFBYSxHQUFHLENBQUMsSUFBcUI7UUFDcEMsSUFBSSxDQUFDLElBQUksR0FBRyxJQUFJLENBQUM7UUFDakIsSUFBSSxDQUFDLGtCQUFrQixFQUFFLENBQUM7SUFDNUIsQ0FBQztJQUNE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QUksQ0FBQyxRQUFRLENBQUMsV0FBVyxDQUFDLFFBQVEsQ0FBQyxJQUFJLENBQUMsUUFBUSxDQUFDLENBQUM7U0FDbkQ7UUFFRCxJQUFJLElBQUksQ0FBQyxTQUFTLENBQUMsSUFBSSxDQUFDLFVBQVUsQ0FBQyxJQUFJLElBQUksQ0FBQyxTQUFTLENBQUMsSUFBSSxDQUFDLFFBQVEsQ0FBQyxFQUFFO1lBQ3BFLElBQUksQ0FBQyxjQUFjLENBQUMsS0FBSyxHQUFHLEtBQUssQ0FBQztTQUNuQztJQUNMLENBQUM7d0dBckhRLDJCQUEyQjs0RkFBM0IsMkJBQTJCO3dDQUVyQixpQkFBaUI7Ozs7Ozs7Ozs7O1lDZHBDLDhCQUE2QztZQUN6QyxrQkFBNEM7WUFDNUMsK0JBQXNCO1lBQ3RCLHFDQUFvSDtZQUF2RCxvS0FBc0Q7WUFBQyw4QkFBK0Q7WUFBQSxpQkFBYSxFQUFBO1lBR3BNLDRGQWlCYztZQVZaLHdKQUF3QyxLQUFLLElBQUM7O1lBTDlDLGVBQXVDO1lBQXZDLHFEQUF1QyxtREFBQSxxREFBQSxnREFBQTs7O3VGREk1QiwyQkFBMkI7Y0FMdkMsU0FBUzsyQkFDRSx1QkFBdUI7c0NBTVUsTUFBTTtrQkFBaEQsZUFBZTttQkFBQyxpQkFBaUI7WUFFYSxnQkFBZ0I7a0JBQTlELFNBQVM7bUJBQUMsV0FBVyxFQUFFLEVBQUMsTUFBTSxFQUFFLElBQUksRUFBQztZQUd6QixHQUFHO2tCQUFmLEtBQUs7WUFVTyxHQUFHO2tCQUFmLEtBQUsiLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgeyBDb25uZWN0ZWRQb3NpdGlvbiB9IGZyb20gJ0Bhbmd1bGFyL2Nkay9vdmVybGF5JztcbmltcG9ydCB7IEFmdGVyVmlld0luaXQsIENvbXBvbmVudCwgQ29udGVudENoaWxkLCBDb250ZW50Q2hpbGRyZW4sIEVsZW1lbnRSZWYsIElucHV0LCBRdWVyeUxpc3QsIFZpZXdDaGlsZCB9IGZyb20gJ0Bhbmd1bGFyL2NvcmUnO1xuaW1wb3J0IG1vbWVudCwgeyBNb21lbnQgfSBmcm9tICdtb21lbnQnO1xuaW1wb3J0IHsgT2JzZXJ2YWJsZVZhbHVlLCBVdGlsIH0gZnJvbSAnbXJkLWNvcmUnO1xuaW1wb3J0IHsgTXJkSW5wdXRDb21wb25lbnQgfSBmcm9tICcuLi9tcmQtaW5wdXQvbXJkLWlucHV0LmNvbXBvbmVudCc7XG5pbXBvcnQgeyBNcmREYXR1bXNncmVuemUgfSBmcm9tICcuLi9tcmQtZGF0ZXBpY2tlci9tcmQtZGF0ZXBpY2tlci5jb21wb25lbnQnO1xuXG5AQ29tcG9uZW50KHtcbiAgc2VsZWN0b3I6ICdtcmQtZGF0ZS1yYW5nZS1waWNrZXInLFxuICB0ZW1wbGF0ZVVybDogJy4vbXJkLWRhdGUtcmFuZ2UtcGlja2VyLmNvbXBvbmVudC5odG1sJyxcbiAgc3R5bGVVcmxzOiBbJy4vbXJkLWRhdGUtcmFuZ2UtcGlja2VyLmNvbXBvbmVudC5zY3NzJ11cbn0pXG5leHBvcnQgY2xhc3MgTXJkRGF0ZVJhbmdlUGlja2VyQ29tcG9uZW50IGltcGxlbWVudHMgQWZ0ZXJWaWV3SW5pdCB7XG5cbiAgQENvbnRlbnRDaGlsZHJlbihNcmRJbnB1dENvbXBvbmVudCkgcHVibGljIGlucHV0czogUXVlcnlMaXN0PE1yZElucHV0Q29tcG9uZW50PjtcbiAgLy8gc3RhdGljLCBkYW1pdCBkZXIgT3ZlcmxheS1VcnNwcnVuZyBzY2hvbiBiZWltIGVyc3RlbiBSZW5kZXJuIGZlc3RzdGVodCAoc29uc3QgTkcwMTAwKVxuICBAVmlld0NoaWxkKCdkYXRlSW5wdXQnLCB7c3RhdGljOiB0cnVlfSkgcHVibGljIGRhdGVJbnB1dEVsZW1lbnQ6IEVsZW1lbnRSZWY8SFRNTEVsZW1lbnQ+O1xuXG4gIC8qKiBGcnVlaGVzdGVzIERhdHVtIGltIEthbGVuZGVyOyBnaWx0IGF1Y2ggZnVlciBkaWUgUHJ1ZWZ1bmcgdm9uIFN0YXJ0LSB1bmQgRW5kZmVsZCAqL1xuICBASW5wdXQoKSBzZXQgbWluKHdlcnQ6IE1yZERhdHVtc2dyZW56ZSkge1xuICAgIHRoaXMuX21pbiA9IHdlcnQ7XG4gICAgdGhpcy5ncmVuemVuV2VpdGVyZ2ViZW4oKTtcbiAgfVxuICBnZXQgbWluKCk6IE1yZERhdHVtc2dyZW56ZSB7XG4gICAgcmV0dXJuIHRoaXMuX21pbjtcbiAgfVxuICBwcml2YXRlIF9taW46IE1yZERhdHVtc2dyZW56ZSA9IG51bGw7XG5cbiAgLyoqIFNwYWV0ZXN0ZXMgRGF0dW0gaW0gS2FsZW5kZXI7IGdpbHQgYXVjaCBmdWVyIGRpZSBQcnVlZnVuZyB2b24gU3RhcnQtIHVuZCBFbmRmZWxkICovXG4gIEBJbnB1dCgpIHNldCBtYXgod2VydDogTXJkRGF0dW1zZ3JlbnplKSB7XG4gICAgdGhpcy5fbWF4ID0gd2VydDtcbiAgICB0aGlzLmdyZW56ZW5XZWl0ZXJnZWJlbigpO1xuICB9XG4gIGdldCBtYXgoKTogTXJkRGF0dW1zZ3JlbnplIHtcbiAgICByZXR1cm4gdGhpcy5fbWF4O1xuICB9XG4gIHByaXZhdGUgX21heDogTXJkRGF0dW1zZ3JlbnplID0gbnVsbDtcblxuICBwdWJsaWMgc2hvd0RhdGVwaWNrZXI6IE9ic2VydmFibGVWYWx1ZTxib29sZWFuPiA9IG5ldyBPYnNlcnZhYmxlVmFsdWUoZmFsc2UpO1xuXG4gIHB1YmxpYyBzdGFydFZhbHVlOiBNb21lbnQgfCBudWxsID0gbnVsbDtcbiAgcHVibGljIGVuZFZhbHVlOiBNb21lbnQgfCBudWxsID0gbnVsbDtcblxuICBwdWJsaWMgc3RhcnRJbnB1dDogTXJkSW5wdXRDb21wb25lbnQgfCBudWxsID0gbnVsbDtcbiAgcHVibGljIGVuZElucHV0OiBNcmRJbnB1dENvbXBvbmVudCB8IG51bGwgPSBudWxsO1xuXG4gIF9wb3NpdGlvbnM6IENvbm5lY3RlZFBvc2l0aW9uW10gPSBbXG4gICAgICAgIHtcbiAgICAgICAgICBvcmlnaW5YOiAnc3RhcnQnLFxuICAgICAgICAgIG9yaWdpblk6ICdib3R0b20nLFxuICAgICAgICAgIG92ZXJsYXlYOiAnc3RhcnQnLFxuICAgICAgICAgIG92ZXJsYXlZOiAndG9wJyxcbiAgICAgICAgfSxcbiAgICAgICAge1xuICAgICAgICAgIG9yaWdpblg6ICdlbmQnLFxuICAgICAgICAgIG9yaWdpblk6ICdib3R0b20nLFxuICAgICAgICAgIG92ZXJsYXlYOiAnZW5kJyxcbiAgICAgICAgICBvdmVybGF5WTogJ3RvcCcsXG4gICAgICAgIH0sXG4gICAgICAgIHtcbiAgICAgICAgICBvcmlnaW5YOiAnc3RhcnQnLFxuICAgICAgICAgIG9yaWdpblk6ICd0b3AnLFxuICAgICAgICAgIG92ZXJsYXlYOiAnc3RhcnQnLFxuICAgICAgICAgIG92ZXJsYXlZOiAnYm90dG9tJ1xuICAgICAgICB9LFxuICAgICAgICB7XG4gICAgICAgICAgb3JpZ2luWDogJ2VuZCcsXG4gICAgICAgICAgb3JpZ2luWTogJ3RvcCcsXG4gICAgICAgICAgb3ZlcmxheVg6ICdlbmQnLFxuICAgICAgICAgIG92ZXJsYXlZOiAnYm90dG9tJ1xuICAgICAgICB9LFxuICAgICAgXTtcblxuXG4gICAgY29uc3RydWN0b3IoKSB7fVxuXG4gICAgbmdBZnRlclZpZXdJbml0KCk6IHZvaWQge1xuICAgICAgdGhpcy5zdGFydElucHV0ID0gdGhpcy5pbnB1dHMuZmluZChpbnB1dCA9PiBpbnB1dC5yYW5nZVN0YXJ0KTtcbiAgICAgIHRoaXMuZW5kSW5wdXQgPSB0aGlzLmlucHV0cy5maW5kKGlucHV0ID0+IGlucHV0LnJhbmdlRW5kKTtcblxuICAgICAgaWYgKCF0aGlzLnN0YXJ0SW5wdXQgfHwgIXRoaXMuZW5kSW5wdXQpIHtcbiAgICAgICAgdGhyb3cgbmV3IEVycm9yKCdCb3RoIHN0YXJ0IGFuZCBlbmQgaW5wdXRzIG11c3QgYmUgcHJvdmlkZWQgaW4gbXJkLWRhdGUtcmFuZ2UtcGlja2VyJyk7XG4gICAgICB9XG5cbiAgICAgIHRoaXMuZ3JlbnplbldlaXRlcmdlYmVuKCk7XG5cbiAgICAgIHRoaXMuc3RhcnRWYWx1ZSA9IG1vbWVudCh0aGlzLnN0YXJ0SW5wdXQuZm9ybUNvbnRyb2wudmFsdWUsICdERC5NTS5ZWVlZJykudXRjKHRydWUpIHx8IG51bGw7XG4gICAgICB0aGlzLmVuZFZhbHVlID0gbW9tZW50KHRoaXMuZW5kSW5wdXQuZm9ybUNvbnRyb2wudmFsdWUsICdERC5NTS5ZWVlZJykudXRjKHRydWUpIHx8IG51bGw7XG5cbiAgICAgIHRoaXMuc3RhcnRJbnB1dC5mb3JtQ29udHJvbC52YWx1ZUNoYW5nZXMuc3Vic2NyaWJlKHZhbHVlID0+IHtcbiAgICAgICAgdGhpcy5zdGFydFZhbHVlID0gdmFsdWUgPyBtb21lbnQodmFsdWUsICdERC5NTS5ZWVlZJykudXRjKHRydWUpIDogbnVsbDtcbiAgICAgIH0pO1xuICAgICAgdGhpcy5lbmRJbnB1dC5mb3JtQ29udHJvbC52YWx1ZUNoYW5nZXMuc3Vic2NyaWJlKHZhbHVlID0+IHtcbiAgICAgICAgdGhpcy5lbmRWYWx1ZSA9IHZhbHVlID8gbW9tZW50KHZhbHVlLCAnREQuTU0uWVlZWScpLnV0Yyh0cnVlKSA6IG51bGw7XG4gICAgICB9KTtcbiAgICB9XG5cbiAgICAvKiogTnVyIGdlc2V0enRlIEdyZW56ZW46IEdyZW56ZW4gZGlyZWt0IGFuIGRlbiBGZWxkZXJuIGJsZWliZW4gc29uc3QgYmVzdGVoZW4gKi9cbiAgICBwcml2YXRlIGdyZW56ZW5XZWl0ZXJnZWJlbigpOiB2b2lkIHtcbiAgICAgIFt0aGlzLnN0YXJ0SW5wdXQsIHRoaXMuZW5kSW5wdXRdLmZvckVhY2goKGlucHV0OiBNcmRJbnB1dENvbXBvbmVudHxudWxsKSA9PiB7XG4gICAgICAgIGlmICghVXRpbC5pc0RlZmluZWQoaW5wdXQpKSB7XG4gICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG4gICAgICAgIGlmIChVdGlsLmlzRGVmaW5lZCh0aGlzLl9taW4pKSB7XG4gICAgICAgICAgaW5wdXQubWluID0gdGhpcy5fbWluO1xuICAgICAgICB9XG4gICAgICAgIGlmIChVdGlsLmlzRGVmaW5lZCh0aGlzLl9tYXgpKSB7XG4gICAgICAgICAgaW5wdXQubWF4ID0gdGhpcy5fbWF4O1xuICAgICAgICB9XG4gICAgICB9KTtcbiAgICB9XG5cbiAgICBwdWJsaWMgcmFuZ2VDaGFuZ2VkKHZhbHVlOiB7c3RhcnQ6IE1vbWVudHxudWxsLCBlbmQ6IE1vbWVudHxudWxsfSk6IHZvaWQge1xuICAgICAgICB0aGlzLnN0YXJ0VmFsdWUgPSB2YWx1ZS5zdGFydDtcbiAgICAgICAgdGhpcy5lbmRWYWx1ZSA9IHZhbHVlLmVuZDtcblxuICAgICAgICAvLyBBdXN3YWhsIGltIEthbGVuZGVyIGR1cmNoIGRlbiBCZW51dHplcjogZGlydHkgdm9yIHNldFZhbHVlLCB3aWUgYmVpIGVpbmVyIEVpbmdhYmUgaW4gbXJkLWlucHV0XG4gICAgICAgIGlmICh0aGlzLnN0YXJ0SW5wdXQpIHtcbiAgICAgICAgICB0aGlzLnN0YXJ0SW5wdXQuZm9ybUNvbnRyb2wubWFya0FzRGlydHkoKTtcbiAgICAgICAgICB0aGlzLnN0YXJ0SW5wdXQuZm9ybUNvbnRyb2wuc2V0VmFsdWUodGhpcy5zdGFydFZhbHVlKTtcbiAgICAgICAgfVxuICAgICAgICBpZiAodGhpcy5lbmRJbnB1dCkge1xuICAgICAgICAgIHRoaXMuZW5kSW5wdXQuZm9ybUNvbnRyb2wubWFya0FzRGlydHkoKTtcbiAgICAgICAgICB0aGlzLmVuZElucHV0LmZvcm1Db250cm9sLnNldFZhbHVlKHRoaXMuZW5kVmFsdWUpO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKFV0aWwuaXNEZWZpbmVkKHRoaXMuc3RhcnRWYWx1ZSkgJiYgVXRpbC5pc0RlZmluZWQodGhpcy5lbmRWYWx1ZSkpIHtcbiAgICAgICAgICB0aGlzLnNob3dEYXRlcGlja2VyLnZhbHVlID0gZmFsc2U7XG4gICAgICAgIH1cbiAgICB9XG59XG4iLCI8ZGl2IGNsYXNzPVwibXJkLWRhdGUtcmFuZ2UtcGlja2VyLWNvbnRhaW5lclwiPlxyXG4gICAgPG5nLWNvbnRlbnQgc2VsZWN0PVwibXJkLWlucHV0XCI+PC9uZy1jb250ZW50PlxyXG4gICAgPGRpdiAjZGF0ZUlucHV0PjwvZGl2PlxyXG4gICAgPG1yZC1idXR0b24gaWNvbi1idXR0b24gZnVsbEljb24gZGlhbWV0ZXI9XCIyNFwiIGljb25TaXplPVwiMTZcIiAoY2xpY2spPVwic2hvd0RhdGVwaWNrZXIudmFsdWUgPSAhc2hvd0RhdGVwaWNrZXIudmFsdWVcIj48bXJkLWljb24gaWNvbj1cImthbGVuZGVyXCIgY29sb3I9XCIjNDk0OTQ5XCIgc2l6ZT1cIjE2XCI+PC9tcmQtaWNvbj48L21yZC1idXR0b24+XHJcbjwvZGl2PlxyXG5cclxuPG5nLXRlbXBsYXRlXHJcbiAgY2RrLWNvbm5lY3RlZC1vdmVybGF5XHJcbiAgW2Nka0Nvbm5lY3RlZE92ZXJsYXlIYXNCYWNrZHJvcF09XCJ0cnVlXCJcclxuICBjZGtDb25uZWN0ZWRPdmVybGF5QmFja2Ryb3BDbGFzcz1cImNkay1vdmVybGF5LXRyYW5zcGFyZW50LWJhY2tkcm9wXCJcclxuICBbY2RrQ29ubmVjdGVkT3ZlcmxheU9yaWdpbl09XCJkYXRlSW5wdXRFbGVtZW50XCJcclxuICBbY2RrQ29ubmVjdGVkT3ZlcmxheU9wZW5dPVwic2hvd0RhdGVwaWNrZXIudmFsdWVcIlxyXG4gIFtjZGtDb25uZWN0ZWRPdmVybGF5UG9zaXRpb25zXT1cIl9wb3NpdGlvbnNcIlxyXG4gIChiYWNrZHJvcENsaWNrKT1cInNob3dEYXRlcGlja2VyLnZhbHVlID0gZmFsc2VcIlxyXG4+XHJcbiAgPG1yZC1kYXRlcGlja2VyXHJcbiAgICByYW5nZS1waWNrZXJcclxuICAgIFtzdGFydERhdGVdPVwic3RhcnRWYWx1ZVwiXHJcbiAgICBbZW5kRGF0ZV09XCJlbmRWYWx1ZVwiXHJcbiAgICBbbWluXT1cIm1pblwiXHJcbiAgICBbbWF4XT1cIm1heFwiXHJcbiAgICAoZGF0ZVJhbmdlQ2hhbmdlZCk9XCJyYW5nZUNoYW5nZWQoJGV2ZW50KVwiXHJcbiAgPjwvbXJkLWRhdGVwaWNrZXI+XHJcbjwvbmctdGVtcGxhdGU+Il19