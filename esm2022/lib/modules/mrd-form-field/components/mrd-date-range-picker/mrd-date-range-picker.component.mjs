import { Component, ContentChildren, ViewChild } from '@angular/core';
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
    i0.ɵɵproperty("startDate", ctx_r1.startValue)("endDate", ctx_r1.endValue);
} }
const _c1 = [[["mrd-input"]]];
const _c2 = ["mrd-input"];
export class MrdDateRangePickerComponent {
    inputs;
    // static, damit der Overlay-Ursprung schon beim ersten Rendern feststeht (sonst NG0100)
    dateInputElement;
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
        this.startValue = moment(this.startInput.formControl.value, 'DD.MM.YYYY').utc(true) || null;
        this.endValue = moment(this.endInput.formControl.value, 'DD.MM.YYYY').utc(true) || null;
        this.startInput.formControl.valueChanges.subscribe(value => {
            this.startValue = value ? moment(value, 'DD.MM.YYYY').utc(true) : null;
        });
        this.endInput.formControl.valueChanges.subscribe(value => {
            this.endValue = value ? moment(value, 'DD.MM.YYYY').utc(true) : null;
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
        } }, ngContentSelectors: _c2, decls: 7, vars: 4, consts: [[1, "mrd-date-range-picker-container"], ["dateInput", ""], ["icon-button", "", "fullIcon", "", "diameter", "24", "iconSize", "16", 3, "click"], ["icon", "kalender", "color", "#494949", "size", "16"], ["cdk-connected-overlay", "", "cdkConnectedOverlayBackdropClass", "cdk-overlay-transparent-backdrop", 3, "cdkConnectedOverlayHasBackdrop", "cdkConnectedOverlayOrigin", "cdkConnectedOverlayOpen", "cdkConnectedOverlayPositions", "backdropClick"], ["range-picker", "", 3, "startDate", "endDate", "dateRangeChanged"]], template: function MrdDateRangePickerComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵprojectionDef(_c1);
            i0.ɵɵelementStart(0, "div", 0);
            i0.ɵɵprojection(1);
            i0.ɵɵelement(2, "div", null, 1);
            i0.ɵɵelementStart(4, "mrd-button", 2);
            i0.ɵɵlistener("click", function MrdDateRangePickerComponent_Template_mrd_button_click_4_listener() { return ctx.showDatepicker.value = !ctx.showDatepicker.value; });
            i0.ɵɵelement(5, "mrd-icon", 3);
            i0.ɵɵelementEnd()();
            i0.ɵɵtemplate(6, MrdDateRangePickerComponent_ng_template_6_Template, 1, 2, "ng-template", 4);
            i0.ɵɵlistener("backdropClick", function MrdDateRangePickerComponent_Template_ng_template_backdropClick_6_listener() { return ctx.showDatepicker.value = false; });
        } if (rf & 2) {
            i0.ɵɵadvance(6);
            i0.ɵɵproperty("cdkConnectedOverlayHasBackdrop", true)("cdkConnectedOverlayOrigin", ctx.dateInputElement)("cdkConnectedOverlayOpen", ctx.showDatepicker.value)("cdkConnectedOverlayPositions", ctx._positions);
        } }, dependencies: [i1.CdkConnectedOverlay, i2.MrdButtonComponent, i3.MrdIconComponent, i4.MrdDatepickerComponent], styles: [".mrd-date-range-picker-container[_ngcontent-%COMP%]{display:flex;flex-direction:row}"] });
}
(function () { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(MrdDateRangePickerComponent, [{
        type: Component,
        args: [{ selector: 'mrd-date-range-picker', template: "<div class=\"mrd-date-range-picker-container\">\r\n    <ng-content select=\"mrd-input\"></ng-content>\r\n    <div #dateInput></div>\r\n    <mrd-button icon-button fullIcon diameter=\"24\" iconSize=\"16\" (click)=\"showDatepicker.value = !showDatepicker.value\"><mrd-icon icon=\"kalender\" color=\"#494949\" size=\"16\"></mrd-icon></mrd-button>\r\n</div>\r\n\r\n<ng-template\r\n  cdk-connected-overlay\r\n  [cdkConnectedOverlayHasBackdrop]=\"true\"\r\n  cdkConnectedOverlayBackdropClass=\"cdk-overlay-transparent-backdrop\"\r\n  [cdkConnectedOverlayOrigin]=\"dateInputElement\"\r\n  [cdkConnectedOverlayOpen]=\"showDatepicker.value\"\r\n  [cdkConnectedOverlayPositions]=\"_positions\"\r\n  (backdropClick)=\"showDatepicker.value = false\"\r\n>\r\n  <mrd-datepicker\r\n    range-picker\r\n    [startDate]=\"startValue\"\r\n    [endDate]=\"endValue\"\r\n    (dateRangeChanged)=\"rangeChanged($event)\"\r\n  ></mrd-datepicker>\r\n</ng-template>", styles: [".mrd-date-range-picker-container{display:flex;flex-direction:row}\n"] }]
    }], function () { return []; }, { inputs: [{
            type: ContentChildren,
            args: [MrdInputComponent]
        }], dateInputElement: [{
            type: ViewChild,
            args: ['dateInput', { static: true }]
        }] }); })();
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibXJkLWRhdGUtcmFuZ2UtcGlja2VyLmNvbXBvbmVudC5qcyIsInNvdXJjZVJvb3QiOiIiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uL3Byb2plY3RzL21yZC1jb3JlLXVpL3NyYy9saWIvbW9kdWxlcy9tcmQtZm9ybS1maWVsZC9jb21wb25lbnRzL21yZC1kYXRlLXJhbmdlLXBpY2tlci9tcmQtZGF0ZS1yYW5nZS1waWNrZXIuY29tcG9uZW50LnRzIiwiLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vcHJvamVjdHMvbXJkLWNvcmUtdWkvc3JjL2xpYi9tb2R1bGVzL21yZC1mb3JtLWZpZWxkL2NvbXBvbmVudHMvbXJkLWRhdGUtcmFuZ2UtcGlja2VyL21yZC1kYXRlLXJhbmdlLXBpY2tlci5jb21wb25lbnQuaHRtbCJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFDQSxPQUFPLEVBQWlCLFNBQVMsRUFBZ0IsZUFBZSxFQUF5QixTQUFTLEVBQUUsTUFBTSxlQUFlLENBQUM7QUFDMUgsT0FBTyxNQUFrQixNQUFNLFFBQVEsQ0FBQztBQUN4QyxPQUFPLEVBQUUsZUFBZSxFQUFFLElBQUksRUFBRSxNQUFNLFVBQVUsQ0FBQztBQUNqRCxPQUFPLEVBQUUsaUJBQWlCLEVBQUUsTUFBTSxrQ0FBa0MsQ0FBQzs7Ozs7Ozs7O0lDV25FLHlDQUtDO0lBREMsb05BQW9CLGVBQUEsMkJBQW9CLENBQUEsSUFBQztJQUMxQyxpQkFBaUI7OztJQUhoQiw2Q0FBd0IsNEJBQUE7Ozs7QURONUIsTUFBTSxPQUFPLDJCQUEyQjtJQUVLLE1BQU0sQ0FBK0I7SUFDaEYsd0ZBQXdGO0lBQ3pDLGdCQUFnQixDQUEwQjtJQUVsRixjQUFjLEdBQTZCLElBQUksZUFBZSxDQUFDLEtBQUssQ0FBQyxDQUFDO0lBRXRFLFVBQVUsR0FBa0IsSUFBSSxDQUFDO0lBQ2pDLFFBQVEsR0FBa0IsSUFBSSxDQUFDO0lBRS9CLFVBQVUsR0FBNkIsSUFBSSxDQUFDO0lBQzVDLFFBQVEsR0FBNkIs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QUUsQ0FBQztZQUN4QyxJQUFJLENBQUMsUUFBUSxDQUFDLFdBQVcsQ0FBQyxRQUFRLENBQUMsSUFBSSxDQUFDLFFBQVEsQ0FBQyxDQUFDO1NBQ25EO1FBRUQsSUFBSSxJQUFJLENBQUMsU0FBUyxDQUFDLElBQUksQ0FBQyxVQUFVLENBQUMsSUFBSSxJQUFJLENBQUMsU0FBUyxDQUFDLElBQUksQ0FBQyxRQUFRLENBQUMsRUFBRTtZQUNwRSxJQUFJLENBQUMsY0FBYyxDQUFDLEtBQUssR0FBRyxLQUFLLENBQUM7U0FDbkM7SUFDTCxDQUFDO3dHQWhGUSwyQkFBMkI7NEZBQTNCLDJCQUEyQjt3Q0FFckIsaUJBQWlCOzs7Ozs7Ozs7OztZQ2JwQyw4QkFBNkM7WUFDekMsa0JBQTRDO1lBQzVDLCtCQUFzQjtZQUN0QixxQ0FBb0g7WUFBdkQsb0tBQXNEO1lBQUMsOEJBQStEO1lBQUEsaUJBQWEsRUFBQTtZQUdwTSw0RkFlYztZQVJaLHdKQUF3QyxLQUFLLElBQUM7O1lBTDlDLGVBQXVDO1lBQXZDLHFEQUF1QyxtREFBQSxxREFBQSxnREFBQTs7O3VGREc1QiwyQkFBMkI7Y0FMdkMsU0FBUzsyQkFDRSx1QkFBdUI7c0NBTVUsTUFBTTtrQkFBaEQsZUFBZTttQkFBQyxpQkFBaUI7WUFFYSxnQkFBZ0I7a0JBQTlELFNBQVM7bUJBQUMsV0FBVyxFQUFFLEVBQUMsTUFBTSxFQUFFLElBQUksRUFBQyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7IENvbm5lY3RlZFBvc2l0aW9uIH0gZnJvbSAnQGFuZ3VsYXIvY2RrL292ZXJsYXknO1xuaW1wb3J0IHsgQWZ0ZXJWaWV3SW5pdCwgQ29tcG9uZW50LCBDb250ZW50Q2hpbGQsIENvbnRlbnRDaGlsZHJlbiwgRWxlbWVudFJlZiwgUXVlcnlMaXN0LCBWaWV3Q2hpbGQgfSBmcm9tICdAYW5ndWxhci9jb3JlJztcbmltcG9ydCBtb21lbnQsIHsgTW9tZW50IH0gZnJvbSAnbW9tZW50JztcbmltcG9ydCB7IE9ic2VydmFibGVWYWx1ZSwgVXRpbCB9IGZyb20gJ21yZC1jb3JlJztcbmltcG9ydCB7IE1yZElucHV0Q29tcG9uZW50IH0gZnJvbSAnLi4vbXJkLWlucHV0L21yZC1pbnB1dC5jb21wb25lbnQnO1xuXG5AQ29tcG9uZW50KHtcbiAgc2VsZWN0b3I6ICdtcmQtZGF0ZS1yYW5nZS1waWNrZXInLFxuICB0ZW1wbGF0ZVVybDogJy4vbXJkLWRhdGUtcmFuZ2UtcGlja2VyLmNvbXBvbmVudC5odG1sJyxcbiAgc3R5bGVVcmxzOiBbJy4vbXJkLWRhdGUtcmFuZ2UtcGlja2VyLmNvbXBvbmVudC5zY3NzJ11cbn0pXG5leHBvcnQgY2xhc3MgTXJkRGF0ZVJhbmdlUGlja2VyQ29tcG9uZW50IGltcGxlbWVudHMgQWZ0ZXJWaWV3SW5pdCB7XG5cbiAgQENvbnRlbnRDaGlsZHJlbihNcmRJbnB1dENvbXBvbmVudCkgcHVibGljIGlucHV0czogUXVlcnlMaXN0PE1yZElucHV0Q29tcG9uZW50PjtcbiAgLy8gc3RhdGljLCBkYW1pdCBkZXIgT3ZlcmxheS1VcnNwcnVuZyBzY2hvbiBiZWltIGVyc3RlbiBSZW5kZXJuIGZlc3RzdGVodCAoc29uc3QgTkcwMTAwKVxuICBAVmlld0NoaWxkKCdkYXRlSW5wdXQnLCB7c3RhdGljOiB0cnVlfSkgcHVibGljIGRhdGVJbnB1dEVsZW1lbnQ6IEVsZW1lbnRSZWY8SFRNTEVsZW1lbnQ+O1xuXG4gIHB1YmxpYyBzaG93RGF0ZXBpY2tlcjogT2JzZXJ2YWJsZVZhbHVlPGJvb2xlYW4+ID0gbmV3IE9ic2VydmFibGVWYWx1ZShmYWxzZSk7XG5cbiAgcHVibGljIHN0YXJ0VmFsdWU6IE1vbWVudCB8IG51bGwgPSBudWxsO1xuICBwdWJsaWMgZW5kVmFsdWU6IE1vbWVudCB8IG51bGwgPSBudWxsO1xuXG4gIHB1YmxpYyBzdGFydElucHV0OiBNcmRJbnB1dENvbXBvbmVudCB8IG51bGwgPSBudWxsO1xuICBwdWJsaWMgZW5kSW5wdXQ6IE1yZElucHV0Q29tcG9uZW50IHwgbnVsbCA9IG51bGw7XG5cbiAgX3Bvc2l0aW9uczogQ29ubmVjdGVkUG9zaXRpb25bXSA9IFtcbiAgICAgICAge1xuICAgICAgICAgIG9yaWdpblg6ICdzdGFydCcsXG4gICAgICAgICAgb3JpZ2luWTogJ2JvdHRvbScsXG4gICAgICAgICAgb3ZlcmxheVg6ICdzdGFydCcsXG4gICAgICAgICAgb3ZlcmxheVk6ICd0b3AnLFxuICAgICAgICB9LFxuICAgICAgICB7XG4gICAgICAgICAgb3JpZ2luWDogJ2VuZCcsXG4gICAgICAgICAgb3JpZ2luWTogJ2JvdHRvbScsXG4gICAgICAgICAgb3ZlcmxheVg6ICdlbmQnLFxuICAgICAgICAgIG92ZXJsYXlZOiAndG9wJyxcbiAgICAgICAgfSxcbiAgICAgICAge1xuICAgICAgICAgIG9yaWdpblg6ICdzdGFydCcsXG4gICAgICAgICAgb3JpZ2luWTogJ3RvcCcsXG4gICAgICAgICAgb3ZlcmxheVg6ICdzdGFydCcsXG4gICAgICAgICAgb3ZlcmxheVk6ICdib3R0b20nXG4gICAgICAgIH0sXG4gICAgICAgIHtcbiAgICAgICAgICBvcmlnaW5YOiAnZW5kJyxcbiAgICAgICAgICBvcmlnaW5ZOiAndG9wJyxcbiAgICAgICAgICBvdmVybGF5WDogJ2VuZCcsXG4gICAgICAgICAgb3ZlcmxheVk6ICdib3R0b20nXG4gICAgICAgIH0sXG4gICAgICBdO1xuXG5cbiAgICBjb25zdHJ1Y3RvcigpIHt9XG5cbiAgICBuZ0FmdGVyVmlld0luaXQoKTogdm9pZCB7XG4gICAgICB0aGlzLnN0YXJ0SW5wdXQgPSB0aGlzLmlucHV0cy5maW5kKGlucHV0ID0+IGlucHV0LnJhbmdlU3RhcnQpO1xuICAgICAgdGhpcy5lbmRJbnB1dCA9IHRoaXMuaW5wdXRzLmZpbmQoaW5wdXQgPT4gaW5wdXQucmFuZ2VFbmQpO1xuXG4gICAgICBpZiAoIXRoaXMuc3RhcnRJbnB1dCB8fCAhdGhpcy5lbmRJbnB1dCkge1xuICAgICAgICB0aHJvdyBuZXcgRXJyb3IoJ0JvdGggc3RhcnQgYW5kIGVuZCBpbnB1dHMgbXVzdCBiZSBwcm92aWRlZCBpbiBtcmQtZGF0ZS1yYW5nZS1waWNrZXInKTtcbiAgICAgIH1cblxuICAgICAgdGhpcy5zdGFydFZhbHVlID0gbW9tZW50KHRoaXMuc3RhcnRJbnB1dC5mb3JtQ29udHJvbC52YWx1ZSwgJ0RELk1NLllZWVknKS51dGModHJ1ZSkgfHwgbnVsbDtcbiAgICAgIHRoaXMuZW5kVmFsdWUgPSBtb21lbnQodGhpcy5lbmRJbnB1dC5mb3JtQ29udHJvbC52YWx1ZSwgJ0RELk1NLllZWVknKS51dGModHJ1ZSkgfHwgbnVsbDtcblxuICAgICAgdGhpcy5zdGFydElucHV0LmZvcm1Db250cm9sLnZhbHVlQ2hhbmdlcy5zdWJzY3JpYmUodmFsdWUgPT4ge1xuICAgICAgICB0aGlzLnN0YXJ0VmFsdWUgPSB2YWx1ZSA/IG1vbWVudCh2YWx1ZSwgJ0RELk1NLllZWVknKS51dGModHJ1ZSkgOiBudWxsO1xuICAgICAgfSk7XG4gICAgICB0aGlzLmVuZElucHV0LmZvcm1Db250cm9sLnZhbHVlQ2hhbmdlcy5zdWJzY3JpYmUodmFsdWUgPT4ge1xuICAgICAgICB0aGlzLmVuZFZhbHVlID0gdmFsdWUgPyBtb21lbnQodmFsdWUsICdERC5NTS5ZWVlZJykudXRjKHRydWUpIDogbnVsbDtcbiAgICAgIH0pO1xuICAgIH1cblxuICAgIHB1YmxpYyByYW5nZUNoYW5nZWQodmFsdWU6IHtzdGFydDogTW9tZW50fG51bGwsIGVuZDogTW9tZW50fG51bGx9KTogdm9pZCB7XG4gICAgICAgIHRoaXMuc3RhcnRWYWx1ZSA9IHZhbHVlLnN0YXJ0O1xuICAgICAgICB0aGlzLmVuZFZhbHVlID0gdmFsdWUuZW5kO1xuXG4gICAgICAgIC8vIEF1c3dhaGwgaW0gS2FsZW5kZXIgZHVyY2ggZGVuIEJlbnV0emVyOiBkaXJ0eSB2b3Igc2V0VmFsdWUsIHdpZSBiZWkgZWluZXIgRWluZ2FiZSBpbiBtcmQtaW5wdXRcbiAgICAgICAgaWYgKHRoaXMuc3RhcnRJbnB1dCkge1xuICAgICAgICAgIHRoaXMuc3RhcnRJbnB1dC5mb3JtQ29udHJvbC5tYXJrQXNEaXJ0eSgpO1xuICAgICAgICAgIHRoaXMuc3RhcnRJbnB1dC5mb3JtQ29udHJvbC5zZXRWYWx1ZSh0aGlzLnN0YXJ0VmFsdWUpO1xuICAgICAgICB9XG4gICAgICAgIGlmICh0aGlzLmVuZElucHV0KSB7XG4gICAgICAgICAgdGhpcy5lbmRJbnB1dC5mb3JtQ29udHJvbC5tYXJrQXNEaXJ0eSgpO1xuICAgICAgICAgIHRoaXMuZW5kSW5wdXQuZm9ybUNvbnRyb2wuc2V0VmFsdWUodGhpcy5lbmRWYWx1ZSk7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoVXRpbC5pc0RlZmluZWQodGhpcy5zdGFydFZhbHVlKSAmJiBVdGlsLmlzRGVmaW5lZCh0aGlzLmVuZFZhbHVlKSkge1xuICAgICAgICAgIHRoaXMuc2hvd0RhdGVwaWNrZXIudmFsdWUgPSBmYWxzZTtcbiAgICAgICAgfVxuICAgIH1cbn1cbiIsIjxkaXYgY2xhc3M9XCJtcmQtZGF0ZS1yYW5nZS1waWNrZXItY29udGFpbmVyXCI+XHJcbiAgICA8bmctY29udGVudCBzZWxlY3Q9XCJtcmQtaW5wdXRcIj48L25nLWNvbnRlbnQ+XHJcbiAgICA8ZGl2ICNkYXRlSW5wdXQ+PC9kaXY+XHJcbiAgICA8bXJkLWJ1dHRvbiBpY29uLWJ1dHRvbiBmdWxsSWNvbiBkaWFtZXRlcj1cIjI0XCIgaWNvblNpemU9XCIxNlwiIChjbGljayk9XCJzaG93RGF0ZXBpY2tlci52YWx1ZSA9ICFzaG93RGF0ZXBpY2tlci52YWx1ZVwiPjxtcmQtaWNvbiBpY29uPVwia2FsZW5kZXJcIiBjb2xvcj1cIiM0OTQ5NDlcIiBzaXplPVwiMTZcIj48L21yZC1pY29uPjwvbXJkLWJ1dHRvbj5cclxuPC9kaXY+XHJcblxyXG48bmctdGVtcGxhdGVcclxuICBjZGstY29ubmVjdGVkLW92ZXJsYXlcclxuICBbY2RrQ29ubmVjdGVkT3ZlcmxheUhhc0JhY2tkcm9wXT1cInRydWVcIlxyXG4gIGNka0Nvbm5lY3RlZE92ZXJsYXlCYWNrZHJvcENsYXNzPVwiY2RrLW92ZXJsYXktdHJhbnNwYXJlbnQtYmFja2Ryb3BcIlxyXG4gIFtjZGtDb25uZWN0ZWRPdmVybGF5T3JpZ2luXT1cImRhdGVJbnB1dEVsZW1lbnRcIlxyXG4gIFtjZGtDb25uZWN0ZWRPdmVybGF5T3Blbl09XCJzaG93RGF0ZXBpY2tlci52YWx1ZVwiXHJcbiAgW2Nka0Nvbm5lY3RlZE92ZXJsYXlQb3NpdGlvbnNdPVwiX3Bvc2l0aW9uc1wiXHJcbiAgKGJhY2tkcm9wQ2xpY2spPVwic2hvd0RhdGVwaWNrZXIudmFsdWUgPSBmYWxzZVwiXHJcbj5cclxuICA8bXJkLWRhdGVwaWNrZXJcclxuICAgIHJhbmdlLXBpY2tlclxyXG4gICAgW3N0YXJ0RGF0ZV09XCJzdGFydFZhbHVlXCJcclxuICAgIFtlbmREYXRlXT1cImVuZFZhbHVlXCJcclxuICAgIChkYXRlUmFuZ2VDaGFuZ2VkKT1cInJhbmdlQ2hhbmdlZCgkZXZlbnQpXCJcclxuICA+PC9tcmQtZGF0ZXBpY2tlcj5cclxuPC9uZy10ZW1wbGF0ZT4iXX0=