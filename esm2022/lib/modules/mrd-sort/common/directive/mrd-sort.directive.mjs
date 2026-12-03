import { Directive, EventEmitter, Input, Output, booleanAttribute } from '@angular/core';
import { Subject } from 'rxjs';
import * as i0 from "@angular/core";
/**
 * Haelt die Sortierung fuer alle `mrd-sort-header` darunter (Tabellenkopf, Div-Zeile o. Ae.).
 * Der Zustand kommt von aussen (`[mrdSort]`), z. B. aus einem Cookie; `mrdSortChange` meldet nur Klicks.
 *
 * `<tr [mrdSort]="sortierung" (mrdSortChange)="sortieren($event)"><th mrd-sort-header="datum">Datum</th></tr>`
 */
export class MrdSortDirective {
    /** Ohne Wert (`mrdSort` als reines Attribut) ist nichts sortiert */
    set sortierung(value) {
        this.active = value ? value.active : null;
        this.direction = value ? value.direction : '';
        this.zustandGeaendert.next();
    }
    /** Richtung beim ersten Klick auf eine Spalte; je Spalte ueber `start` am Header ueberschreibbar */
    start = 'asc';
    /** Dritter Klick hebt die Sortierung auf; ohne bleibt es beim Wechsel zwischen auf- und absteigend */
    clear = false;
    set disabled(value) {
        this._disabled = value;
        this.zustandGeaendert.next();
    }
    get disabled() {
        return this._disabled;
    }
    _disabled = false;
    mrdSortChange = new EventEmitter();
    active = null;
    direction = '';
    /** Informiert die Header (OnPush) ueber Aenderungen */
    zustandGeaendert = new Subject();
    ngOnDestroy() {
        this.zustandGeaendert.complete();
    }
    /** Wird vom Header beim Klick aufgerufen */
    sortieren(id, start) {
        const erste = start || this.start;
        this.direction = this.naechsteRichtung(id, erste);
        this.active = this.direction ? id : null;
        this.zustandGeaendert.next();
        this.mrdSortChange.emit({ active: this.active ?? id, direction: this.direction });
    }
    naechsteRichtung(id, erste) {
        if (this.active !== id || !this.direction) {
            return erste;
        }
        if (this.direction === erste) {
            return erste === 'asc' ? 'desc' : 'asc';
        }
        return this.clear ? '' : erste;
    }
    /** @nocollapse */ static ɵfac = function MrdSortDirective_Factory(t) { return new (t || MrdSortDirective)(); };
    /** @nocollapse */ static ɵdir = /** @pureOrBreakMyCode */ i0.ɵɵdefineDirective({ type: MrdSortDirective, selectors: [["", "mrdSort", ""]], inputs: { sortierung: ["mrdSort", "sortierung"], start: ["mrdSortStart", "start"], clear: ["mrdSortClear", "clear", booleanAttribute], disabled: ["mrdSortDisabled", "disabled", booleanAttribute] }, outputs: { mrdSortChange: "mrdSortChange" }, exportAs: ["mrdSort"], features: [i0.ɵɵInputTransformsFeature] });
}
(function () { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(MrdSortDirective, [{
        type: Directive,
        args: [{
                selector: '[mrdSort]',
                exportAs: 'mrdSort'
            }]
    }], null, { sortierung: [{
            type: Input,
            args: ['mrdSort']
        }], start: [{
            type: Input,
            args: ['mrdSortStart']
        }], clear: [{
            type: Input,
            args: [{ alias: 'mrdSortClear', transform: booleanAttribute }]
        }], disabled: [{
            type: Input,
            args: [{ alias: 'mrdSortDisabled', transform: booleanAttribute }]
        }], mrdSortChange: [{
            type: Output
        }] }); })();
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibXJkLXNvcnQuZGlyZWN0aXZlLmpzIiwic291cmNlUm9vdCI6IiIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vcHJvamVjdHMvbXJkLWNvcmUtdWkvc3JjL2xpYi9tb2R1bGVzL21yZC1zb3J0L2NvbW1vbi9kaXJlY3RpdmUvbXJkLXNvcnQuZGlyZWN0aXZlLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBLE9BQU8sRUFBRSxTQUFTLEVBQUUsWUFBWSxFQUFFLEtBQUssRUFBYSxNQUFNLEVBQUUsZ0JBQWdCLEVBQUUsTUFBTSxlQUFlLENBQUM7QUFDcEcsT0FBTyxFQUFFLE9BQU8sRUFBRSxNQUFNLE1BQU0sQ0FBQzs7QUFHL0I7Ozs7O0dBS0c7QUFLSCxNQUFNLE9BQU8sZ0JBQWdCO0lBRTNCLG9FQUFvRTtJQUNwRSxJQUE2QixVQUFVLENBQUMsS0FBZ0M7UUFDdEUsSUFBSSxDQUFDLE1BQU0sR0FBRyxLQUFLLENBQUMsQ0FBQyxDQUFDLEtBQUssQ0FBQyxNQUFNLENBQUMsQ0FBQyxDQUFDLElBQUksQ0FBQztRQUMxQyxJQUFJLENBQUMsU0FBUyxHQUFHLEtBQUssQ0FBQyxDQUFDLENBQUMsS0FBSyxDQUFDLFNBQVMsQ0FBQyxDQUFDLENBQUMsRUFBRSxDQUFDO1FBQzlDLElBQUksQ0FBQyxnQkFBZ0IsQ0FBQyxJQUFJLEVBQUUsQ0FBQztJQUMvQixDQUFDO0lBRUQsb0dBQW9HO0lBQ3RFLEtBQUssR0FBa0MsS0FBSyxDQUFDO0lBRTNFLHNHQUFzRztJQUNsQyxLQUFLLEdBQVksS0FBSyxDQUFDO0lBRTNGLElBQTJFLFFBQVEsQ0FBQyxLQUFjO1FBQ2hHLElBQUksQ0FBQyxTQUFTLEdBQUcsS0FBSyxDQUFDO1FBQ3ZCLElBQUksQ0FBQyxnQkFBZ0IsQ0FBQyxJQUFJLEVBQUUsQ0FBQztJQUMvQixDQUFDO0lBQ0QsSUFBVyxRQUFRO1FBQ2pCLE9BQU8sSUFBSSxDQUFDLFNBQVMsQ0FBQztJQUN4QixDQUFDO0lBQ08sU0FBUyxHQUFZLEtBQUssQ0FBQztJQUVULGFBQWEsR0FBZ0MsSUFBSSxZQUFZLEVBQWlCLENBQUM7SUFFbEcsTUFBTSxHQUFXLElBQUksQ0FBQztJQUN0QixTQUFTLEdBQXFCLEVBQUUsQ0FBQztJQUV4Qyx1REFBdUQ7SUFDdkMsZ0JBQWdCLEdBQWtCLElBQUksT0FBTyxFQUFRLENBQUM7SUFFdEUsV0FBVztRQUNULElBQUksQ0FBQyxnQkFBZ0IsQ0FBQyxRQUFRLEVBQUUsQ0FBQztJQUNuQyxDQUFDO0lBRUQsNENBQTRDO0lBQ3JDLFNBQVMsQ0FBQyxFQUFVLEVBQUUsS0FBcUM7UUFDaEUsTUFBTSxLQUFLLEdBQWtDLEtBQUssSUFBSSxJQUFJLENBQUMsS0FBSyxDQUFDO1FBQ2pFLElBQUksQ0FBQyxTQUFTLEdBQUcsSUFBSSxDQUFDLGdCQUFnQixDQUFDLEVBQUUsRUFBRSxLQUFLLENBQUMsQ0FBQztRQUNsRCxJQUFJLENBQUMsTUFBTSxHQUFHLElBQUksQ0FBQyxTQUFTLENBQUMsQ0FBQyxDQUFDLEVBQUUsQ0FBQyxDQUFDLENBQUMsSUFBSSxDQUFDO1FBQ3pDLElBQUksQ0FBQyxnQkFBZ0IsQ0FBQyxJQUFJLEVBQUUsQ0FBQztRQUM3QixJQUFJLENBQUMsYUFBYSxDQUFDLElBQUksQ0FBQyxFQUFFLE1BQU0sRUFBRSxJQUFJLENBQUMsTUFBTSxJQUFJLEVBQUUsRUFBRSxTQUFTLEVBQUUsSUFBSSxDQUFDLFNBQVMsRUFBRSxDQUFDLENBQUM7SUFDcEYsQ0FBQztJQUVPLGdCQUFnQixDQUFDLEVBQVUsRUFBRSxLQUFvQztRQUN2RSxJQUFJLElBQUksQ0FBQyxNQUFNLEtBQUssRUFBRSxJQUFJLENBQUMsSUFBSSxDQUFDLFNBQVMsRUFBRTtZQUN6QyxPQUFPLEtBQUssQ0FBQztTQUNkO1FBQ0QsSUFBSSxJQUFJLENBQUMsU0FBUyxLQUFLLEtBQUssRUFBRTtZQUM1QixPQUFPLEtBQUssS0FBSyxLQUFLLENBQUMsQ0FBQyxDQUFDLE1BQU0sQ0FBQyxDQUFDLENBQUMsS0FBSyxDQUFDO1NBQ3pDO1FBQ0QsT0FBTyxJQUFJLENBQUMsS0FBSyxDQUFDLENBQUMsQ0FBQyxFQUFFLENBQUMsQ0FBQyxDQUFDLEtBQUssQ0FBQztJQUNqQyxDQUFDOzZGQXJEVSxnQkFBZ0I7NEZBQWhCLGdCQUFnQix3SkFhZSxnQkFBZ0IsNkNBRWIsZ0JBQWdCOzt1RkFmbEQsZ0JBQWdCO2NBSjVCLFNBQVM7ZUFBQztnQkFDVCxRQUFRLEVBQUUsV0FBVztnQkFDckIsUUFBUSxFQUFFLFNBQVM7YUFDcEI7Z0JBSThCLFVBQVU7a0JBQXRDLEtBQUs7bUJBQUMsU0FBUztZQU9jLEtBQUs7a0JBQWxDLEtBQUs7bUJBQUMsY0FBYztZQUcrQyxLQUFLO2tCQUF4RSxLQUFLO21CQUFDLEVBQUMsS0FBSyxFQUFFLGNBQWMsRUFBRSxTQUFTLEVBQUUsZ0JBQWdCLEVBQUM7WUFFZ0IsUUFBUTtrQkFBbEYsS0FBSzttQkFBQyxFQUFDLEtBQUssRUFBRSxpQkFBaUIsRUFBRSxTQUFTLEVBQUUsZ0JBQWdCLEVBQUM7WUFTcEMsYUFBYTtrQkFBdEMsTUFBTSIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7IERpcmVjdGl2ZSwgRXZlbnRFbWl0dGVyLCBJbnB1dCwgT25EZXN0cm95LCBPdXRwdXQsIGJvb2xlYW5BdHRyaWJ1dGUgfSBmcm9tICdAYW5ndWxhci9jb3JlJztcclxuaW1wb3J0IHsgU3ViamVjdCB9IGZyb20gJ3J4anMnO1xyXG5pbXBvcnQgeyBNcmRTb3J0RGlyZWN0aW9uLCBNcmRTb3J0aWVydW5nIH0gZnJvbSAnLi4vbW9kZWwvbXJkLXNvcnQubW9kZWwnO1xyXG5cclxuLyoqXHJcbiAqIEhhZWx0IGRpZSBTb3J0aWVydW5nIGZ1ZXIgYWxsZSBgbXJkLXNvcnQtaGVhZGVyYCBkYXJ1bnRlciAoVGFiZWxsZW5rb3BmLCBEaXYtWmVpbGUgby4gQWUuKS5cclxuICogRGVyIFp1c3RhbmQga29tbXQgdm9uIGF1c3NlbiAoYFttcmRTb3J0XWApLCB6LiBCLiBhdXMgZWluZW0gQ29va2llOyBgbXJkU29ydENoYW5nZWAgbWVsZGV0IG51ciBLbGlja3MuXHJcbiAqXHJcbiAqIGA8dHIgW21yZFNvcnRdPVwic29ydGllcnVuZ1wiIChtcmRTb3J0Q2hhbmdlKT1cInNvcnRpZXJlbigkZXZlbnQpXCI+PHRoIG1yZC1zb3J0LWhlYWRlcj1cImRhdHVtXCI+RGF0dW08L3RoPjwvdHI+YFxyXG4gKi9cclxuQERpcmVjdGl2ZSh7XHJcbiAgc2VsZWN0b3I6ICdbbXJkU29ydF0nLFxyXG4gIGV4cG9ydEFzOiAnbXJkU29ydCdcclxufSlcclxuZXhwb3J0IGNsYXNzIE1yZFNvcnREaXJlY3RpdmUgaW1wbGVtZW50cyBPbkRlc3Ryb3kge1xyXG5cclxuICAvKiogT2huZSBXZXJ0IChgbXJkU29ydGAgYWxzIHJlaW5lcyBBdHRyaWJ1dCkgaXN0IG5pY2h0cyBzb3J0aWVydCAqL1xyXG4gIEBJbnB1dCgnbXJkU29ydCcpIHB1YmxpYyBzZXQgc29ydGllcnVuZyh2YWx1ZTogTXJkU29ydGllcnVuZyB8ICcnIHwgbnVsbCkge1xyXG4gICAgdGhpcy5hY3RpdmUgPSB2YWx1ZSA/IHZhbHVlLmFjdGl2ZSA6IG51bGw7XHJcbiAgICB0aGlzLmRpcmVjdGlvbiA9IHZhbHVlID8gdmFsdWUuZGlyZWN0aW9uIDogJyc7XHJcbiAgICB0aGlzLnp1c3RhbmRHZWFlbmRlcnQubmV4dCgpO1xyXG4gIH1cclxuXHJcbiAgLyoqIFJpY2h0dW5nIGJlaW0gZXJzdGVuIEtsaWNrIGF1ZiBlaW5lIFNwYWx0ZTsgamUgU3BhbHRlIHVlYmVyIGBzdGFydGAgYW0gSGVhZGVyIHVlYmVyc2NocmVpYmJhciAqL1xyXG4gIEBJbnB1dCgnbXJkU29ydFN0YXJ0JykgcHVibGljIHN0YXJ0OiBFeGNsdWRlPE1yZFNvcnREaXJlY3Rpb24sICcnPiA9ICdhc2MnO1xyXG5cclxuICAvKiogRHJpdHRlciBLbGljayBoZWJ0IGRpZSBTb3J0aWVydW5nIGF1Zjsgb2huZSBibGVpYnQgZXMgYmVpbSBXZWNoc2VsIHp3aXNjaGVuIGF1Zi0gdW5kIGFic3RlaWdlbmQgKi9cclxuICBASW5wdXQoe2FsaWFzOiAnbXJkU29ydENsZWFyJywgdHJhbnNmb3JtOiBib29sZWFuQXR0cmlidXRlfSkgcHVibGljIGNsZWFyOiBib29sZWFuID0gZmFsc2U7XHJcblxyXG4gIEBJbnB1dCh7YWxpYXM6ICdtcmRTb3J0RGlzYWJsZWQnLCB0cmFuc2Zvcm06IGJvb2xlYW5BdHRyaWJ1dGV9KSBwdWJsaWMgc2V0IGRpc2FibGVkKHZhbHVlOiBib29sZWFuKSB7XHJcbiAgICB0aGlzLl9kaXNhYmxlZCA9IHZhbHVlO1xyXG4gICAgdGhpcy56dXN0YW5kR2VhZW5kZXJ0Lm5leHQoKTtcclxuICB9XHJcbiAgcHVibGljIGdldCBkaXNhYmxlZCgpOiBib29sZWFuIHtcclxuICAgIHJldHVybiB0aGlzLl9kaXNhYmxlZDtcclxuICB9XHJcbiAgcHJpdmF0ZSBfZGlzYWJsZWQ6IGJvb2xlYW4gPSBmYWxzZTtcclxuXHJcbiAgQE91dHB1dCgpIHB1YmxpYyByZWFkb25seSBtcmRTb3J0Q2hhbmdlOiBFdmVudEVtaXR0ZXI8TXJkU29ydGllcnVuZz4gPSBuZXcgRXZlbnRFbWl0dGVyPE1yZFNvcnRpZXJ1bmc+KCk7XHJcblxyXG4gIHB1YmxpYyBhY3RpdmU6IHN0cmluZyA9IG51bGw7XHJcbiAgcHVibGljIGRpcmVjdGlvbjogTXJkU29ydERpcmVjdGlvbiA9ICcnO1xyXG5cclxuICAvKiogSW5mb3JtaWVydCBkaWUgSGVhZGVyIChPblB1c2gpIHVlYmVyIEFlbmRlcnVuZ2VuICovXHJcbiAgcHVibGljIHJlYWRvbmx5IHp1c3RhbmRHZWFlbmRlcnQ6IFN1YmplY3Q8dm9pZD4gPSBuZXcgU3ViamVjdDx2b2lkPigpO1xyXG5cclxuICBuZ09uRGVzdHJveSgpOiB2b2lkIHtcclxuICAgIHRoaXMuenVzdGFuZEdlYWVuZGVydC5jb21wbGV0ZSgpO1xyXG4gIH1cclxuXHJcbiAgLyoqIFdpcmQgdm9tIEhlYWRlciBiZWltIEtsaWNrIGF1ZmdlcnVmZW4gKi9cclxuICBwdWJsaWMgc29ydGllcmVuKGlkOiBzdHJpbmcsIHN0YXJ0PzogRXhjbHVkZTxNcmRTb3J0RGlyZWN0aW9uLCAnJz4pOiB2b2lkIHtcclxuICAgIGNvbnN0IGVyc3RlOiBFeGNsdWRlPE1yZFNvcnREaXJlY3Rpb24sICcnPiA9IHN0YXJ0IHx8IHRoaXMuc3RhcnQ7XHJcbiAgICB0aGlzLmRpcmVjdGlvbiA9IHRoaXMubmFlY2hzdGVSaWNodHVuZyhpZCwgZXJzdGUpO1xyXG4gICAgdGhpcy5hY3RpdmUgPSB0aGlzLmRpcmVjdGlvbiA/IGlkIDogbnVsbDtcclxuICAgIHRoaXMuenVzdGFuZEdlYWVuZGVydC5uZXh0KCk7XHJcbiAgICB0aGlzLm1yZFNvcnRDaGFuZ2UuZW1pdCh7IGFjdGl2ZTogdGhpcy5hY3RpdmUgPz8gaWQsIGRpcmVjdGlvbjogdGhpcy5kaXJlY3Rpb24gfSk7XHJcbiAgfVxyXG5cclxuICBwcml2YXRlIG5hZWNoc3RlUmljaHR1bmcoaWQ6IHN0cmluZywgZXJzdGU6IEV4Y2x1ZGU8TXJkU29ydERpcmVjdGlvbiwgJyc+KTogTXJkU29ydERpcmVjdGlvbiB7XHJcbiAgICBpZiAodGhpcy5hY3RpdmUgIT09IGlkIHx8ICF0aGlzLmRpcmVjdGlvbikge1xyXG4gICAgICByZXR1cm4gZXJzdGU7XHJcbiAgICB9XHJcbiAgICBpZiAodGhpcy5kaXJlY3Rpb24gPT09IGVyc3RlKSB7XHJcbiAgICAgIHJldHVybiBlcnN0ZSA9PT0gJ2FzYycgPyAnZGVzYycgOiAnYXNjJztcclxuICAgIH1cclxuICAgIHJldHVybiB0aGlzLmNsZWFyID8gJycgOiBlcnN0ZTtcclxuICB9XHJcbn1cclxuIl19