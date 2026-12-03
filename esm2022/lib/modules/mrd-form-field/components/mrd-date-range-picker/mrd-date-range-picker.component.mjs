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
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibXJkLWRhdGUtcmFuZ2UtcGlja2VyLmNvbXBvbmVudC5qcyIsInNvdXJjZVJvb3QiOiIiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uL3Byb2plY3RzL21yZC1jb3JlLXVpL3NyYy9saWIvbW9kdWxlcy9tcmQtZm9ybS1maWVsZC9jb21wb25lbnRzL21yZC1kYXRlLXJhbmdlLXBpY2tlci9tcmQtZGF0ZS1yYW5nZS1waWNrZXIuY29tcG9uZW50LnRzIiwiLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vcHJvamVjdHMvbXJkLWNvcmUtdWkvc3JjL2xpYi9tb2R1bGVzL21yZC1mb3JtLWZpZWxkL2NvbXBvbmVudHMvbXJkLWRhdGUtcmFuZ2UtcGlja2VyL21yZC1kYXRlLXJhbmdlLXBpY2tlci5jb21wb25lbnQuaHRtbCJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFDQSxPQUFPLEVBQWlCLFNBQVMsRUFBZ0IsZUFBZSxFQUFjLEtBQUssRUFBYSxTQUFTLEVBQUUsTUFBTSxlQUFlLENBQUM7QUFDakksT0FBTyxNQUFrQixNQUFNLFFBQVEsQ0FBQztBQUN4QyxPQUFPLEVBQUUsZUFBZSxFQUFFLElBQUksRUFBRSxNQUFNLFVBQVUsQ0FBQztBQUNqRCxPQUFPLEVBQUUsaUJBQWlCLEVBQUUsTUFBTSxrQ0FBa0MsQ0FBQzs7Ozs7Ozs7O0lDV25FLHlDQU9DO0lBREMsb05BQW9CLGVBQUEsMkJBQW9CLENBQUEsSUFBQztJQUMxQyxpQkFBaUI7OztJQUxoQiw2Q0FBd0IsNEJBQUEsbUJBQUEsbUJBQUE7Ozs7QURMNUIsTUFBTSxPQUFPLDJCQUEyQjtJQUVLLE1BQU0sQ0FBK0I7SUFDaEYsd0ZBQXdGO0lBQ3pDLGdCQUFnQixDQUEwQjtJQUV6Rix1RkFBdUY7SUFDdkYsSUFBYSxHQUFHLENBQUMsSUFBcUI7UUFDcEMsSUFBSSxDQUFDLElBQUksR0FBRyxJQUFJLENBQUM7UUFDakIsSUFBSSxDQUFDLGtCQUFrQixFQUFFLENBQUM7SUFDNUIsQ0FBQztJQUNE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QUksQ0FBQyxRQUFRLENBQUMsV0FBVyxDQUFDLFFBQVEsQ0FBQyxJQUFJLENBQUMsUUFBUSxDQUFDLENBQUM7U0FDbkQ7UUFFRCxJQUFJLElBQUksQ0FBQyxTQUFTLENBQUMsSUFBSSxDQUFDLFVBQVUsQ0FBQyxJQUFJLElBQUksQ0FBQyxTQUFTLENBQUMsSUFBSSxDQUFDLFFBQVEsQ0FBQyxFQUFFO1lBQ3BFLElBQUksQ0FBQyxjQUFjLENBQUMsS0FBSyxHQUFHLEtBQUssQ0FBQztTQUNuQztJQUNMLENBQUM7d0dBckhRLDJCQUEyQjs0RkFBM0IsMkJBQTJCO3dDQUVyQixpQkFBaUI7Ozs7Ozs7Ozs7O1lDZHBDLDhCQUE2QztZQUN6QyxrQkFBNEM7WUFDNUMsK0JBQXNCO1lBQ3RCLHFDQUFvSDtZQUF2RCxvS0FBc0Q7WUFBQyw4QkFBK0Q7WUFBQSxpQkFBYSxFQUFBO1lBR3BNLDRGQWlCYztZQVZaLHdKQUF3QyxLQUFLLElBQUM7O1lBTDlDLGVBQXVDO1lBQXZDLHFEQUF1QyxtREFBQSxxREFBQSxnREFBQTs7O3VGREk1QiwyQkFBMkI7Y0FMdkMsU0FBUzsyQkFDRSx1QkFBdUI7c0NBTVUsTUFBTTtrQkFBaEQsZUFBZTttQkFBQyxpQkFBaUI7WUFFYSxnQkFBZ0I7a0JBQTlELFNBQVM7bUJBQUMsV0FBVyxFQUFFLEVBQUMsTUFBTSxFQUFFLElBQUksRUFBQztZQUd6QixHQUFHO2tCQUFmLEtBQUs7WUFVTyxHQUFHO2tCQUFmLEtBQUsiLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgeyBDb25uZWN0ZWRQb3NpdGlvbiB9IGZyb20gJ0Bhbmd1bGFyL2Nkay9vdmVybGF5JztcclxuaW1wb3J0IHsgQWZ0ZXJWaWV3SW5pdCwgQ29tcG9uZW50LCBDb250ZW50Q2hpbGQsIENvbnRlbnRDaGlsZHJlbiwgRWxlbWVudFJlZiwgSW5wdXQsIFF1ZXJ5TGlzdCwgVmlld0NoaWxkIH0gZnJvbSAnQGFuZ3VsYXIvY29yZSc7XHJcbmltcG9ydCBtb21lbnQsIHsgTW9tZW50IH0gZnJvbSAnbW9tZW50JztcclxuaW1wb3J0IHsgT2JzZXJ2YWJsZVZhbHVlLCBVdGlsIH0gZnJvbSAnbXJkLWNvcmUnO1xyXG5pbXBvcnQgeyBNcmRJbnB1dENvbXBvbmVudCB9IGZyb20gJy4uL21yZC1pbnB1dC9tcmQtaW5wdXQuY29tcG9uZW50JztcclxuaW1wb3J0IHsgTXJkRGF0dW1zZ3JlbnplIH0gZnJvbSAnLi4vbXJkLWRhdGVwaWNrZXIvbXJkLWRhdGVwaWNrZXIuY29tcG9uZW50JztcclxuXHJcbkBDb21wb25lbnQoe1xyXG4gIHNlbGVjdG9yOiAnbXJkLWRhdGUtcmFuZ2UtcGlja2VyJyxcclxuICB0ZW1wbGF0ZVVybDogJy4vbXJkLWRhdGUtcmFuZ2UtcGlja2VyLmNvbXBvbmVudC5odG1sJyxcclxuICBzdHlsZVVybHM6IFsnLi9tcmQtZGF0ZS1yYW5nZS1waWNrZXIuY29tcG9uZW50LnNjc3MnXVxyXG59KVxyXG5leHBvcnQgY2xhc3MgTXJkRGF0ZVJhbmdlUGlja2VyQ29tcG9uZW50IGltcGxlbWVudHMgQWZ0ZXJWaWV3SW5pdCB7XHJcblxyXG4gIEBDb250ZW50Q2hpbGRyZW4oTXJkSW5wdXRDb21wb25lbnQpIHB1YmxpYyBpbnB1dHM6IFF1ZXJ5TGlzdDxNcmRJbnB1dENvbXBvbmVudD47XHJcbiAgLy8gc3RhdGljLCBkYW1pdCBkZXIgT3ZlcmxheS1VcnNwcnVuZyBzY2hvbiBiZWltIGVyc3RlbiBSZW5kZXJuIGZlc3RzdGVodCAoc29uc3QgTkcwMTAwKVxyXG4gIEBWaWV3Q2hpbGQoJ2RhdGVJbnB1dCcsIHtzdGF0aWM6IHRydWV9KSBwdWJsaWMgZGF0ZUlucHV0RWxlbWVudDogRWxlbWVudFJlZjxIVE1MRWxlbWVudD47XHJcblxyXG4gIC8qKiBGcnVlaGVzdGVzIERhdHVtIGltIEthbGVuZGVyOyBnaWx0IGF1Y2ggZnVlciBkaWUgUHJ1ZWZ1bmcgdm9uIFN0YXJ0LSB1bmQgRW5kZmVsZCAqL1xyXG4gIEBJbnB1dCgpIHNldCBtaW4od2VydDogTXJkRGF0dW1zZ3JlbnplKSB7XHJcbiAgICB0aGlzLl9taW4gPSB3ZXJ0O1xyXG4gICAgdGhpcy5ncmVuemVuV2VpdGVyZ2ViZW4oKTtcclxuICB9XHJcbiAgZ2V0IG1pbigpOiBNcmREYXR1bXNncmVuemUge1xyXG4gICAgcmV0dXJuIHRoaXMuX21pbjtcclxuICB9XHJcbiAgcHJpdmF0ZSBfbWluOiBNcmREYXR1bXNncmVuemUgPSBudWxsO1xyXG5cclxuICAvKiogU3BhZXRlc3RlcyBEYXR1bSBpbSBLYWxlbmRlcjsgZ2lsdCBhdWNoIGZ1ZXIgZGllIFBydWVmdW5nIHZvbiBTdGFydC0gdW5kIEVuZGZlbGQgKi9cclxuICBASW5wdXQoKSBzZXQgbWF4KHdlcnQ6IE1yZERhdHVtc2dyZW56ZSkge1xyXG4gICAgdGhpcy5fbWF4ID0gd2VydDtcclxuICAgIHRoaXMuZ3JlbnplbldlaXRlcmdlYmVuKCk7XHJcbiAgfVxyXG4gIGdldCBtYXgoKTogTXJkRGF0dW1zZ3JlbnplIHtcclxuICAgIHJldHVybiB0aGlzLl9tYXg7XHJcbiAgfVxyXG4gIHByaXZhdGUgX21heDogTXJkRGF0dW1zZ3JlbnplID0gbnVsbDtcclxuXHJcbiAgcHVibGljIHNob3dEYXRlcGlja2VyOiBPYnNlcnZhYmxlVmFsdWU8Ym9vbGVhbj4gPSBuZXcgT2JzZXJ2YWJsZVZhbHVlKGZhbHNlKTtcclxuXHJcbiAgcHVibGljIHN0YXJ0VmFsdWU6IE1vbWVudCB8IG51bGwgPSBudWxsO1xyXG4gIHB1YmxpYyBlbmRWYWx1ZTogTW9tZW50IHwgbnVsbCA9IG51bGw7XHJcblxyXG4gIHB1YmxpYyBzdGFydElucHV0OiBNcmRJbnB1dENvbXBvbmVudCB8IG51bGwgPSBudWxsO1xyXG4gIHB1YmxpYyBlbmRJbnB1dDogTXJkSW5wdXRDb21wb25lbnQgfCBudWxsID0gbnVsbDtcclxuXHJcbiAgX3Bvc2l0aW9uczogQ29ubmVjdGVkUG9zaXRpb25bXSA9IFtcclxuICAgICAgICB7XHJcbiAgICAgICAgICBvcmlnaW5YOiAnc3RhcnQnLFxyXG4gICAgICAgICAgb3JpZ2luWTogJ2JvdHRvbScsXHJcbiAgICAgICAgICBvdmVybGF5WDogJ3N0YXJ0JyxcclxuICAgICAgICAgIG92ZXJsYXlZOiAndG9wJyxcclxuICAgICAgICB9LFxyXG4gICAgICAgIHtcclxuICAgICAgICAgIG9yaWdpblg6ICdlbmQnLFxyXG4gICAgICAgICAgb3JpZ2luWTogJ2JvdHRvbScsXHJcbiAgICAgICAgICBvdmVybGF5WDogJ2VuZCcsXHJcbiAgICAgICAgICBvdmVybGF5WTogJ3RvcCcsXHJcbiAgICAgICAgfSxcclxuICAgICAgICB7XHJcbiAgICAgICAgICBvcmlnaW5YOiAnc3RhcnQnLFxyXG4gICAgICAgICAgb3JpZ2luWTogJ3RvcCcsXHJcbiAgICAgICAgICBvdmVybGF5WDogJ3N0YXJ0JyxcclxuICAgICAgICAgIG92ZXJsYXlZOiAnYm90dG9tJ1xyXG4gICAgICAgIH0sXHJcbiAgICAgICAge1xyXG4gICAgICAgICAgb3JpZ2luWDogJ2VuZCcsXHJcbiAgICAgICAgICBvcmlnaW5ZOiAndG9wJyxcclxuICAgICAgICAgIG92ZXJsYXlYOiAnZW5kJyxcclxuICAgICAgICAgIG92ZXJsYXlZOiAnYm90dG9tJ1xyXG4gICAgICAgIH0sXHJcbiAgICAgIF07XHJcblxyXG5cclxuICAgIGNvbnN0cnVjdG9yKCkge31cclxuXHJcbiAgICBuZ0FmdGVyVmlld0luaXQoKTogdm9pZCB7XHJcbiAgICAgIHRoaXMuc3RhcnRJbnB1dCA9IHRoaXMuaW5wdXRzLmZpbmQoaW5wdXQgPT4gaW5wdXQucmFuZ2VTdGFydCk7XHJcbiAgICAgIHRoaXMuZW5kSW5wdXQgPSB0aGlzLmlucHV0cy5maW5kKGlucHV0ID0+IGlucHV0LnJhbmdlRW5kKTtcclxuXHJcbiAgICAgIGlmICghdGhpcy5zdGFydElucHV0IHx8ICF0aGlzLmVuZElucHV0KSB7XHJcbiAgICAgICAgdGhyb3cgbmV3IEVycm9yKCdCb3RoIHN0YXJ0IGFuZCBlbmQgaW5wdXRzIG11c3QgYmUgcHJvdmlkZWQgaW4gbXJkLWRhdGUtcmFuZ2UtcGlja2VyJyk7XHJcbiAgICAgIH1cclxuXHJcbiAgICAgIHRoaXMuZ3JlbnplbldlaXRlcmdlYmVuKCk7XHJcblxyXG4gICAgICB0aGlzLnN0YXJ0VmFsdWUgPSBtb21lbnQodGhpcy5zdGFydElucHV0LmZvcm1Db250cm9sLnZhbHVlLCAnREQuTU0uWVlZWScpLnV0Yyh0cnVlKSB8fCBudWxsO1xyXG4gICAgICB0aGlzLmVuZFZhbHVlID0gbW9tZW50KHRoaXMuZW5kSW5wdXQuZm9ybUNvbnRyb2wudmFsdWUsICdERC5NTS5ZWVlZJykudXRjKHRydWUpIHx8IG51bGw7XHJcblxyXG4gICAgICB0aGlzLnN0YXJ0SW5wdXQuZm9ybUNvbnRyb2wudmFsdWVDaGFuZ2VzLnN1YnNjcmliZSh2YWx1ZSA9PiB7XHJcbiAgICAgICAgdGhpcy5zdGFydFZhbHVlID0gdmFsdWUgPyBtb21lbnQodmFsdWUsICdERC5NTS5ZWVlZJykudXRjKHRydWUpIDogbnVsbDtcclxuICAgICAgfSk7XHJcbiAgICAgIHRoaXMuZW5kSW5wdXQuZm9ybUNvbnRyb2wudmFsdWVDaGFuZ2VzLnN1YnNjcmliZSh2YWx1ZSA9PiB7XHJcbiAgICAgICAgdGhpcy5lbmRWYWx1ZSA9IHZhbHVlID8gbW9tZW50KHZhbHVlLCAnREQuTU0uWVlZWScpLnV0Yyh0cnVlKSA6IG51bGw7XHJcbiAgICAgIH0pO1xyXG4gICAgfVxyXG5cclxuICAgIC8qKiBOdXIgZ2VzZXR6dGUgR3JlbnplbjogR3JlbnplbiBkaXJla3QgYW4gZGVuIEZlbGRlcm4gYmxlaWJlbiBzb25zdCBiZXN0ZWhlbiAqL1xyXG4gICAgcHJpdmF0ZSBncmVuemVuV2VpdGVyZ2ViZW4oKTogdm9pZCB7XHJcbiAgICAgIFt0aGlzLnN0YXJ0SW5wdXQsIHRoaXMuZW5kSW5wdXRdLmZvckVhY2goKGlucHV0OiBNcmRJbnB1dENvbXBvbmVudHxudWxsKSA9PiB7XHJcbiAgICAgICAgaWYgKCFVdGlsLmlzRGVmaW5lZChpbnB1dCkpIHtcclxuICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcbiAgICAgICAgaWYgKFV0aWwuaXNEZWZpbmVkKHRoaXMuX21pbikpIHtcclxuICAgICAgICAgIGlucHV0Lm1pbiA9IHRoaXMuX21pbjtcclxuICAgICAgICB9XHJcbiAgICAgICAgaWYgKFV0aWwuaXNEZWZpbmVkKHRoaXMuX21heCkpIHtcclxuICAgICAgICAgIGlucHV0Lm1heCA9IHRoaXMuX21heDtcclxuICAgICAgICB9XHJcbiAgICAgIH0pO1xyXG4gICAgfVxyXG5cclxuICAgIHB1YmxpYyByYW5nZUNoYW5nZWQodmFsdWU6IHtzdGFydDogTW9tZW50fG51bGwsIGVuZDogTW9tZW50fG51bGx9KTogdm9pZCB7XHJcbiAgICAgICAgdGhpcy5zdGFydFZhbHVlID0gdmFsdWUuc3RhcnQ7XHJcbiAgICAgICAgdGhpcy5lbmRWYWx1ZSA9IHZhbHVlLmVuZDtcclxuXHJcbiAgICAgICAgLy8gQXVzd2FobCBpbSBLYWxlbmRlciBkdXJjaCBkZW4gQmVudXR6ZXI6IGRpcnR5IHZvciBzZXRWYWx1ZSwgd2llIGJlaSBlaW5lciBFaW5nYWJlIGluIG1yZC1pbnB1dFxyXG4gICAgICAgIGlmICh0aGlzLnN0YXJ0SW5wdXQpIHtcclxuICAgICAgICAgIHRoaXMuc3RhcnRJbnB1dC5mb3JtQ29udHJvbC5tYXJrQXNEaXJ0eSgpO1xyXG4gICAgICAgICAgdGhpcy5zdGFydElucHV0LmZvcm1Db250cm9sLnNldFZhbHVlKHRoaXMuc3RhcnRWYWx1ZSk7XHJcbiAgICAgICAgfVxyXG4gICAgICAgIGlmICh0aGlzLmVuZElucHV0KSB7XHJcbiAgICAgICAgICB0aGlzLmVuZElucHV0LmZvcm1Db250cm9sLm1hcmtBc0RpcnR5KCk7XHJcbiAgICAgICAgICB0aGlzLmVuZElucHV0LmZvcm1Db250cm9sLnNldFZhbHVlKHRoaXMuZW5kVmFsdWUpO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgaWYgKFV0aWwuaXNEZWZpbmVkKHRoaXMuc3RhcnRWYWx1ZSkgJiYgVXRpbC5pc0RlZmluZWQodGhpcy5lbmRWYWx1ZSkpIHtcclxuICAgICAgICAgIHRoaXMuc2hvd0RhdGVwaWNrZXIudmFsdWUgPSBmYWxzZTtcclxuICAgICAgICB9XHJcbiAgICB9XHJcbn1cclxuIiwiPGRpdiBjbGFzcz1cIm1yZC1kYXRlLXJhbmdlLXBpY2tlci1jb250YWluZXJcIj5cclxuICAgIDxuZy1jb250ZW50IHNlbGVjdD1cIm1yZC1pbnB1dFwiPjwvbmctY29udGVudD5cclxuICAgIDxkaXYgI2RhdGVJbnB1dD48L2Rpdj5cclxuICAgIDxtcmQtYnV0dG9uIGljb24tYnV0dG9uIGZ1bGxJY29uIGRpYW1ldGVyPVwiMjRcIiBpY29uU2l6ZT1cIjE2XCIgKGNsaWNrKT1cInNob3dEYXRlcGlja2VyLnZhbHVlID0gIXNob3dEYXRlcGlja2VyLnZhbHVlXCI+PG1yZC1pY29uIGljb249XCJrYWxlbmRlclwiIGNvbG9yPVwiIzQ5NDk0OVwiIHNpemU9XCIxNlwiPjwvbXJkLWljb24+PC9tcmQtYnV0dG9uPlxyXG48L2Rpdj5cclxuXHJcbjxuZy10ZW1wbGF0ZVxyXG4gIGNkay1jb25uZWN0ZWQtb3ZlcmxheVxyXG4gIFtjZGtDb25uZWN0ZWRPdmVybGF5SGFzQmFja2Ryb3BdPVwidHJ1ZVwiXHJcbiAgY2RrQ29ubmVjdGVkT3ZlcmxheUJhY2tkcm9wQ2xhc3M9XCJjZGstb3ZlcmxheS10cmFuc3BhcmVudC1iYWNrZHJvcFwiXHJcbiAgW2Nka0Nvbm5lY3RlZE92ZXJsYXlPcmlnaW5dPVwiZGF0ZUlucHV0RWxlbWVudFwiXHJcbiAgW2Nka0Nvbm5lY3RlZE92ZXJsYXlPcGVuXT1cInNob3dEYXRlcGlja2VyLnZhbHVlXCJcclxuICBbY2RrQ29ubmVjdGVkT3ZlcmxheVBvc2l0aW9uc109XCJfcG9zaXRpb25zXCJcclxuICAoYmFja2Ryb3BDbGljayk9XCJzaG93RGF0ZXBpY2tlci52YWx1ZSA9IGZhbHNlXCJcclxuPlxyXG4gIDxtcmQtZGF0ZXBpY2tlclxyXG4gICAgcmFuZ2UtcGlja2VyXHJcbiAgICBbc3RhcnREYXRlXT1cInN0YXJ0VmFsdWVcIlxyXG4gICAgW2VuZERhdGVdPVwiZW5kVmFsdWVcIlxyXG4gICAgW21pbl09XCJtaW5cIlxyXG4gICAgW21heF09XCJtYXhcIlxyXG4gICAgKGRhdGVSYW5nZUNoYW5nZWQpPVwicmFuZ2VDaGFuZ2VkKCRldmVudClcIlxyXG4gID48L21yZC1kYXRlcGlja2VyPlxyXG48L25nLXRlbXBsYXRlPiJdfQ==