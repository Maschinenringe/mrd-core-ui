import { TemplateRef, ElementRef, Renderer2 } from '@angular/core';
import { Overlay, OverlayPositionBuilder } from '@angular/cdk/overlay';
import * as i0 from "@angular/core";
/** `line-clamp` ohne Wert steht fuer eine Zeile; null, 0 oder ungueltige Werte heben die Begrenzung auf */
export declare function zeilenAnzahlAttribute(value: number | string | null | undefined): number | null;
export declare class ToolTipRendererDirective {
    private _overlay;
    private _overlayPositionBuilder;
    private _elementRef;
    private renderer;
    /**
     * Gibt an, ob der Tooltip angezeigt werden soll
     *
     * @memberof ToolTipRendererDirective
     */
    set showToolTip(value: any);
    private _showToolTip;
    /**
     * Der Text, der im Tooltip angezeigt werden soll
     *
     * @type {string}
     * @memberof ToolTipRendererDirective
     */
    text: string | undefined;
    /**
     * Ein eigenes Template, das im Tooltip angezeigt werden soll
     *
     * @type {TemplateRef<any>}
     * @memberof ToolTipRendererDirective
     */
    contentTemplate: TemplateRef<any>;
    /**
     * Gibt an, ob der Standard-Style des Tooltips verwendet werden soll.
     *
     * Standard: true
     *
     * @type {boolean}
     * @memberof ToolTipRendererDirective
     */
    defaultStyle: boolean;
    /**
     * Die Position, an der der Tooltip angezeigt werden soll.
     *
     * Standard: 'bottom'
     *
     * @type {('top' | 'bottom' | 'left' | 'right')}
     * @memberof ToolTipRendererDirective
     */
    position: 'top' | 'bottom' | 'left' | 'right';
    /**
     * Gibt an, ob der Tooltip nur angezeigt werden soll, wenn der Text abgeschnitten wird.
     *
     * Standard: false
     *
     * @type {boolean}
     * @memberof ToolTipRendererDirective
     */
    showIfTruncated: boolean;
    /**
     * Wenn gesetzt, wird der Tooltip nur angezeigt, wenn der Inhalt des Elements abgeschnitten wird
     *
     * @type {HTMLElement}
     * @memberof ToolTipRendererDirective
     */
    showOnTruncatedElement: HTMLElement;
    /**
     * Begrenzt den Inhalt auf hoechstens so viele Zeilen und kuerzt ihn mit "…".
     * Zusammen mit `showIfTruncated` erscheint der Tooltip nur, wenn Text abgeschnitten ist.
     * Die Direktive setzt dafuer `display: -webkit-box` am Element.
     *
     * Beispiel: `<span [mrdToolTip]="text" showIfTruncated [line-clamp]="2">{{text}}</span>`
     */
    set lineClamp(value: number | null);
    get lineClamp(): number | null;
    private _lineClamp;
    private zeilenbegrenzungGesetzt;
    /**
     * Gibt an, ob der Tooltip geöffnet bleiben soll, wenn der Mauszeiger über dem Tooltip ist.
     *
     * Standard: false
     *
     * @type {boolean}
     * @memberof ToolTipRendererDirective
     */
    keepOnTooltipHover: boolean;
    /**
     * Gibt an, wie lange gewartet werden soll, bevor der Tooltip angezeigt wird.
     *
     * Wert in Millisekunden
     *
     * Standard: 0
     *
     * @type {number}
     * @memberof ToolTipRendererDirective
     */
    showDelay: number;
    /**
     * Gibt an, wie lange gewartet werden soll, bevor der Tooltip geschlossen wird.
     *
     * Wert in Millisekunden
     *
     * Standard: 0
     *
     * @type {number}
     * @memberof ToolTipRendererDirective
     */
    hideDelay: number;
    /**
     * Zeigt den Tooltip auch, wenn das Element per Tastatur fokussiert wird (nicht bei Fokus durch Mausklick).
     * Wirkt nur, wenn das Element selbst fokussierbar ist.
     *
     * Standard: true
     *
     * @type {boolean}
     * @memberof ToolTipRendererDirective
     */
    showOnFocus: boolean;
    private _overlayRef;
    private disabled;
    private tooltipRef;
    private origin;
    constructor(_overlay: Overlay, _overlayPositionBuilder: OverlayPositionBuilder, _elementRef: ElementRef, renderer: Renderer2);
    ngOnInit(): void;
    /**
     * This method will be called whenever the mouse enters in the Host element
     * i.e. where this directive is applied
     * This method will show the tooltip by instantiating the CustomToolTipComponent and attaching to the overlay
     */
    show(): void;
    private isMouseOverTooltip;
    /**
     * This method will be called when the mouse goes out of the host element
     * i.e. where this directive is applied
     * This method will close the tooltip by detaching the overlay from the view
     */
    hide(event?: MouseEvent): void;
    zeigenBeiFokus(): void;
    schliessenBeiBlur(): void;
    /** Escape schließt den Tooltip, ohne den Fokus zu verschieben */
    schliessenBeiEscape(): void;
    private istTastaturFokus;
    /**
     * Destroy lifecycle event handler
     * This method will make sure to close the tooltip
     */
    ngOnDestroy(): void;
    private zeilenbegrenzungAnwenden;
    /**
     * This method will close the tooltip by detaching the component from the overlay
     */
    private closeToolTip;
    static ɵfac: i0.ɵɵFactoryDeclaration<ToolTipRendererDirective, never>;
    static ɵdir: i0.ɵɵDirectiveDeclaration<ToolTipRendererDirective, "[mrdToolTip]", ["mrdToolTip"], { "showToolTip": { "alias": "showToolTip"; "required": false; }; "text": { "alias": "mrdToolTip"; "required": false; }; "contentTemplate": { "alias": "contentTemplate"; "required": false; }; "defaultStyle": { "alias": "defaultStyle"; "required": false; }; "position": { "alias": "position"; "required": false; }; "showIfTruncated": { "alias": "showIfTruncated"; "required": false; }; "showOnTruncatedElement": { "alias": "showOnTruncatedElement"; "required": false; }; "lineClamp": { "alias": "line-clamp"; "required": false; }; "keepOnTooltipHover": { "alias": "keepOnTooltipHover"; "required": false; }; "showDelay": { "alias": "showDelay"; "required": false; }; "hideDelay": { "alias": "hideDelay"; "required": false; }; "showOnFocus": { "alias": "showOnFocus"; "required": false; }; }, {}, never, never, false, never>;
    static ngAcceptInputType_showIfTruncated: unknown;
    static ngAcceptInputType_lineClamp: number | string | null | undefined;
    static ngAcceptInputType_keepOnTooltipHover: unknown;
    static ngAcceptInputType_showDelay: unknown;
    static ngAcceptInputType_hideDelay: unknown;
    static ngAcceptInputType_showOnFocus: unknown;
}
