import { Observable, Subject } from 'rxjs';
import * as i0 from '@angular/core';
import { ErrorHandler, AfterViewInit, OnChanges, OnDestroy, EventEmitter, ElementRef, SimpleChanges, ChangeDetectorRef, NgZone, OnInit, TemplateRef, Renderer2, InjectionToken, ViewRef, ViewContainerRef, QueryList, ComponentRef, Injector, AfterViewChecked, TrackByFunction, AfterContentInit, DoCheck, EnvironmentProviders } from '@angular/core';
import moment, { Moment } from 'moment';
import { ValidatorFn } from '@angular/forms';
import { IValidator, BasePushStrategyObject, ObservableValue, BaseObject, AccessableFormControl, AccessableFormArray } from 'mrd-core';
import { HttpClient, HttpBackend } from '@angular/common/http';
import { SafeResourceUrl, DomSanitizer, SafeHtml } from '@angular/platform-browser';
import * as i2 from '@angular/common';
import * as i17 from '@angular/cdk/overlay';
import { Overlay, OverlayPositionBuilder, OverlayRef, ConnectedPosition } from '@angular/cdk/overlay';
import { Router, ActivatedRoute } from '@angular/router';
import { ComponentType } from '@angular/cdk/portal';
import * as i7 from '@angular/cdk/table';
import { CdkTable, CdkFooterRow, CdkHeaderRow, CdkRow, CdkCellDef, CdkCell, CdkColumnDef, CdkFooterCellDef, CdkFooterCell, CdkHeaderCellDef, CdkHeaderCell, CdkFooterRowDef, CdkHeaderRowDef, CdkNoDataRow, CdkRowDef } from '@angular/cdk/table';
import { DataSource } from '@angular/cdk/collections';

type IconDirection = 'right' | 'down' | 'left' | 'up';
interface IconBuildConfig {
    outer?: string;
    inner?: string;
    color?: string;
    outerColor?: string;
    innerColor?: string;
    size?: number | string;
    innerDirection?: IconDirection | number;
}
/** Baut aus Symbolen im 64x64-Raster (aeusserer Rahmen + inneres Symbol) ein SVG. */
declare class IconFactoryService {
    static build(config: IconBuildConfig): string;
    private static resolveDirection;
    private static extractSvgContent;
    /** Ersetzt vorhandene fill- und stroke-Farben; `none` bleibt erhalten, damit Aussparungen nicht gefuellt werden. */
    private static applyColor;
    static ɵfac: i0.ɵɵFactoryDeclaration<IconFactoryService, never>;
    static ɵprov: i0.ɵɵInjectableDeclaration<IconFactoryService>;
}

declare enum IconName {
    OUTLINE = "outline",
    FULL = "full",
    DASHED = "dashed",
    BEARBEITEN = "bearbeiten",
    LOESCHEN = "loeschen",
    CHECK = "check",
    PFEIL = "pfeil",
    SCHLIESSEN = "schliessen",
    PLUS = "plus",
    ABWEICHUNG = "abweichung",
    DOWNLOAD = "download",
    DREIPUNKT_HORIZONTAL = "dreipunkt_horizontal",
    DREIPUNKT_VERTIKAL = "dreipunkt_vertikal",
    FRAGEZEICHEN = "fragezeichen",
    INFO = "info",
    KOPIEREN = "kopieren",
    OEFFNEN = "oeffnen",
    PLAY = "play",
    SUCHE = "suche",
    TELEFON = "telefon",
    UPLOAD = "upload",
    STERN = "stern",
    STERN_LEER = "stern_leer",
    LISTE = "liste",
    LABOR = "labor",
    VERKNUEPFEN = "verknuepfen",
    VERKNUEPFUNG_LOESEN = "verknuepfung_loesen",
    AUSRUFEZEICHEN = "ausrufezeichen",
    WARNUNG = "warnung",
    BUCH = "buch",
    DUPLIZIEREN = "duplizieren",
    PFEIL_BEIDSEITIG = "pfeil_beidseitig",
    TRENNEN = "trennen",
    SPEICHERN = "speichern",
    TAUSCHEN = "tauschen",
    VERBINDEN = "verbinden",
    ALLES_AUSWAEHLEN = "alles_auswaehlen",
    SPIEGELN = "spiegeln",
    SCHNEIDEN = "schneiden",
    LINIE = "linie",
    LINEAL = "lineal",
    KALENDER = "kalender"
}

/** Mitgelieferte Symbolnamen mit Autovervollstaendigung; eigene Symbole des Hosts sind als beliebiger String erlaubt. */
type MrdIconSymbol = IconName | `${IconName}` | (string & {});
type MrdIconOuter = 'outline' | 'full' | 'dashed';
/** Namensraum, unter dem alle Symbole per `svgIcon="mrd:<symbol>[-outline|-full|-dashed][-up|-down|-left|-right]"` abrufbar sind */
declare const MRD_ICON_NAMESPACE = "mrd";
interface MrdIconSvgOptions {
    symbol?: MrdIconSymbol;
    outer?: MrdIconOuter;
    /** Farbe fuer Rahmen und Symbol; Standard `currentColor` (Textfarbe der Umgebung) */
    color?: string;
    innerColor?: string;
    outerColor?: string;
    direction?: IconDirection | number;
    size?: number | string;
}
/** Symbol mit optionaler groesserer Variante fuer die Darstellung ohne Rahmen */
interface MrdIconSymbolDefinition {
    /** Symbol fuer den Rahmen; fehlt es, gibt es das Symbol nur ohne Rahmen */
    svg?: string;
    pur?: string;
}
/** Symbol einer vordefinierten Schaltflaeche, siehe `MrdDefinedButton.icon` */
interface MrdIconDefinition {
    symbol: MrdIconSymbol;
    outer?: MrdIconOuter;
    direction?: IconDirection | number;
}
/**
 * Verwaltet die Symbole im 64x64-Raster, aus denen die IconFactory Icons baut:
 * die mitgelieferten aus `IconLib` und eigene des Hosts (`provideMrdIcons({symbols})`).
 */
declare class MrdIconSymbolRegistryService {
    /**
     * Zuletzt erzeugte Instanz, für statische Helfer wie `PredefinedIconsService.GenerateIcon`,
     * die ohne Dependency Injection auskommen müssen.
     * @docs-private
     */
    static aktuelleInstanz: MrdIconSymbolRegistryService | null;
    private readonly _aenderungen;
    /** Meldet, dass Symbole hinzugekommen oder ersetzt worden sind, z. B. nach dem Laden aus der Datenbank */
    readonly aenderungen$: Observable<void>;
    private readonly symbole;
    /** Varianten ohne Rahmen, siehe `IconLib.PurMap` */
    private readonly purSymbole;
    constructor();
    /**
     * Registriert ein eigenes Symbol (Pfade im 64x64-Raster, mit oder ohne umschliessendes `<svg>`).
     * Enthaelt es weder `fill` noch `stroke`, wird es gefuellt dargestellt, damit es sich einfaerben laesst.
     * @param svg Symbol fuer die Darstellung im Rahmen; leer, wenn es das Symbol nur ohne Rahmen gibt
     * @param pur Optionale groessere Variante, die ohne Rahmen statt `svg` verwendet wird
     * @security Das Markup wird ohne Sanitizing ins DOM uebernommen - nur Symbole aus dem eigenen Code registrieren.
     */
    addSymbol(name: string, svg: string | null, pur?: string): this;
    /** Registriert mehrere Symbole und meldet die Änderung nur einmal */
    addSymbols(symbole: Record<string, string | MrdIconSymbolDefinition>): this;
    hasPurSymbol(name: string): boolean;
    /** true, wenn es eine eigene Variante für die Darstellung im Rahmen gibt */
    hasRahmenSymbol(name: string): boolean;
    /** true für die Rahmen `outline`, `full` und `dashed`, die das Symbol umschließen */
    istRahmen(name: string): boolean;
    /** true, wenn das Symbol mit der Bibliothek ausgeliefert wird (`IconLib`); es kann trotzdem überschrieben sein */
    istMitgeliefert(name: string): boolean;
    /** true, wenn es das Symbol mit oder ohne Rahmen gibt */
    hasSymbol(name: string): boolean;
    getSymbolNames(): string[];
    /** Baut das SVG; wirft einen Fehler bei unbekanntem Symbol. */
    createSvg(options: MrdIconSvgOptions): string;
    /**
     * Baut das SVG zu einem Namen wie `bearbeiten-outline` oder `pfeil-full-down`; null bei unbekanntem Symbol.
     * Reihenfolge: Symbol, optional Rahmen, optional Richtung.
     */
    createSvgFromName(name: string): string | null;
    /**
     * Im Rahmen das Rahmen-Symbol, ohne Rahmen die Variante ohne Rahmen; fehlt die passende, wird die jeweils andere genommen
     * (ein reines Pur-Symbol im Rahmen kann den Kreis überdecken). undefined bei unbekanntem Symbol.
     */
    findeSymbol(name: string, mitRahmen: boolean): string | undefined;
    private symbolSetzen;
    /** Wie `findeSymbol`, wirft aber einen Fehler bei unbekanntem Symbol */
    private symbolLesen;
    private static normalisieren;
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdIconSymbolRegistryService, never>;
    static ɵprov: i0.ɵɵInjectableDeclaration<MrdIconSymbolRegistryService>;
}

interface MrdConfigModel {
    baseFont?: MrdBaseFont;
    baseColors: MrdBaseColor;
    button?: MrdButton;
    sButton?: MrdSButton;
    geoIcon?: MrdGeoIcon;
    formField?: {
        focusColor?: string;
        focusColorDark?: string;
        /** Wird aus focusColor errechnet, wenn nicht angegeben */
        focusColorOutline?: string;
        errorColor?: string;
        erroColorDark?: string;
        /** Wird aus errorColor errechnet, wenn nicht angegeben */
        errorColorOutline?: string;
        borderRadius?: string;
        borderRadiusRounded?: string;
        fill?: {
            backgroundColor?: string;
        };
        newFill?: {
            backgroundColor?: string;
        };
        input?: {
            color?: string;
        };
    };
    checkbox?: MrdCheckbox;
    toggleSwitch?: MrdToggleSwitch;
    list?: MrdList;
    toolbar?: MrdToolbar;
    sidenav?: MrdSidenav;
    icon?: MrdIcon;
    expansionPanel?: MrdExpansionPanel;
    sort?: MrdSort;
}
interface MrdBaseFont {
    size?: string;
    family?: string;
    weight?: string;
}
interface MrdBaseColor {
    primary?: string | MrdBaseColorTheme;
    accent?: string | MrdBaseColorTheme;
    warn?: string | MrdBaseColorTheme;
    disabled?: string | MrdBaseColorTheme;
}
interface MrdBaseColorButton {
    primary?: string | MrdBaseColorTheme;
    accent?: string | MrdBaseColorTheme;
    warn?: string | MrdBaseColorTheme;
    disabled?: MrdBaseColorTheme;
}
interface MrdBaseColorTheme {
    text: string;
    background: string;
    border?: string | MrdBorder;
}
interface MrdButton extends MrdBaseColorButton, MrdButtonAppearance {
    outline?: MrdButtonAppearance;
    flat?: MrdButtonAppearance;
    raised?: MrdButtonAppearance;
    icon?: MrdButtonAppearance;
    fab?: MrdButtonAppearance;
    miniFab?: MrdButtonAppearance;
    toggle?: MrdButtonAppearance;
}
interface MrdButtonAppearance extends MrdBaseColorButton {
    backgroundColor?: string;
    textLightColor?: string;
    textDarkColor?: string;
    hoverColor?: string;
    activeColor?: string;
    progressColor?: string;
    unselectedBgColor?: string;
    border?: string | MrdBorder;
    borderRadius?: string;
    fontSize?: string;
    fontFamily?: string;
    minHeight?: string;
    diameter?: string;
    iconSize?: string;
}
interface MrdSButton extends MrdSButtonTheme, MrdSButtonSize {
    primary?: MrdSButtonTheme;
    secondary?: MrdSButtonTheme;
    negative?: MrdSButtonTheme;
    neutralLight?: MrdSButtonTheme;
    neutralHard?: MrdSButtonTheme;
    textOnlyDarkHover?: MrdSButtonTheme;
    small?: MrdSButtonSize;
    icon?: MrdSButtonSize;
    fullIcon?: MrdSButtonSize;
    definedButtons?: {
        bearbeiten: MrdDefinedButton;
        speichern: MrdDefinedButton;
        abbrechen: MrdDefinedButton;
        schliessenIcon: MrdDefinedButton;
        loeschen: MrdDefinedButton;
        hinzufuegen: MrdDefinedButton;
    };
}
interface MrdSButtonTheme {
    text?: MrdSButtonStateColor;
    background?: MrdSButtonStateColor;
    progress?: MrdSButtonStateColor;
    border?: MrdSButtonStateColor | string;
}
interface MrdSButtonStateColor {
    default?: string;
    hover?: string;
    disabled?: string;
    active?: string;
}
interface MrdSButtonSize {
    padding?: string;
    borderRadius?: string;
    font?: MrdBaseFont;
    minHeight?: string;
    diameter?: string;
    iconSize?: string;
    iconSizeNumber?: number;
    textIconGap?: string;
}
interface MrdBorder {
    width: string;
    style: string;
    color: string;
}
interface MrdDefinedButton {
    text?: string;
    theme?: MrdSButtonType;
    iconEnd?: boolean;
    /** Symbol per mrd-icon in der Textfarbe des Buttons; fuer die vordefinierten Buttons der Standard */
    icon?: MrdIconDefinition;
    /** Eigene SVGs je Zustand (mrd-icon-group), wenn Icon oder Farbe von der Textfarbe abweichen; hat Vorrang vor `icon` */
    iconGroup?: MrdDefinedButtonIconGroup;
}
interface MrdDefinedButtonIconGroup {
    default?: (size: number) => string;
    disabled?: (size: number) => string;
    hover?: (size: number) => string;
    active?: (size: number) => string;
}
interface MrdGeoIcon {
    width?: string;
    height?: string;
    margin?: string;
    transitionTime?: string;
    mainColor?: string;
    mainSelectedColor?: string;
    overlayColor?: string;
    overlaySelectedColor?: string;
    backColor?: string;
    backSelectedColor?: string;
    mainOpacity?: number;
    mainSelectedOpacity?: number;
    overlayOpacity?: number;
    overlaySelectedOpacity?: number;
    backOpacity?: number;
    backSelectedOpacity?: number;
}
interface MrdCheckbox extends MrdBaseColor {
    fill?: {
        unselected?: MrdBaseColor;
        selected?: MrdBaseColor;
    };
    outline?: {
        unselected?: MrdBaseColor;
        selected?: MrdBaseColor;
    };
    checkboxSize?: string;
}
interface MrdToggleSwitch {
    width?: string;
    height?: string;
    bgColor?: string;
    bgNeutralColor?: string;
    knobColor?: string;
    knobNeutralColor?: string;
    bgDisabledColor?: string;
    knobDisabledColor?: string;
    slim?: MrdToggleSwitchSlim;
}
/** Schmale Schiene mit rundem Knopf in voller Hoehe (`<mrd-toggle-switch slim>`) */
interface MrdToggleSwitchSlim {
    width?: string;
    /** Durchmesser des Knopfs */
    height?: string;
    trackHeight?: string;
    knobBorder?: string;
}
interface MrdList {
    /** Zeilenhoehe in px, beim Virtual Scrolling muss sie fuer alle Eintraege gleich sein */
    itemSize?: number;
    selectedBackgroundColor?: string;
    selectedTextColor?: string;
    hoverColor?: string;
    dividerColor?: string;
}
interface MrdToolbarTheme {
    background?: string;
    text?: string;
}
interface MrdToolbar {
    height?: string;
    padding?: string;
    fontSize?: string;
    fontWeight?: string;
    backgroundColor?: string;
    textColor?: string;
    green?: MrdToolbarTheme;
    grey?: MrdToolbarTheme;
    blue?: MrdToolbarTheme;
}
interface MrdSidenav {
    /** Unterhalb dieser Fensterbreite (px) gilt die Ansicht als mobil */
    breakpoint?: number;
    width?: string;
    maxWidth?: string;
}
interface MrdIcon {
    /** Groesse fuer `<mrd-icon icon="...">`, wenn `size` ausdruecklich leer gesetzt ist; sonst gilt der Standard von `size` (24px) */
    size?: string;
}
declare enum MrdSButtonType {
    PRIMARY = "primary",
    SECONDARY = "secondary",
    NEGATIVE = "negative",
    NEUTRAL_LIGHT = "neutralLight",
    NEUTRAL_HARD = "neutralHard",
    TEXT_ONLY = "textOnly",
    TEXT_ONLY_DARK_HOVER = "textOnlyDarkHover"
}
declare enum MrdSButtonSizeType {
    SMALL = "small",
    BIG = "big",
    ICON = "icon",
    FULL_ICON = "fullIcon"
}
interface MrdExpansionPanel {
    headerHeight?: string;
    headerPadding?: string;
    headerBackground?: string;
    headerColor?: string;
    background?: string;
    /** Dauer des Auf- und Zuklappens, z. B. "225ms"; "0ms" schaltet die Animation ab */
    animationDuration?: string;
}
interface MrdSort {
    arrowSize?: string;
}

declare class ConfigUtil {
    private static config?;
    private static customConfig?;
    static setConfig(config: MrdConfigModel): void;
    static getConfig(): MrdConfigModel;
    private static extendObject;
    static getMostSpecificValue(entry: string[]): any;
    private static get baseConfig();
}

declare class ColorUtil {
    static isHexColor(color: string): boolean;
    static isRgbColor(color: string): boolean;
    static isRgbaColor(color: string): boolean;
    static hexToRgb(hex: string): {
        r: number;
        g: number;
        b: number;
    };
    static hexToRgba(hex: string): {
        r: number;
        g: number;
        b: number;
        a: number;
    };
    static hexHasAlpha(hex: string): boolean;
    static rgbToHex(r: number, g: number, b: number, a?: number): string;
    static rgbaToHex(r: number, g: number, b: number, a: number): string;
    static rgbStringToRgba(rgb: string): {
        r: number;
        g: number;
        b: number;
        a: number;
    };
    static rgbStringToHex(rgb: string): string;
    static rgbaStringToHex(rgba: string): string;
    static rgbaStringToRgb(rgba: string): {
        r: number;
        g: number;
        b: number;
        a: number;
    };
    static shouldTextBeDark(color: string, debug?: boolean): boolean;
    static changeColorOpacity(color: string, opacity: number): string;
    static changeColorBrightnessPercent(color: string, percent: number): string;
}

/**
 * Zentrale Datumserkennung fuer alle Datumsfelder der Bibliothek.
 *
 * Unterstuetzte Schreibweisen (Trennzeichen beliebig, z.B. . - + / , Leerzeichen):
 *   dd.mm.yyyy   dd.mm.yy   d.m.yyyy   d.m.yy   (auch gemischt: d.mm.yyyy, dd.m.yy)
 *   ddmmyyyy     ddmmyy     ddmm       dd
 *   yyyy-mm-dd   (EURO-Datum, erkannt am vierstelligen ersten Block)
 *
 * Fehlende Bestandteile werden vom heutigen Datum ergaenzt (dd -> heutiger Monat und heutiges Jahr).
 * Ein zweistelliges Jahr wird nach der moment-Regel aufgeloest: 00-68 -> 2000er, 69-99 -> 1900er.
 *
 * yy-mm-dd wird bewusst NICHT unterstuetzt, weil es nicht von dd-mm-yy unterscheidbar ist;
 * eine solche Eingabe wird als dd-mm-yy gelesen.
 */
declare class MrdDatumUtil {
    static readonly ANZEIGE_FORMAT: string;
    private static readonly ZIFFERNBLOECKE;
    /** Liefert das erkannte Datum oder null, wenn die Eingabe kein gueltiges Datum ergibt. */
    static parse(wert: any): moment.Moment | null;
    /**
     * Liest eine Datumsgrenze (`min`/`max`) als Tagesbeginn in UTC: Moment, Date oder Text wie bei `parse`
     * (z. B. "01.01.2000" oder "2000-01-01"). Ein uebergebenes Moment bleibt unveraendert. Leer oder ungueltig: null.
     */
    static grenze(wert: moment.Moment | Date | string | null | undefined): moment.Moment | null;
    /** True, wenn der Wert leer ist oder ein gueltiges Datum ergibt. */
    static istGueltig(wert: any): boolean;
    private static bauen;
    private static fuellen;
}

/**
 * Meldet Eingaben, aus denen sich kein gueltiges Datum lesen laesst, und - wenn gesetzt - Daten vor `min` bzw.
 * nach `max`. Ein leeres Feld gilt als gueltig. `mrd-input date` setzt `min` und `max` aus seinen gleichnamigen Inputs.
 */
declare class ValidatorDatum implements IValidator {
    static readonly STANDARD_FEHLER: string;
    /** `{datum}` wird durch die Grenze im Format TT.MM.JJJJ ersetzt */
    static readonly STANDARD_FEHLER_VOR_MIN: string;
    static readonly STANDARD_FEHLER_NACH_MAX: string;
    hasError: boolean;
    error: string;
    /** Fruehestes erlaubtes Datum (Tagesbeginn), null = keine Grenze */
    min: moment.Moment | null;
    /** Spaetestes erlaubtes Datum (Tagesbeginn), null = keine Grenze */
    max: moment.Moment | null;
    fehlerVorMin: string;
    fehlerNachMax: string;
    private readonly fehlerUngueltig;
    private value;
    constructor(error?: string);
    validator(): ValidatorFn;
    validate(): any;
}

declare function colorAttribute(value: string, fallbackValue?: string): string;
declare function colorThemeAttribute(value: string, fallbackValue?: string): string;

declare function sizeAttribute(value: string | number, fallbackValue?: string, defaultUnit?: string): string;

declare function timeAttribute(value: string | number, fallbackValue?: string, defaultUnit?: string): string;

/** Options that can be used to configure how an icon or the icons in an icon set are presented. */
interface IconOptions {
    /** View box to set on the icon. */
    viewBox?: string;
    /** Whether or not to fetch the icon or icon set using HTTP credentials. */
    withCredentials?: boolean;
}
/**
 * Function that will be invoked by the icon registry when trying to resolve the
 * URL from which to fetch an icon. The returned URL will be used to make a request for the icon.
 */
type IconResolver = (name: string, namespace: string) => SafeResourceUrl | SafeResourceUrlWithIconOptions | null;
/** Object that specifies a URL from which to fetch an icon and the options to use for it. */
interface SafeResourceUrlWithIconOptions {
    url: SafeResourceUrl;
    options: IconOptions;
}
declare class MrdIconRegistryService {
    private _httpClient;
    private _sanitizer;
    private readonly _errorHandler;
    private readonly _symbolRegistry;
    private _document;
    /**
     * URLs and cached SVG elements for individual icons. Keys are of the format "[namespace]:[icon]".
     */
    private _svgIconConfigs;
    /** Cache for icons loaded by direct URLs. */
    private _cachedIconsByUrl;
    /** In-progress icon fetches. Used to coalesce multiple requests to the same URL. */
    private _inProgressUrlFetches;
    /** Registered icon resolver functions. */
    private _resolvers;
    /** Schlüssel der aus Factory-Symbolen gebauten "mrd:"-Icons in `_svgIconConfigs` */
    private _factoryIconKeys;
    constructor(_httpClient: HttpClient, _sanitizer: DomSanitizer, document: any, _errorHandler: ErrorHandler, _symbolRegistry: MrdIconSymbolRegistryService);
    private _mrdIconsVerwerfen;
    /**
     * Registriert ein Icon aus SVG-Markup (ohne HTTP) im Standard-Namensraum.
     * @param literal Mit `DomSanitizer.bypassSecurityTrustHtml` freigegebenes SVG-Markup.
     */
    addSvgIconLiteral(iconName: string, literal: SafeHtml, options?: IconOptions): this;
    addSvgIconLiteralInNamespace(namespace: string, iconName: string, literal: SafeHtml, options?: IconOptions): this;
    /**
     * Registriert eine Funktion, die unbekannte Icon-Namen in eine URL aufloest,
     * z. B. `(name, ns) => ns === 'app' ? sanitizer.bypassSecurityTrustResourceUrl(`assets/${name}.svg`) : null`.
     */
    addSvgIconResolver(resolver: IconResolver): this;
    /**
     * Erzeugt ein Icon-Element aus SVG-Markup, z. B. aus der IconFactory.
     * @security Das Markup wird ohne Sanitizing uebernommen - nur mit selbst erzeugten oder im Code hinterlegten SVGs aufrufen.
     */
    createSvgElementFromTrustedString(svg: string, options?: IconOptions): SVGElement;
    /**
     * Registers an icon by URL in the default namespace.
     * @param iconName Name under which the icon should be registered.
     * @param url
     */
    addSvgIcon(iconName: string, url: SafeResourceUrl, options?: IconOptions): this;
    /**
     * Registers an icon by URL in the specified namespace.
     * @param namespace Namespace in which the icon should be registered.
     * @param iconName Name under which the icon should be registered.
     * @param url
     */
    addSvgIconInNamespace(namespace: string, iconName: string, url: SafeResourceUrl, options?: IconOptions): this;
    /**
     * Returns an Observable that produces the icon (as an `<svg>` DOM element) from the given URL.
     * The response from the URL may be cached so this will not always cause an HTTP request, but
     * the produced element will always be a new copy of the originally fetched icon. (That is,
     * it will not contain any modifications made to elements previously returned).
     *
     * @param safeUrl URL from which to fetch the SVG icon.
     */
    getSvgIconFromUrl(safeUrl: SafeResourceUrl): Observable<SVGElement>;
    /**
     * Returns an Observable that produces the icon (as an `<svg>` DOM element) with the given name
     * and namespace. The icon must have been previously registered with addIcon or addIconSet;
     * if not, the Observable will throw an error.
     *
     * @param name Name of the icon to be retrieved.
     * @param namespace Namespace in which to look for the icon.
     */
    getNamedSvgIcon(name: string, namespace?: string): Observable<SVGElement>;
    /**
     * Returns the cached icon for a SvgIconConfig if available, or fetches it from its URL if not.
     */
    private _getSvgFromConfig;
    /** Tries to create an icon config through the registered resolver functions. */
    private _getIconConfigFromResolvers;
    /**
     * Loads the content of the icon URL specified in the SvgIconConfig and creates an SVG element
     * from it.
     */
    private _loadSvgIconFromConfig;
    /**
     * Creates a DOM element from the given SVG string.
     */
    private _svgElementFromString;
    /**
     * Converts an element into an SVG node by cloning all of its children.
     */
    /**
     * Sets the default attributes for an SVG element to be used as an icon.
     */
    private _setSvgAttributes;
    /**
     * Returns an Observable which produces the string contents of the given icon. Results may be
     * cached, so future calls with the same URL may not cause another HTTP request.
     */
    private _fetchIcon;
    /**
     * Registers an icon config by name in the specified namespace.
     * @param namespace Namespace in which to register the icon config.
     * @param iconName Name under which to register the config.
     * @param config Config to be registered.
     */
    private _addSvgIconConfig;
    /** Parses a config's text into an SVG element. */
    private _svgElementFromConfig;
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdIconRegistryService, [{ optional: true; }, null, { optional: true; }, null, null]>;
    static ɵprov: i0.ɵɵInjectableDeclaration<MrdIconRegistryService>;
}

declare enum MrdColor {
    WEISS = "#FFFFFF",
    SCHWARZ = "#000000",
    TRANSPARENT = "#00000000",
    GRUEN = "#65B32E",
    GRUEN_DARK = "#518F25",
    GRUEN_LIGHT = "#84CB4A",
    GRUEN_TRANSPARENT = "#E0F0D4",
    GRAU = "#494949",
    GRAU_BLAU = "#293D4F",
    GRAU_BLAU_DARK = "#16222E",
    GRAU_BLAU_LIGHT = "#949EA7",
    HELLBLAU = "#D8DFE8",
    HELLBLAU_LIGHT = "#EBEFF3",
    WARNROT = "#DA0000",
    WARNROT_DARK = "#AE0000",
    WARNROT_LIGHT = "#E78080",
    LE_ROT = "#B51434",
    ORANGE = "#FF9900"
}

/**
 * Erzeugt Icon-Kombinationen als SVG-String mit festen Farben, z. B. fuer `iconGroup`/`iconStateMap` des mrd-s-button,
 * wenn sich Icon oder Farbe je Zustand unterscheiden sollen. Sonst ist `<mrd-icon icon="..." outline>` einfacher,
 * weil es die Textfarbe uebernimmt.
 * Die Symbole kommen aus der `MrdIconSymbolRegistryService` (inkl. der aus der Datenbank geladenen);
 * der erzeugte String ändert sich aber nicht mehr, wenn später neue Symbole geladen werden.
 */
declare class PredefinedIconsService {
    static GenerateIcon(outer: IconName | undefined, inner: IconName | undefined, color: MrdColor | {
        inner: MrdColor;
        outer: MrdColor;
    }, size?: number, innerDirection?: number | IconDirection): string;
    /** Aus der Symbol-Registry; ohne Registry-Instanz (vor dem ersten Inject) direkt aus `IconLib` */
    private static symbol;
    static ɵfac: i0.ɵɵFactoryDeclaration<PredefinedIconsService, never>;
    static ɵprov: i0.ɵɵInjectableDeclaration<PredefinedIconsService>;
}

declare class HideIfTruncatedDirective implements AfterViewInit, OnChanges, OnDestroy {
    private elementRef;
    hideIfTruncated: boolean;
    checkChildrenForAttribute: boolean;
    hideOnTruncatedElement: HTMLElement;
    requiredHideAttribute: string;
    displayState: string;
    parentResizeElement: HTMLElement;
    hiddenChanged: EventEmitter<boolean>;
    private mutationObserver;
    private parentMutationObserver;
    private resizeObserver;
    private blockNextResizeEvent;
    private resizeTimeout;
    constructor(elementRef: ElementRef<HTMLElement>);
    ngAfterViewInit(): void;
    ngOnChanges(): void;
    ngOnDestroy(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<HideIfTruncatedDirective, never>;
    static ɵdir: i0.ɵɵDirectiveDeclaration<HideIfTruncatedDirective, "[hideIfTruncated]", never, { "hideIfTruncated": { "alias": "hideIfTruncated"; "required": false; }; "checkChildrenForAttribute": { "alias": "checkChildrenForAttribute"; "required": false; }; "hideOnTruncatedElement": { "alias": "hideOnTruncatedElement"; "required": false; }; "requiredHideAttribute": { "alias": "requiredHideAttribute"; "required": false; }; "displayState": { "alias": "displayState"; "required": false; }; "parentResizeElement": { "alias": "parentResizeElement"; "required": false; }; }, { "hiddenChanged": "hiddenChanged"; }, never, never, false, never>;
    static ngAcceptInputType_hideIfTruncated: unknown;
    static ngAcceptInputType_checkChildrenForAttribute: unknown;
}

declare class ToggleOnHoverDirective implements AfterViewInit, OnDestroy {
    private elementRef;
    toggleOnHover: string;
    deepToggleElementSearch: boolean;
    hoverElementParentDepth: number;
    hoverElement: HTMLElement;
    displayShowStyle: string;
    displayShowStyleToggleElement: string;
    private toggleElement;
    constructor(elementRef: ElementRef<HTMLElement>);
    ngAfterViewInit(): void;
    private mouseEnter;
    private mouseLeave;
    ngOnDestroy(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<ToggleOnHoverDirective, never>;
    static ɵdir: i0.ɵɵDirectiveDeclaration<ToggleOnHoverDirective, "[toggleOnHover]", never, { "toggleOnHover": { "alias": "toggleOnHover"; "required": false; }; "deepToggleElementSearch": { "alias": "deepToggleElementSearch"; "required": false; }; "hoverElementParentDepth": { "alias": "hoverElementParentDepth"; "required": false; }; "hoverElement": { "alias": "hoverElement"; "required": false; }; "displayShowStyle": { "alias": "displayShowStyle"; "required": false; }; "displayShowStyleToggleElement": { "alias": "displayShowStyleToggleElement"; "required": false; }; }, {}, never, never, false, never>;
    static ngAcceptInputType_deepToggleElementSearch: unknown;
    static ngAcceptInputType_hoverElementParentDepth: unknown;
}

/***
 * Limitiert die Eingabe einer Zahl auf x (default 2) Nachkommastellen.
 */
declare class DecimalNumberDirective implements OnChanges {
    private el;
    decimalNumber: boolean;
    nachkommastellen: number;
    private regex;
    private specialKeys;
    constructor(el: ElementRef);
    onKeyDown(event: KeyboardEvent): void;
    ngOnChanges(changes: SimpleChanges): void;
    /** Bei 0 Nachkommastellen sind nur Ziffern erlaubt, sonst höchstens ein Komma. */
    private regexBauen;
    static ɵfac: i0.ɵɵFactoryDeclaration<DecimalNumberDirective, never>;
    static ɵdir: i0.ɵɵDirectiveDeclaration<DecimalNumberDirective, "[decimalNumber]", never, { "decimalNumber": { "alias": "decimalNumber"; "required": false; }; "nachkommastellen": { "alias": "nachkommastellen"; "required": false; }; }, {}, never, never, false, never>;
    static ngAcceptInputType_decimalNumber: unknown;
}

/**
 * Sorgt für die korrekte Eingabe von Uhrzeiten im Format HH:mm.
 */
declare class TimeInputDirective {
    timeInput: boolean;
    private specialKeys;
    private regex;
    constructor();
    onKeyDown(event: KeyboardEvent): void;
    private isValidTimeInput;
    static ɵfac: i0.ɵɵFactoryDeclaration<TimeInputDirective, never>;
    static ɵdir: i0.ɵɵDirectiveDeclaration<TimeInputDirective, "[timeInput]", never, { "timeInput": { "alias": "timeInput"; "required": false; }; }, {}, never, never, false, never>;
    static ngAcceptInputType_timeInput: unknown;
}

declare class MrdDirectiveModule {
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdDirectiveModule, never>;
    static ɵmod: i0.ɵɵNgModuleDeclaration<MrdDirectiveModule, [typeof HideIfTruncatedDirective, typeof ToggleOnHoverDirective, typeof DecimalNumberDirective, typeof TimeInputDirective], never, [typeof HideIfTruncatedDirective, typeof ToggleOnHoverDirective, typeof DecimalNumberDirective, typeof TimeInputDirective]>;
    static ɵinj: i0.ɵɵInjectorDeclaration<MrdDirectiveModule>;
}

/**
 * Dieses Komponente stellt den Mrd-Button zur Verfügung.
 *
 * Der Button kann mittels der entsprechenden Attribute in folgenden Stilen dargestellt werden:
 * - Standard-Button (default)
 * - Icon-Button (Attributname: icon-button)
 * - Raised-Button (Attributname: raised-button)
 * - Outline-Button (Attributname: outline-button)
 * - Flat-Button (Attributname: flat-button)
 * - Fab-Button (Attributname: fab-button)
 * - MiniFab-Button (Attributname: miniFab-button)
 *
 * Weiterhin können die standard Themes (primary, accent, warn) für die Hintergrund- bzw. Textfarbe festgelegt werden (je nach Style).
 *
 * Für weitere Anpassungen siehe die Informationen der einzelnen Attribute oder die Dokumentation.
 *
 * @class MrdButtonComponent
 * @extends {BasePushStrategyObject}
 * @implements {AfterViewInit}
 */
declare class MrdButtonComponent extends BasePushStrategyObject implements AfterViewInit, OnDestroy {
    protected cdr: ChangeDetectorRef;
    private ngZone;
    elementRef: ElementRef<HTMLElement>;
    /**
     * Referenz auf das Text-Element des Buttons.
     *
     * @type {ElementRef<HTMLElement>}
     * @memberof MrdButtonComponent
     */
    mrdButtonTextContent: ElementRef<HTMLElement>;
    /**
     * Gibt an, ob der Button ein Icon-Button ist.
     *
     * Der Content des Buttons sollte nur ein Icon sein.
     * Der Button hat standardmäßig einen transparenten Hintergrund und die Farbe des Icons ist schwarz.
     *
     * @type {boolean}
     * @memberof MrdButtonComponent
     */
    icon: boolean;
    /**
     * Gibt an, ob der Button ein Raised-Button ist.
     *
     * Raised-Buttons haben einen Schatten.
     * Der Button hat standardmäßig einen weißen Hintergrund und die Textfarbe schwarz.
     *
     * @type {boolean}
     * @memberof MrdButtonComponent
     */
    raised: boolean;
    /**
     * Gibt an, ob der Button ein Outline-Button ist.
     *
     * Outline-Buttons haben standardmäßig einen transparenten Hintergrund und einen grauen Rand, sowie einen schwarzen Text.
     *
     * @type {boolean}
     * @memberof MrdButtonComponent
     */
    outline: boolean;
    /**
     * Gibt an, ob der Button ein Flat-Button ist.
     *
     * Flat-Buttons haben standardmäßig einen weißen Hintergrund und die Textfarbe ist schwarz.
     *
     * @type {boolean}
     * @memberof MrdButtonComponent
     */
    flat: boolean;
    /**
     * Gibt an, ob der Button ein Fab-Button ist.
     *
     * Fab-Buttons sind kreisförmige Buttons.
     * Standardmäßig haben sie einen weißen Hintergrund und die Iconfarbe ist schwarz, außerdem besitzen sie einen Schatten.
     *
     * @type {boolean}
     * @memberof MrdButtonComponent
     */
    fab: boolean;
    /**
     * Gibt an, ob der Button ein MiniFab-Button ist.
     *
     * MiniFab-Buttons sind kreisförmige Buttons von der Größe eines Icon-Buttons.
     * Standardmäßig haben sie einen weißen Hintergrund und die Iconfarbe ist schwarz, außerdem besitzen sie einen Schatten.
     *
     * @type {boolean}
     * @memberof MrdButtonComponent
     */
    miniFab: boolean;
    /**
     * Gibt an, ob der Button ein Toggle-Button ist.
     *
     * Toggle-Buttons sollten immer innerhalb einer Toggle-Button-Group verwendet werden.
     * Standardmäßig haben sie einen weißen Hintergrund und die Textfarbe ist schwarz, außerdem besitzen sie im selektierten Zustand einen Schatten.
     *
     * @type {boolean}
     * @memberof MrdButtonComponent
     */
    toggle: boolean;
    /**
     * Gibt an, ob der Button, als Toggle-Button, selektiert ist.
     *
     * @type {boolean}
     * @memberof MrdButtonComponent
     */
    toggleSelected: boolean;
    /**
     * Gibt an, ob der Button, als Toggle-Button, in der einfachen Variante dargestellt wird.
     *
     * Der selektierte Button wird dann nur eingefaerbt, ohne Vergroesserung, Schatten und Ueberlappung.
     * Wird von der Toggle-Button-Group ueber deren Attribut "simple" gesetzt.
     *
     * @type {boolean}
     * @memberof MrdButtonComponent
     */
    toggleSimple: boolean;
    /**
     * Gibt an, ob der Button das Theme "primary" hat.
     *
     * Hierdurch wird die Hintergrundfarbe des Buttons auf die primäre Farbe des Themes gesetzt.
     *
     * @memberof MrdButtonComponent
     */
    primary: boolean;
    /**
     * Gibt an, ob der Button das Theme "accent" hat.
     *
     * Hierdurch wird die Hintergrundfarbe des Buttons auf die Akzentfarbe des Themes gesetzt.
     *
     * @memberof MrdButtonComponent
     */
    accent: boolean;
    /**
     * Gibt an, ob der Button das Theme "warn" hat.
     *
     * Hierdurch wird die Hintergrundfarbe des Buttons auf die Warnfarbe des Themes gesetzt.
     *
     * @memberof MrdButtonComponent
     */
    warn: boolean;
    /**
     * Gibt an, ob der Button deaktiviert ist.
     *
     * @memberof MrdButtonComponent
     */
    disabled: boolean;
    /**
     * Eine ObservableValue, die übergeben werden kann, um zu bestimmen,
     * ob der Button einen Ladebalken/Ladespinner anzeigen soll.
     *
     * @memberof MrdButtonComponent
     */
    loading: ObservableValue<boolean>;
    /**
     * Ein boolean, der bestimmt, ob der Button einen Ladebalken/Ladespinner anzeigen soll.
     *
     * @type {boolean}
     * @memberof MrdButtonComponent
     */
    isLoading: boolean;
    /**
     * Eine ObservableValue, die übergeben werden kann, um den Fortschritt des Ladebalkens/Ladespinners zu bestimmen.
     *
     * @type {ObservableValue<number>}
     * @memberof MrdButtonComponent
     */
    loadingProgress: ObservableValue<number>;
    /**
     * Setzt die Grundfarbe des Buttons.
     *
     * Diese wird je nach Style des Buttons als Hintergrundfarbe oder Textfarbe verwendet.
     *
     * Es können Hex-, RGB- oder RGBA-Werte, sowie "primary", "accent" oder "warn" angegeben werden.
     *
     * @memberof MrdButtonComponent
     */
    customTextColor: string;
    /**
     * Setzt die Hintergrundfarbe des Buttons.
     *
     * Es können Hex-, RGB- oder RGBA-Werte angegeben werden.
     *
     * @memberof MrdButtonComponent
     */
    customBgColor: string;
    /**
     * Gibt an, ob die benutzerdefinierte Textfarbe nicht durch ein defniertes Thema überschrieben werden soll.
     *
     * @type {boolean}
     * @memberof MrdButtonComponent
     */
    keepCustomTextColor: boolean;
    /**
     * Gibt an, ob die benutzerdefinierte Hintergrundfarbe nicht durch ein definiertes Thema überschrieben werden soll.
     *
     * @type {boolean}
     * @memberof MrdButtonComponent
     */
    keepCustomBgColor: boolean;
    /**
     * Setzt die Hintergrundfarbe des unselektierten Toggle-Buttons.
     *
     * Es können Hex-, RGB- oder RGBA-Werte angegeben werden.
     */
    customToggleUnselectedColor: string;
    /**
     * Setzt die Textfarbe des unselektierten Toggle-Buttons.
     *
     * Es können Hex-, RGB- oder RGBA-Werte angegeben werden.
     */
    customToggleUnselectedTextColor: string;
    /**
     * Setzt die Textfarbe des selektierten Toggle-Buttons.
     *
     * Es können Hex-, RGB- oder RGBA-Werte angegeben werden.
     */
    customToggleSelectedTextColor: string;
    /**
     * Setzt die Farbe des Ladebalkens/Ladespinners.
     *
     * Es können Hex-, RGB- oder RGBA-Werte angegeben werden.
     *
     * @memberof MrdButtonComponent
     */
    progressColor: string;
    /**
     * Gibt an, ob der Button-Text verschwindet, wenn er zu lang ist und ausgepunktet werden würde.
     *
     * @type {boolean}
     * @memberof MrdButtonComponent
     */
    collapse: boolean;
    /**
     * Gibt an, zu welchem Style der Button kollabieren soll.
     * Mögliche Werte: "icon", "fab", "miniFab"
     *
     * @memberof MrdButtonComponent
     */
    set collapseTo(value: string);
    get collapseTo(): string;
    private _collapseTo;
    /**
     * Sorgt dafür, dass der Button immer mindestens so breit ist, wie sein Inhalt.
     *
     * @type {boolean}
     * @memberof MrdButtonComponent
     */
    fitContent: boolean;
    /**
     * Gibt an, ob der Button einen Tooltip anzeigen soll.
     *
     * Der Tooltip-Text wird standardmäßig aus dem Inhalt des Buttons ohne durch [mrd-icon] gekennzeichnete Icons generiert.
     *
     * @type {boolean}
     * @memberof MrdButtonComponent
     */
    showTooltip: boolean;
    /**
     * Der Text des Tooltips.
     *
     * @type {string}
     * @memberof MrdButtonComponent
     */
    tooltipText: string;
    /**
     * Gibt an, ob der Tooltip nur angezeigt werden soll, wenn der Button-Text ausgepunktet wird.
     *
     * @type {boolean}
     * @memberof MrdButtonComponent
     */
    set tooltipIfTruncated(value: boolean);
    get tooltipIfTruncated(): boolean;
    private _tooltipIfTruncated;
    /**
     * Gibt an, ob der Tooltip nur angezeigt werden soll, wenn der Button collabiert ist.
     *
     * @type {boolean}
     * @memberof MrdButtonComponent
     */
    tooltipIfCollapsed: boolean;
    /**
     * Die Mindesthöhe des Buttons.
     *
     * Wird eine Zahl angegeben, wird diese als Pixelwert interpretiert.
     *
     * @type {string | number}
     * @memberof MrdButtonComponent
     */
    minHeight: string;
    /**
     * Die Schriftgröße des Buttons.
     *
     * Wird eine Zahl angegeben, wird diese als Pixelwert interpretiert.
     *
     * @type {string | number}
     * @memberof MrdButtonComponent
     */
    fontSize: string;
    /**
     * Die Schriftfamilie des Buttons.
     *
     * @type {string}
     * @memberof MrdButtonComponent
     */
    fontFamily: string;
    /**
     * Die Schriftdicke des Buttons.
     *
     * @type {string}
     * @memberof MrdButtonComponent
     */
    fontWeight: string;
    /**
     * Der Durchmesser für Icon-, Fab- und MiniFab-Buttons.
     *
     * Wird eine Zahl angegeben, wird diese als Pixelwert interpretiert.
     *
     * @type {string | number}
     * @memberof MrdButtonComponent
     */
    diameter: string;
    /**
     * Die Größe des Icons.
     *
     * Wird eine Zahl angegeben, wird diese als Pixelwert interpretiert.
     *
     * @type {string | number}
     * @memberof MrdButtonComponent
     */
    iconSize: string;
    /**
     * Gibt an, ob Icon des Buttons die volle Größe des Buttons einnehmen soll.
     *
     * @type {boolean}
     * @memberof MrdButtonComponent
     */
    fullIcon: boolean;
    /**
     * Der Radius der Ecken des Buttons.
     *
     * Wird eine Zahl angegeben, wird diese als Pixelwert interpretiert.
     *
     * @type {string | number}
     * @memberof MrdButtonComponent
     */
    borderRadius: string;
    /**
     * Die Farbe des Buttons, wenn er gehovert wird.
     *
     * Es können Hex-, RGB- oder RGBA-Werte angegeben werden.
     *
     * @type {string}
     * @memberof MrdButtonComponent
     */
    customHoverColor: string;
    /**
     * Die Farbe des Textes des Buttons, wenn er gehovert wird.
     *
     * Es können Hex-, RGB- oder RGBA-Werte angegeben werden.
     *
     * @type {string}
     * @memberof MrdButtonComponent
     */
    customHoverTextColor: string;
    /**
     * Der Wert des Buttons als Toggle-Button.
     *
     * @type {any}
     * @memberof MrdButtonComponent
     */
    value: any;
    /**
     * tabindex des inneren `<button>`, z. B. `-1`, damit der Button nicht in der Tab-Reihenfolge liegt.
     * Nicht als Attribut `tabindex` setzen: Das landet am Host-Element und macht es selbst fokussierbar.
     *
     * @type {number | null}
     * @memberof MrdButtonComponent
     */
    buttonTabIndex?: number | null;
    /**
     * Die Konfiguration des Mrd-Buttons.
     *
     * @private
     * @type {MrdConfigModel}
     * @memberof MrdButtonComponent
     */
    private _config;
    private mouseEnterListener;
    private mouseLeaveListener;
    private uncollapsedAppearance;
    private buttonPrimary;
    private buttonAccent;
    private buttonWarn;
    private buttonDisabled;
    private buttonProgress;
    private textLightColor;
    private textDarkColor;
    bgColor: string;
    textColor: string;
    hoverColor: string;
    hoverTextColor: string;
    activeColor: string;
    disabledTextColor: string;
    disabledBgColor: string;
    toggleUnselectedColor: string;
    borderWidth: string;
    borderStyle: string;
    borderColor: string;
    isCollapsed: boolean;
    isHovered: boolean;
    constructor(cdr: ChangeDetectorRef, ngZone: NgZone, elementRef: ElementRef<HTMLElement>);
    ngAfterViewInit(): void;
    ngOnDestroy(): void;
    updateStyle(): void;
    /**
     * Setzt die Standard-Styles anhand der Konfiguration und der gesetzten Attribute.
     *
     * @private
     * @memberof MrdButtonComponent
     */
    private initBaseStyle;
    /**
     * Callback, wenn sich der Collabs-Status des Buttons ändert.
     *
     * @param isCollapsed Gibt an, ob der Button kollabiert ist.
     */
    buttonCollapsed(isCollapsed: boolean): void;
    onMouseEnter(): void;
    onMouseLeave(): void;
    /**
     * Capture-Phase am Host: laeuft vor Angulars `(click)`, auch wenn direkt auf den Host geklickt wird.
     * Deaktiviert endet der Klick hier, sodass weder `(click)` noch umgebende Elemente ihn erhalten.
     */
    private readonly klickPruefen;
    /** Wie bisher: `(click)` am Host feuert, umgebende Elemente (z. B. eine klickbare Listenzeile) erhalten den Klick nicht */
    private readonly klickAbschirmen;
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdButtonComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<MrdButtonComponent, "mrd-button", never, { "icon": { "alias": "icon-button"; "required": false; }; "raised": { "alias": "raised-button"; "required": false; }; "outline": { "alias": "outline-button"; "required": false; }; "flat": { "alias": "flat-button"; "required": false; }; "fab": { "alias": "fab-button"; "required": false; }; "miniFab": { "alias": "miniFab-button"; "required": false; }; "toggle": { "alias": "toggle-button"; "required": false; }; "toggleSelected": { "alias": "selected"; "required": false; }; "toggleSimple": { "alias": "toggleSimple"; "required": false; }; "primary": { "alias": "primary"; "required": false; }; "accent": { "alias": "accent"; "required": false; }; "warn": { "alias": "warn"; "required": false; }; "disabled": { "alias": "disabled"; "required": false; }; "loading": { "alias": "loading"; "required": false; }; "isLoading": { "alias": "isLoading"; "required": false; }; "loadingProgress": { "alias": "loadingProgress"; "required": false; }; "customTextColor": { "alias": "color"; "required": false; }; "customBgColor": { "alias": "backgroundColor"; "required": false; }; "keepCustomTextColor": { "alias": "keepCustomTextColor"; "required": false; }; "keepCustomBgColor": { "alias": "keepCustomBgColor"; "required": false; }; "customToggleUnselectedColor": { "alias": "customToggleUnselectedColor"; "required": false; }; "customToggleUnselectedTextColor": { "alias": "customToggleUnselectedTextColor"; "required": false; }; "customToggleSelectedTextColor": { "alias": "customToggleSelectedTextColor"; "required": false; }; "progressColor": { "alias": "progressColor"; "required": false; }; "collapse": { "alias": "collapse"; "required": false; }; "collapseTo": { "alias": "collapseTo"; "required": false; }; "fitContent": { "alias": "fit-content"; "required": false; }; "showTooltip": { "alias": "tooltip"; "required": false; }; "tooltipText": { "alias": "tooltipText"; "required": false; }; "tooltipIfTruncated": { "alias": "tooltipIfTruncated"; "required": false; }; "tooltipIfCollapsed": { "alias": "tooltipIfCollapsed"; "required": false; }; "minHeight": { "alias": "minHeight"; "required": false; }; "fontSize": { "alias": "fontSize"; "required": false; }; "fontFamily": { "alias": "fontFamily"; "required": false; }; "fontWeight": { "alias": "fontWeight"; "required": false; }; "diameter": { "alias": "diameter"; "required": false; }; "iconSize": { "alias": "iconSize"; "required": false; }; "fullIcon": { "alias": "fullIcon"; "required": false; }; "borderRadius": { "alias": "borderRadius"; "required": false; }; "customHoverColor": { "alias": "customHoverColor"; "required": false; }; "customHoverTextColor": { "alias": "customHoverTextColor"; "required": false; }; "value": { "alias": "value"; "required": false; }; "buttonTabIndex": { "alias": "buttonTabIndex"; "required": false; }; }, {}, never, ["mrd-icon:not([icon-end]), [mrd-icon]:not([icon-end])", ":not([mrd-icon]):not(mrd-icon)", "mrd-icon[icon-end], [mrd-icon][icon-end]"], false, never>;
    static ngAcceptInputType_icon: unknown;
    static ngAcceptInputType_raised: unknown;
    static ngAcceptInputType_outline: unknown;
    static ngAcceptInputType_flat: unknown;
    static ngAcceptInputType_fab: unknown;
    static ngAcceptInputType_miniFab: unknown;
    static ngAcceptInputType_toggle: unknown;
    static ngAcceptInputType_toggleSelected: unknown;
    static ngAcceptInputType_toggleSimple: unknown;
    static ngAcceptInputType_primary: unknown;
    static ngAcceptInputType_accent: unknown;
    static ngAcceptInputType_warn: unknown;
    static ngAcceptInputType_disabled: unknown;
    static ngAcceptInputType_isLoading: unknown;
    static ngAcceptInputType_customTextColor: string;
    static ngAcceptInputType_customBgColor: string;
    static ngAcceptInputType_keepCustomTextColor: unknown;
    static ngAcceptInputType_keepCustomBgColor: unknown;
    static ngAcceptInputType_customToggleUnselectedColor: string;
    static ngAcceptInputType_customToggleUnselectedTextColor: string;
    static ngAcceptInputType_customToggleSelectedTextColor: string;
    static ngAcceptInputType_progressColor: string;
    static ngAcceptInputType_collapse: unknown;
    static ngAcceptInputType_fitContent: unknown;
    static ngAcceptInputType_showTooltip: unknown;
    static ngAcceptInputType_tooltipIfTruncated: unknown;
    static ngAcceptInputType_tooltipIfCollapsed: unknown;
    static ngAcceptInputType_minHeight: string | number;
    static ngAcceptInputType_fontSize: string | number;
    static ngAcceptInputType_diameter: string | number;
    static ngAcceptInputType_iconSize: string | number;
    static ngAcceptInputType_fullIcon: unknown;
    static ngAcceptInputType_borderRadius: string | number;
    static ngAcceptInputType_customHoverColor: string;
    static ngAcceptInputType_customHoverTextColor: string;
}

declare class MrdProgressBarComponent implements AfterViewInit {
    private cdr;
    private config;
    set mode(mode: 'determinate' | 'indeterminate');
    get mode(): 'determinate' | 'indeterminate';
    private _mode;
    set value(value: number);
    get value(): number;
    private _value;
    set color(color: string);
    get color(): string;
    private _color;
    private _bgColor;
    get bgColor(): string;
    constructor(cdr: ChangeDetectorRef);
    ngAfterViewInit(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdProgressBarComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<MrdProgressBarComponent, "mrd-progress-bar", never, { "mode": { "alias": "mode"; "required": false; }; "value": { "alias": "value"; "required": false; }; "color": { "alias": "color"; "required": false; }; }, {}, never, never, false, never>;
    static ngAcceptInputType_value: unknown;
}

declare class MrdProgressBarModule {
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdProgressBarModule, never>;
    static ɵmod: i0.ɵɵNgModuleDeclaration<MrdProgressBarModule, [typeof MrdProgressBarComponent], [typeof i2.CommonModule], [typeof MrdProgressBarComponent]>;
    static ɵinj: i0.ɵɵInjectorDeclaration<MrdProgressBarModule>;
}

declare class MrdProgressSpinnerComponent implements AfterViewInit, OnDestroy {
    private config;
    mode: 'determinate' | 'indeterminate';
    set color(color: string);
    get color(): string;
    private _color;
    get value(): number;
    set value(v: number);
    private _value;
    get diameter(): number;
    set diameter(size: number);
    private _diameter;
    get strokeWidth(): number;
    set strokeWidth(value: number);
    private _strokeWidth;
    showLabel: boolean;
    set labelText(label: string);
    get labelText(): string;
    private _labelText;
    dots: string;
    private interval;
    get circleRadius(): number;
    get strokeCircumference(): number;
    get strokeDashOffset(): number;
    get circleStrokeWidth(): number;
    get viewBox(): string;
    ngAfterViewInit(): void;
    ngOnDestroy(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdProgressSpinnerComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<MrdProgressSpinnerComponent, "mrd-progress-spinner", never, { "mode": { "alias": "mode"; "required": false; }; "color": { "alias": "color"; "required": false; }; "value": { "alias": "value"; "required": false; }; "diameter": { "alias": "diameter"; "required": false; }; "strokeWidth": { "alias": "strokeWidth"; "required": false; }; "showLabel": { "alias": "showLabel"; "required": false; }; "labelText": { "alias": "labelText"; "required": false; }; }, {}, never, never, false, never>;
    static ngAcceptInputType_value: unknown;
    static ngAcceptInputType_diameter: unknown;
    static ngAcceptInputType_strokeWidth: unknown;
    static ngAcceptInputType_showLabel: unknown;
}

declare class MrdProgressSpinnerModule {
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdProgressSpinnerModule, never>;
    static ɵmod: i0.ɵɵNgModuleDeclaration<MrdProgressSpinnerModule, [typeof MrdProgressSpinnerComponent], [typeof i2.CommonModule], [typeof MrdProgressSpinnerComponent]>;
    static ɵinj: i0.ɵɵInjectorDeclaration<MrdProgressSpinnerModule>;
}

declare class MrdTooltipComponent implements OnInit {
    /**
     * This is simple text which is to be shown in the tooltip
     */
    text: string;
    /**
     * This provides finer control on the content to be visible on the tooltip
     * This template will be injected in ToolTipRenderer directive in the consumer template
     * <ng-template #template>
     *  content.....
     * </ng-template>
     */
    contentTemplate: TemplateRef<any>;
    defaultStyle: boolean;
    constructor();
    ngOnInit(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdTooltipComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<MrdTooltipComponent, "mrd-tooltip", never, { "text": { "alias": "text"; "required": false; }; "contentTemplate": { "alias": "contentTemplate"; "required": false; }; "defaultStyle": { "alias": "defaultStyle"; "required": false; }; }, {}, never, never, false, never>;
}

/** `line-clamp` ohne Wert steht fuer eine Zeile; null, 0 oder ungueltige Werte heben die Begrenzung auf */
declare function zeilenAnzahlAttribute(value: number | string | null | undefined): number | null;
declare class ToolTipRendererDirective {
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

declare class MrdTooltipModule {
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdTooltipModule, never>;
    static ɵmod: i0.ɵɵNgModuleDeclaration<MrdTooltipModule, [typeof MrdTooltipComponent, typeof ToolTipRendererDirective], [typeof i2.CommonModule], [typeof ToolTipRendererDirective]>;
    static ɵinj: i0.ɵɵInjectorDeclaration<MrdTooltipModule>;
}

/**
 * Dieses Modul stellt den Mrd-Button zur Verfügung.
 *
 * @export MrdButtonComponent
 * @class MrdButtonModule
 */
declare class MrdButtonModule {
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdButtonModule, never>;
    static ɵmod: i0.ɵɵNgModuleDeclaration<MrdButtonModule, [typeof MrdButtonComponent], [typeof i2.CommonModule, typeof MrdProgressBarModule, typeof MrdProgressSpinnerModule, typeof MrdTooltipModule, typeof MrdDirectiveModule], [typeof MrdButtonComponent]>;
    static ɵinj: i0.ɵɵInjectorDeclaration<MrdButtonModule>;
}

/** Ein Icon-Symbol, wie es der Endpunkt `alg/icons` liefert (64x64-Raster wie `IconLib`) */
interface MrdIconSymbolDto {
    name: string;
    /** Symbol für die Darstellung im Rahmen */
    svg?: string | null;
    /** Größere Variante für die Darstellung ohne Rahmen */
    pur?: string | null;
}
interface MrdIconDatenbankConfig {
    /** false schaltet das Laden aus der Datenbank komplett ab */
    aktiv: boolean;
    /** Endpunkt, der die Symbole als `MrdIconSymbolDto[]` liefert */
    url: string;
    /** So lange wartet der Start der Anwendung höchstens auf die Symbole; danach werden sie nachträglich ausgetauscht */
    zeitlimitMs: number;
}
declare const MRD_ICON_DATENBANK_STANDARD: MrdIconDatenbankConfig;
/** Konfiguration für das Laden der Icon-Symbole aus der Datenbank, siehe `provideMrdIconDatenbank` */
declare const MRD_ICON_DATENBANK_CONFIG: InjectionToken<MrdIconDatenbankConfig>;
/** Schlüssel im localStorage, unter dem die zuletzt geladenen Symbole liegen */
declare const MRD_ICON_CACHE_SCHLUESSEL = "mrd-icon-symbole";
/**
 * Lädt die Icon-Symbole aus der Datenbank und registriert sie in der `MrdIconSymbolRegistryService`.
 * Die mitgelieferten Symbole aus `IconLib` bleiben als Fallback; Symbole aus der Datenbank ersetzen oder ergänzen sie.
 * Die zuletzt geladenen Symbole liegen im localStorage und stehen beim nächsten Start sofort bereit.
 */
declare class MrdIconDatenbankService {
    private readonly config;
    private readonly symbolRegistry;
    private readonly errorHandler;
    private readonly http;
    private ladevorgang;
    private _laeuft;
    private readonly _geladeneNamen;
    constructor(config: MrdIconDatenbankConfig, symbolRegistry: MrdIconSymbolRegistryService, errorHandler: ErrorHandler, httpBackend: HttpBackend | null);
    /** true, solange die Antwort des Endpunkts noch aussteht */
    get laeuft(): boolean;
    /** Namen der Symbole, die aus der Datenbank (oder deren Cache im localStorage) registriert wurden */
    get geladeneNamen(): ReadonlySet<string>;
    /**
     * Registriert die zwischengespeicherten Symbole sofort und lädt danach die aktuellen vom Server.
     * Das Promise wird spätestens nach `zeitlimitMs` erfüllt und nie abgelehnt; mehrere Aufrufe teilen sich einen Ladevorgang.
     * @param fehlendesHttpMelden Meldet über den ErrorHandler, wenn der Host keinen HttpClient bereitstellt
     */
    laden(fehlendesHttpMelden?: boolean): Promise<void>;
    private ladenStarten;
    private antwortUebernehmen;
    private ausCacheRegistrieren;
    private registrieren;
    private cacheSchreiben;
    /** Prüft die Symbole und liefert nur die gültigen; ungültige werden (bei Bedarf) über den ErrorHandler gemeldet */
    private gueltigeSymbole;
    /** Liefert eine Fehlerbeschreibung oder null, wenn das Symbol gültig ist */
    private static symbolPruefen;
    /**
     * Lässt nur einfache Zeichenelemente mit Geometrie- und Darstellungsattributen zu,
     * da Symbole ohne Sanitizing ins DOM übernommen werden (siehe `MrdIconSymbolRegistryService.addSymbol`).
     */
    private static markupPruefen;
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdIconDatenbankService, [null, null, null, { optional: true; }]>;
    static ɵprov: i0.ɵɵInjectableDeclaration<MrdIconDatenbankService>;
}

/**
 * Injection token used to provide the current location to `MatIcon`.
 * Used to handle server-side rendering and to stub out during unit tests.
 * @docs-private
 */
declare const MRD_ICON_LOCATION: InjectionToken<MrdIconLocation>;
/**
 * Stubbed out location for `MatIcon`.
 * @docs-private
 */
interface MrdIconLocation {
    getPathname: () => string;
}
/** @docs-private */
declare function MRD_ICON_LOCATION_FACTORY(): MrdIconLocation;
/**
 * Zeigt ein Icon an:
 * - `icon="bearbeiten" outline` baut es aus der IconFactory, ohne Registrierung und ohne HTTP;
 *   die Farbe ist standardmaessig die Textfarbe der Umgebung (`currentColor`)
 * - `svgIcon="name"` bzw. `svgIcon="namespace:name"` holt ein in der MrdIconRegistry registriertes Icon;
 *   die Factory-Symbole stehen dort unter `mrd:<symbol>[-outline|-full|-dashed][-up|-down|-left]` bereit
 * Ist `icon` gesetzt, hat es Vorrang vor `svgIcon`.
 */
declare class MrdIconComponent implements OnChanges, OnDestroy {
    private _elementRef;
    private _location;
    private _errorHandler;
    private _iconRegistry;
    private _symbolRegistry;
    private _datenbank;
    /** Name of the icon in the SVG icon set. */
    get svgIcon(): string;
    set svgIcon(value: string);
    private _svgIcon;
    /** Symbol aus der IconFactory, z. B. `bearbeiten`, `pfeil` oder ein per `provideMrdIcons({symbols})` registriertes */
    icon: MrdIconSymbol;
    /** Kreis-Umriss um das Symbol */
    outline: boolean;
    /** Gefuellter Kreis; das Symbol ist darauf standardmaessig weiss */
    full: boolean;
    /** Gestrichelter Kreis */
    dashed: boolean;
    /**
     * Farbe fuer Rahmen und Symbol; ohne Angabe die Textfarbe der Umgebung.
     * Bei `svgIcon` wird sie als Textfarbe gesetzt und faerbt nur Teile mit `currentColor`, fest eingetragene Farben bleiben.
     */
    color: string;
    innerColor: string;
    outerColor: string;
    /** Drehung des Symbols, z. B. fuer Pfeile */
    direction: IconDirection | number;
    /** Kantenlaenge, z. B. `24`, `"1.5em"`; Standard 24px, auch fuer `svgIcon` */
    /** Kantenlaenge, z. B. `24`, `"1.5em"`; Standard bei `icon` aus der Config, bei `svgIcon` ohne Angabe wie bisher keine */
    size: string;
    _svgName: string | null;
    _svgNamespace: string | null;
    /** Keeps track of the current page path. */
    private _previousPath?;
    /** Keeps track of the elements and attributes that we've prefixed with the current path. */
    private _elementsWithExternalReferences?;
    /** Subscription to the current in-progress SVG icon request. */
    private _currentIconFetch;
    private readonly _symbolAenderungen;
    constructor(_elementRef: ElementRef<HTMLElement>, _location: MrdIconLocation, _errorHandler: ErrorHandler, _iconRegistry: MrdIconRegistryService, _symbolRegistry: MrdIconSymbolRegistryService, _datenbank: MrdIconDatenbankService);
    ngOnDestroy(): void;
    /** Bereits angezeigte Icons aus Factory-Symbolen neu bauen, z. B. nachdem die Symbole aus der Datenbank da sind */
    private _symboleGeaendert;
    /** Ein noch unbekanntes Symbol kann mit der ausstehenden Antwort der Datenbank noch kommen */
    private get _symbolKannNochKommen();
    ngOnChanges(changes: SimpleChanges): void;
    get aktuelleGroesse(): string | null;
    private get _rahmen();
    private _factoryIconAnzeigen;
    private _setSvgElement;
    private _clearSvgElement;
    /**
     * Prepends the current path to all elements that have an attribute pointing to a `FuncIRI`
     * reference. This is required because WebKit browsers require references to be prefixed with
     * the current path, if the page has a `base` tag.
     */
    private _prependPathToReferences;
    /**
     * Caches the children of an SVG element that have `url()`
     * references that we need to prefix with the current path.
     */
    private _cacheChildrenWithExternalReferences;
    /** Sets a new SVG icon with a particular name. */
    private _updateSvgIcon;
    /**
     * Splits an svgIcon binding value into its icon set and icon name components.
     * Returns a 2-element array of [(icon set), (icon name)].
     * The separator for the two fields is ':'. If there is no separator, an empty
     * string is returned for the icon set and the entire value is returned for
     * the icon name. If the argument is falsy, returns an array of two empty strings.
     * Throws an error if the name contains two or more ':' separators.
     * Examples:
     *   `'social:cake' -> ['social', 'cake']
     *   'penguin' -> ['', 'penguin']
     *   null -> ['', '']
     *   'a:b:c' -> (throws Error)`
     */
    private _splitIconName;
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdIconComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<MrdIconComponent, "mrd-icon", never, { "svgIcon": { "alias": "svgIcon"; "required": false; }; "icon": { "alias": "icon"; "required": false; }; "outline": { "alias": "outline"; "required": false; }; "full": { "alias": "full"; "required": false; }; "dashed": { "alias": "dashed"; "required": false; }; "color": { "alias": "color"; "required": false; }; "innerColor": { "alias": "innerColor"; "required": false; }; "outerColor": { "alias": "outerColor"; "required": false; }; "direction": { "alias": "direction"; "required": false; }; "size": { "alias": "size"; "required": false; }; }, {}, never, ["*"], false, never>;
    static ngAcceptInputType_outline: unknown;
    static ngAcceptInputType_full: unknown;
    static ngAcceptInputType_dashed: unknown;
    static ngAcceptInputType_color: string;
    static ngAcceptInputType_innerColor: string;
    static ngAcceptInputType_outerColor: string;
    static ngAcceptInputType_size: string | number;
}

/**
 * Dieses Modul stellt den Mrd-Icon zur Verfügung.
 *
 * @export MrdIconComponent
 * @class MrdIconModule
 */
declare class MrdIconModule {
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdIconModule, never>;
    static ɵmod: i0.ɵɵNgModuleDeclaration<MrdIconModule, [typeof MrdIconComponent], [typeof i2.CommonModule], [typeof MrdIconComponent]>;
    static ɵinj: i0.ɵɵInjectorDeclaration<MrdIconModule>;
}

declare class MrdTabComponent implements OnDestroy {
    private cdr;
    readonly tr: TemplateRef<any>;
    _implicitContent: TemplateRef<any>;
    set label(value: string);
    get label(): string;
    private _label;
    /** Gesperrter Tab: Kopf ausgegraut, Klick ohne Wirkung; per Code (`selectedIndex`) bleibt er waehlbar. `*mrdTab="'Label'; disabled: bedingung"` */
    set disabled(value: boolean);
    get disabled(): boolean;
    private _disabled;
    /**
     * Landet als `configname`-Attribut am Tabkopf, damit die Rollenpruefung (`ROLE_GUARD` aus mrd-core) den Kopf
     * findet und ausblenden kann. `*mrdTab="'Label'; configname: 'mat-tab::name'"`
     */
    set configname(value: string);
    get configname(): string;
    private _configname;
    /** Tooltip am Tabkopf; ohne Text (null, leer) erscheint keiner. `*mrdTab="'Label'; tooltip: text"` */
    set tooltip(value: string | null);
    get tooltip(): string | null;
    private _tooltip;
    /** Meldet der (OnPush-)Tab-Gruppe Aenderungen an Beschriftung, Sperre, Configname und Tooltip, damit der Kopf aktualisiert wird */
    readonly zustandGeaendert: Subject<void>;
    private _embeddedViewRef;
    get content(): ViewRef | null;
    /**
     * Zero based index of the tab
     *
     * @memberof MrdTabComponent
     */
    set index(value: number);
    get index(): number;
    private _index;
    set active(value: boolean);
    get active(): boolean;
    private _active;
    preserveContent: boolean;
    constructor(cdr: ChangeDetectorRef, tr: TemplateRef<any>);
    ngOnDestroy(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdTabComponent, never>;
    static ɵdir: i0.ɵɵDirectiveDeclaration<MrdTabComponent, "[mrdTab]", never, { "label": { "alias": "mrdTab"; "required": false; }; "disabled": { "alias": "mrdTabDisabled"; "required": false; }; "configname": { "alias": "mrdTabConfigname"; "required": false; }; "tooltip": { "alias": "mrdTabTooltip"; "required": false; }; "preserveContent": { "alias": "mrdTabPreserveContent"; "required": false; }; }, {}, never, never, false, never>;
    static ngAcceptInputType_disabled: unknown;
    static ngAcceptInputType_preserveContent: unknown;
}

declare class MatTabBodyPortal implements OnInit {
    private viewContainerRef;
    private _host;
    /** Subscription to events for when the tab body begins centering. */
    private _centeringSub;
    /** Subscription to events for when the tab body finishes leaving from center position. */
    private _leavingSub;
    constructor(viewContainerRef: ViewContainerRef, _host: MrdTabBodyComponent);
    /** Set initial visibility or set up subscription for changing visibility. */
    ngOnInit(): void;
    /** Clean up centering subscription. */
    ngOnDestroy(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<MatTabBodyPortal, never>;
    static ɵdir: i0.ɵɵDirectiveDeclaration<MatTabBodyPortal, "[mrdTabBodyHost]", never, {}, {}, never, never, false, never>;
}
declare class MrdTabBodyComponent {
    private cdr;
    set content(value: ViewRef);
    get content(): ViewRef;
    private _content;
    set index(value: number);
    get index(): number;
    private _index;
    set active(value: boolean);
    get active(): boolean;
    private _active;
    preserveContent: boolean;
    hoeheNachInhalt: boolean;
    get imFluss(): boolean;
    private hideTimeout;
    _isHidden: EventEmitter<boolean>;
    _goingToActive: EventEmitter<boolean>;
    set translate(value: number | string);
    get translate(): string;
    private _translate;
    set hidden(value: boolean);
    get hidden(): boolean;
    private _hidden;
    constructor(cdr: ChangeDetectorRef);
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdTabBodyComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<MrdTabBodyComponent, "mrd-tab-body", never, { "content": { "alias": "content"; "required": false; }; "index": { "alias": "index"; "required": false; }; "active": { "alias": "active"; "required": false; }; "preserveContent": { "alias": "preserveContent"; "required": false; }; "hoeheNachInhalt": { "alias": "hoeheNachInhalt"; "required": false; }; "hidden": { "alias": "hidden"; "required": false; }; }, { "_isHidden": "_isHidden"; "_goingToActive": "_goingToActive"; }, never, never, false, never>;
    static ngAcceptInputType_preserveContent: unknown;
    static ngAcceptInputType_hoeheNachInhalt: unknown;
}

/** Rueckfrage vor einem Tabwechsel per Klick, z. B. "Aenderungen verwerfen?"; `false` behaelt den aktuellen Tab */
type MrdTabWechselPruefung = (neuerIndex: number, aktuellerIndex: number) => boolean | Observable<boolean>;
declare class MrdTabGroupComponent extends BaseObject implements AfterViewInit {
    private cdr;
    private router;
    private route;
    tabs: QueryList<MrdTabComponent>;
    tabBodys: QueryList<MrdTabBodyComponent>;
    tabHeader: QueryList<ElementRef>;
    rounded: boolean;
    labelsFit: boolean;
    noHeader: boolean;
    /** Linie unter dem aktiven Tab, die beim Wechsel mitwandert; standardmaessig aus */
    indicator: boolean;
    /**
     * Die Gruppe wächst mit dem Inhalt des aktiven Tabs, statt eine vorgegebene Höhe zu füllen;
     * gescrollt wird dann im umgebenden Container (z. B. die ganze Seite)
     */
    hoeheNachInhalt: boolean;
    queryParameterActive: string;
    set headerHeight(value: number);
    get headerHeight(): number;
    private _headerHeight;
    set selectedIndex(value: number);
    get selectedIndex(): number;
    private _selectedIndex;
    changeTab: ObservableValue<number>;
    /**
     * Wird vor jedem Tabwechsel per Klick auf den Kopf gefragt; Wechsel per `selectedIndex`/`changeTab` laufen ohne Rueckfrage.
     * Ein Observable zaehlt mit seinem ersten Wert.
     */
    canChangeTab: MrdTabWechselPruefung;
    selectedTabChanged: EventEmitter<MrdTabComponent>;
    selectedTabIndexChanged: EventEmitter<number>;
    /** Fuer `[(selectedIndex)]`, gleicher Wert wie `selectedTabIndexChanged` */
    selectedIndexChange: EventEmitter<number>;
    tabUnderlineLeft: number;
    tabUnderlineWidth: number;
    private activeIndex;
    private activeTab;
    private activeTabBody;
    constructor(cdr: ChangeDetectorRef, router: Router, route: ActivatedRoute);
    ngAfterViewInit(): void;
    /** Klick auf einen Tabkopf: gesperrte Tabs ignorieren, sonst `canChangeTab` fragen */
    tabGeklickt(tab: MrdTabComponent): void;
    private tabsIndizieren;
    /** Der aktive Tab bleibt aktiv, auch wenn sich sein Index verschiebt; faellt er weg, wird der naechstliegende gewaehlt */
    private tabsGeaendert;
    private unterstreichungSetzen;
    /**
     * Nur bei echter Aenderung und erst nach dem laufenden Change-Detection-Durchlauf,
     * sonst wirft `[(selectedIndex)]` beim ersten Rendern ExpressionChangedAfterItHasBeenChecked
     */
    private indexMelden;
    activateTab(index: number): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdTabGroupComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<MrdTabGroupComponent, "mrd-tab-group", never, { "rounded": { "alias": "rounded"; "required": false; }; "labelsFit": { "alias": "labelsFit"; "required": false; }; "noHeader": { "alias": "noHeader"; "required": false; }; "indicator": { "alias": "indicator"; "required": false; }; "hoeheNachInhalt": { "alias": "hoeheNachInhalt"; "required": false; }; "queryParameterActive": { "alias": "queryParameterActive"; "required": false; }; "headerHeight": { "alias": "headerHeight"; "required": false; }; "selectedIndex": { "alias": "selectedIndex"; "required": false; }; "changeTab": { "alias": "changeTab"; "required": false; }; "canChangeTab": { "alias": "canChangeTab"; "required": false; }; }, { "selectedTabChanged": "selectedTabChanged"; "selectedTabIndexChanged": "selectedTabIndexChanged"; "selectedIndexChange": "selectedIndexChange"; }, ["tabs"], never, false, never>;
    static ngAcceptInputType_rounded: unknown;
    static ngAcceptInputType_labelsFit: unknown;
    static ngAcceptInputType_noHeader: unknown;
    static ngAcceptInputType_indicator: unknown;
    static ngAcceptInputType_hoeheNachInhalt: unknown;
}

declare class MrdTabsModule {
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdTabsModule, never>;
    static ɵmod: i0.ɵɵNgModuleDeclaration<MrdTabsModule, [typeof MrdTabGroupComponent, typeof MrdTabComponent, typeof MrdTabBodyComponent, typeof MatTabBodyPortal], [typeof i2.CommonModule, typeof MrdTooltipModule], [typeof MrdTabGroupComponent, typeof MrdTabComponent, typeof MrdTabBodyComponent]>;
    static ɵinj: i0.ɵɵInjectorDeclaration<MrdTabsModule>;
}

/**
 * Komponente für die Darstellung von Geo-Icons (Schlagzeichnungen).
 *
 * @class MrdGeoIconComponent
 * @implements {AfterViewInit}
 */
declare class MrdGeoIconComponent {
    private static _config;
    /**
     * Breite des Icons.
     *
     * Wird eine Zahl übergeben, wird diese als Pixelwert interpretiert.
     *
     * @type {string | number}
     * @memberof MrdGeoIconComponent
     */
    width: string;
    /**
     * Höhe des Icons.
     *
     * Wird eine Zahl übergeben, wird diese als Pixelwert interpretiert.
     *
     * @type {string | number}
     * @memberof MrdGeoIconComponent
     */
    height: string;
    /**
     * Margin um das Icon.
     *
     * Wird eine Zahl übergeben, wird diese als Pixelwert interpretiert.
     *
     * @type {string | number}
     * @memberof MrdGeoIconComponent
     */
    margin: string;
    /**
     * Übergangszeit für Farbwechsel (Selektiert <-> nicht selektiert).
     *
     * Wird eine Zahl übergeben, wird diese als Sekundenwert interpretiert.
     *
     * @type {string | number}
     * @memberof MrdGeoIconComponent
     */
    transitionTime: string;
    /**
     * Hauptfarbe des Icons.
     *
     * Es können Hex-, RGB- oder RGBA-Werte übergeben werden.
     *
     * @type {string}
     * @memberof MrdGeoIconComponent
     */
    mainColor: string;
    /**
     * Hauptfarbe des Icons, wenn es selektiert ist.
     *
     * Es können Hex-, RGB- oder RGBA-Werte übergeben werden.
     *
     * @type {string}
     * @memberof MrdGeoIconComponent
     */
    mainSelectedColor: string;
    /**
     * Deckkraft der Hauptfarbe des Icons.
     *
     * Werte zwischen 0 und 1 sind möglich.
     *
     * @type {number}
     * @memberof MrdGeoIconComponent
     */
    mainOpacity: number;
    /**
     * Deckkraft der Hauptfarbe des Icons, wenn es selektiert ist.
     *
     * Werte zwischen 0 und 1 sind möglich.
     *
     * @type {number}
     * @memberof MrdGeoIconComponent
     */
    mainSelectedOpacity: number;
    /**
     * Farbe der 2. Ebene des Icons.
     *
     * Es können Hex-, RGB- oder RGBA-Werte übergeben werden.
     *
     * @type {string}
     * @memberof MrdGeoIconComponent
     */
    overlayColor: string;
    /**
     * Farbe der 2. Ebene des Icons, wenn es selektiert ist.
     *
     * Es können Hex-, RGB- oder RGBA-Werte übergeben werden.
     *
     * @type {string}
     * @memberof MrdGeoIconComponent
     */
    overlaySelectedColor: string;
    /**
     * Deckkraft der 2. Ebene des Icons.
     *
     * Werte zwischen 0 und 1 sind möglich.
     *
     * @type {number}
     * @memberof MrdGeoIconComponent
     */
    overlayOpacity: number;
    /**
     * Deckkraft der 2. Ebene des Icons, wenn es selektiert ist.
     *
     * Werte zwischen 0 und 1 sind möglich.
     *
     * @type {number}
     * @memberof MrdGeoIconComponent
     */
    overlaySelectedOpacity: number;
    /**
     * Hintergrundfarbe des Icons, wenn es eine zweite Ebene gibt.
     *
     * Es können Hex-, RGB- oder RGBA-Werte übergeben werden.
     *
     * @type {string}
     * @memberof MrdGeoIconComponent
     */
    backColor: string;
    /**
     * Hintergrundfarbe des Icons, wenn es eine zweite Ebene gibt und diese selektiert ist.
     *
     * Es können Hex-, RGB- oder RGBA-Werte übergeben werden.
     *
     * @type {string}
     * @memberof MrdGeoIconComponent
     */
    backSelectedColor: string;
    /**
     * Deckkraft des Hintergrunds des Icons.
     *
     * Werte zwischen 0 und 1 sind möglich.
     *
     * @type {number}
     * @memberof MrdGeoIconComponent
     */
    backOpacity: number;
    /**
     * Deckkraft des Hintergrunds des Icons, wenn es selektiert ist.
     *
     * Werte zwischen 0 und 1 sind möglich.
     *
     * @type {number}
     * @memberof MrdGeoIconComponent
     */
    backSelectedOpacity: number;
    /**
     * Gibt an, ob das Icon selektiert ist.
     *
     * @type {boolean}
     * @memberof MrdGeoIconComponent
     */
    isSelected: boolean;
    /**
     * Daten für die Basis des Icons.
     *
     * @type {any[]}
     * @memberof MrdGeoIconComponent
     */
    set baseData(value: any[]);
    get baseData(): any[];
    private _baseData;
    /**
     * Daten für die 2. Ebene des Icons.
     *
     * @type {any[]}
     * @memberof MrdGeoIconComponent
     */
    set overlayData(value: any[]);
    get overlayData(): any[];
    /**
     * Gibt an, ob das Icon eine 2. Ebene hat.
     *
     * @type {boolean}
     * @memberof MrdGeoIconComponent
     */
    hasOverlay: boolean;
    /**
     * Beinhaltet die Daten der ersten Ebene des Icons.
     *
     * @type {string}
     * @memberof MrdGeoIconComponent
     */
    base: string;
    /**
     * Beinhaltet die Daten der zweiten Ebene des Icons.
     *
     * @type {string}
     * @memberof MrdGeoIconComponent
     */
    overlay: string;
    viewBox: string;
    private getPathString;
    mercEncode(lat: any, lng: any, w: any, h: any): number[];
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdGeoIconComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<MrdGeoIconComponent, "mrd-geo-icon", never, { "width": { "alias": "width"; "required": false; }; "height": { "alias": "height"; "required": false; }; "margin": { "alias": "margin"; "required": false; }; "transitionTime": { "alias": "transitionTime"; "required": false; }; "mainColor": { "alias": "mainColor"; "required": false; }; "mainSelectedColor": { "alias": "mainSelectedColor"; "required": false; }; "mainOpacity": { "alias": "mainOpacity"; "required": false; }; "mainSelectedOpacity": { "alias": "mainSelectedOpacity"; "required": false; }; "overlayColor": { "alias": "overlayColor"; "required": false; }; "overlaySelectedColor": { "alias": "overlaySelectedColor"; "required": false; }; "overlayOpacity": { "alias": "overlayOpacity"; "required": false; }; "overlaySelectedOpacity": { "alias": "overlaySelectedOpacity"; "required": false; }; "backColor": { "alias": "backColor"; "required": false; }; "backSelectedColor": { "alias": "backSelectedColor"; "required": false; }; "backOpacity": { "alias": "backOpacity"; "required": false; }; "backSelectedOpacity": { "alias": "backSelectedOpacity"; "required": false; }; "isSelected": { "alias": "isSelected"; "required": false; }; "baseData": { "alias": "baseData"; "required": false; }; "overlayData": { "alias": "overlayData"; "required": false; }; }, {}, never, never, false, never>;
    static ngAcceptInputType_width: any;
    static ngAcceptInputType_height: any;
    static ngAcceptInputType_margin: any;
    static ngAcceptInputType_transitionTime: any;
    static ngAcceptInputType_mainColor: string;
    static ngAcceptInputType_mainSelectedColor: string;
    static ngAcceptInputType_mainOpacity: any;
    static ngAcceptInputType_mainSelectedOpacity: any;
    static ngAcceptInputType_overlayColor: string;
    static ngAcceptInputType_overlaySelectedColor: string;
    static ngAcceptInputType_overlayOpacity: any;
    static ngAcceptInputType_overlaySelectedOpacity: any;
    static ngAcceptInputType_backColor: string;
    static ngAcceptInputType_backSelectedColor: string;
    static ngAcceptInputType_backOpacity: any;
    static ngAcceptInputType_backSelectedOpacity: any;
    static ngAcceptInputType_isSelected: unknown;
}

declare class MrdGeoIconModule {
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdGeoIconModule, never>;
    static ɵmod: i0.ɵɵNgModuleDeclaration<MrdGeoIconModule, [typeof MrdGeoIconComponent], [typeof i2.CommonModule], [typeof MrdGeoIconComponent]>;
    static ɵinj: i0.ɵɵInjectorDeclaration<MrdGeoIconModule>;
}

/**
 * Interface für die Referenz auf ein FlyOut.
 *
 * @interface MrdFlyOutComponentRef
 */
interface MrdFlyOutComponentRef {
    /**
     * Der Identifier des FlyOuts
     *
     * @type {string}
     * @memberof MrdFlyOutComponentRef
     */
    identifier: string;
    /**
     * Die Referenz auf das Overlay, in dem das FlyOut liegt
     *
     * @type {OverlayRef}
     * @memberof MrdFlyOutComponentRef
     */
    overlayRef: OverlayRef;
    /**
     * Die Referenz auf die MrdFlyOutComponent
     *
     * @type {ComponentRef<MrdFlyOutComponent>}
     * @memberof MrdFlyOutComponentRef
     */
    componentRef: ComponentRef<MrdFlyOutComponent>;
    /**
     * Die Referenz auf die in das FlyOut geladene Komponente
     *
     * @type {ComponentRef<any>}
     * @memberof MrdFlyOutComponentRef
     */
    contentRef: ComponentRef<any>;
    /**
     * Das vom FlyOut ausgelöste Event, wenn das FlyOut geöffnet wurde
     *
     * @type {EventEmitter<void>}
     * @memberof MrdFlyOutComponentRef
     */
    afterOpened?: EventEmitter<void>;
    /**
     * Das vom FlyOut ausgelöste Event, wenn das FlyOut geschlossen wird.
     * Gibt einen Wert zurück, wenn über die MrdFlyOutCloseDirective ein Wert übergeben wurde.
     *
     * @type {EventEmitter<any>}
     * @memberof MrdFlyOutComponentRef
     */
    onClose?: EventEmitter<any>;
    /**
     * Das vom FlyOut ausgelöste Event, wenn das FlyOut geschlossen wurde.
     * Gibt einen Wert zurück, wenn über die MrdFlyOutCloseDirective ein Wert übergeben wurde.
     *
     * @type {EventEmitter<any>}
     * @memberof MrdFlyOutComponentRef
     */
    afterClosed?: EventEmitter<any>;
}

/**
 * Das Interface für die Konfiguration der MrdFlyOutComponent.
 *
 * @interface MrdFlyOutConfig
 */
interface MrdFlyOutConfig {
    /**
     * Daten, die an die Komponente übergeben werden, die im FlyOut eingebettet ist.
     *
     * @type {*}
     * @memberof MrdFlyOutConfig
     */
    data?: any;
    /**
     * Eltern-Injector der eingebetteten Komponente, z. B. der des Aufrufers, damit das FlyOut dessen
     * Component-Provider erbt. Default: der Injector des FlyOutService (Root).
     *
     * @type {Injector}
     * @memberof MrdFlyOutConfig
     */
    injector?: Injector;
    /**
     * Die Richtung, aus der das FlyOut einfliegt.
     * Default: 'bottom'
     *
     * @type {('top' | 'bottom' | 'left' | 'right')}
     * @memberof MrdFlyOutConfig
     */
    flyInFrom?: 'top' | 'bottom' | 'left' | 'right';
    /**
     * Gibt an, ob das FlyOut beim Klick auf den Hintergrund nicht geschlossen wird.
     * Default: false;
     *
     * @type {boolean}
     * @memberof MrdFlyOutConfig
     */
    disableCloseOnBackdrop?: boolean;
    /**
     * Die Farbe des Hintergrunds.
     * Default: 'rgba(0, 0, 0, 0.5)'
     *
     * @type {string}
     * @memberof MrdFlyOutConfig
     */
    backdropColor?: string;
    /**
     * Gibt an, ob der Standard-Schließen-Button nicht angezeigt wird.
     * Default: false
     *
     * @type {boolean}
     * @memberof MrdFlyOutConfig
     */
    hideDefaultCloseButton?: boolean;
    width?: string;
    maxWidth?: string;
    height?: string;
    maxHeight?: string;
    padding?: string;
    borderRadius?: string;
    backgroundColor?: string;
    transitionTime?: string;
    centered?: boolean;
}

/**
 * Der Service, um FlyOuts zu öffnen und zu schließen.
 *
 * @export
 * @class FlyOutService
 */
declare class FlyOutService {
    private overlay;
    private injector;
    /**
     * Die Map, die die offenen FlyOuts beinhaltet.
     *
     * @private
     * @type {Map<string, MrdFlyOutComponentRef>}
     * @memberof FlyOutService
     */
    private overlayMap;
    constructor(overlay: Overlay, injector: Injector);
    /**
     * Öffnet ein FlyOut mit der übergebenen Komponente und optionalen Konfiguration.
     *
     * @param {ComponentType<any>} component
     * @param {MrdFlyOutConfig} [config] (optional)
     * @return {MrdFlyOutComponentRef}
     * @memberof FlyOutService
     */
    open(component: ComponentType<any>, config?: MrdFlyOutConfig): MrdFlyOutComponentRef;
    /**
     * Schließt das FlyOut mit der übergebenen ID.
     *
     * @param {string} id
     * @memberof FlyOutService
     */
    close(id: string): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<FlyOutService, never>;
    static ɵprov: i0.ɵɵInjectableDeclaration<FlyOutService>;
}
/**
 * Der Service, um Daten an ein FlyOut zu übergeben.
 *
 * @class FlyOutData
 */
declare class FlyOutData {
    data: {};
    static ɵfac: i0.ɵɵFactoryDeclaration<FlyOutData, never>;
    static ɵprov: i0.ɵɵInjectableDeclaration<FlyOutData>;
}

/**
 * Diese Komponente stellt ein FlyOut dar, das von oben nach unten, von unten nach oben, von links nach rechts oder von rechts nach links einfliegt.
 *
 * @export
 * @class MrdFlyOutComponent
 * @extends {BaseObject}
 * @implements {AfterViewInit}
 */
declare class MrdFlyOutComponent extends BaseObject implements AfterViewInit {
    protected cdr: ChangeDetectorRef;
    protected flyOutService: FlyOutService;
    container: ElementRef<HTMLElement>;
    /**
     * Die Referenz auf das Content-Element, in das die eingebettete Komponente geladen wird.
     *
     * @type {ViewContainerRef}
     * @memberof MrdFlyOutComponent
     */
    content: ViewContainerRef;
    /**
     * Setzt die Konfiguration des FlyOuts.
     *
     * @memberof MrdFlyOutComponent
     */
    set config(value: MrdFlyOutConfig);
    /**
     * Setzt die Richtung, aus der das FlyOut einfliegt.
     * Default: 'bottom'
     *
     * @memberof MrdFlyOutComponent
     */
    set flyInFrom(value: 'top' | 'bottom' | 'left' | 'right');
    /**
     * Gibt an, ob der Standard-Schließen-Button nicht angezeigt wird.
     * Default: false
     *
     * @type {boolean}
     * @memberof MrdFlyOutComponent
     */
    hideDefaultCloseButton: boolean;
    /**
     * Gibt an, ob das FlyOut beim Klick auf den Hintergrund nicht geschlossen wird.
     * Default: false;
     *
     * @type {boolean}
     * @memberof MrdFlyOutComponent
     */
    disableClose: boolean;
    /**
     * Gibt an, ob das FlyOut beim Drücken der Escape-Taste geschlossen wird.
     * Default: true;
     *
     * @type {boolean}
     * @memberof MrdFlyOutComponent
     */
    closeOnEsc: boolean;
    /**
     * Die Farbe des Hintergrunds.
     * Default: 'rgba(0, 0, 0, 0.5)'
     *
     * @type {string}
     * @memberof MrdFlyOutComponent
     */
    backdropColor: string;
    /**
     * Die Breite des FlyOuts.
     * Default: 'fit-content'
     *
     * @type {string}
     * @memberof MrdFlyOutComponent
     */
    width: string;
    /**
     * Die maximale Breite des FlyOuts.
     * Default: '95vw'
     *
     * @type {string}
     * @memberof MrdFlyOutComponent
     */
    maxWidth: string;
    /**
     * Die Höhe des FlyOuts.
     * Default: 'fit-content'
     *
     * @type {string}
     * @memberof MrdFlyOutComponent
     */
    height: string;
    /**
     * Die maximale Höhe des FlyOuts.
     * Default: '95vh'
     *
     * @type {string}
     * @memberof MrdFlyOutComponent
     */
    maxHeight: string;
    /**
     * Das Padding des FlyOuts zum Rand.
     * Default: '1em'
     *
     * @type {string}
     * @memberof MrdFlyOutComponent
     */
    padding: string;
    /**
     * Der Radius der Ecken des FlyOuts.
     * Default: '20px'
     *
     * @type {string}
     * @memberof MrdFlyOutComponent
     */
    borderRadius: string;
    /**
     * Die Hintergrundfarbe des FlyOuts.
     * Default: '#fff'
     *
     * @type {string}
     * @memberof MrdFlyOutComponent
     */
    backgroundColor: string;
    /**
     * Die Zeit, die das FlyOut benötigt, um zu öffnen oder zu schließen.
     * Default: '500ms'
     *
     * @type {string}
     * @memberof MrdFlyOutComponent
     */
    transitionTime: string;
    /**
     * Das vom FlyOut ausgelöste Event, wenn das FlyOut geöffnet wurde.
     *
     * @type {EventEmitter<void>}
     * @memberof MrdFlyOutComponent
     */
    afterOpened: EventEmitter<void>;
    /**
     * Das vom FlyOut ausgelöste Event, wenn das FlyOut geschlossen wird.
     * Gibt einen Wert zurück, wenn über die MrdFlyOutCloseDirective ein Wert übergeben wurde.
     *
     * @type {EventEmitter<any>}
     * @memberof MrdFlyOutComponent
     */
    onClose: EventEmitter<any>;
    /**
     * Das vom FlyOut ausgelöste Event, wenn das FlyOut geschlossen wurde.
     * Gibt einen Wert zurück, wenn über die MrdFlyOutCloseDirective ein Wert übergeben wurde.
     *
     * @type {EventEmitter<any>}
     * @memberof MrdFlyOutComponent
     */
    afterClosed: EventEmitter<any>;
    /**
     * Gibt an, ob das FlyOut von oben nach unten einfliegt.
     *
     * @type {boolean}
     * @memberof MrdFlyOutComponent
     */
    topDown: boolean;
    /**
     * Gibt an, ob das FlyOut von unten nach oben einfliegt.
     *
     * @type {boolean}
     * @memberof MrdFlyOutComponent
     */
    bottomUp: boolean;
    /**
     * Gibt an, ob das FlyOut von links nach rechts einfliegt.
     *
     * @type {boolean}
     * @memberof MrdFlyOutComponent
     */
    leftRight: boolean;
    /**
     * Gibt an, ob das FlyOut von rechts nach links einfliegt.
     *
     * @type {boolean}
     * @memberof MrdFlyOutComponent
     */
    rightLeft: boolean;
    centered: boolean;
    /**
     * Die ID des Overlays.
     *
     * @type {string}
     * @memberof MrdFlyOutComponent
     */
    overlayId: string;
    /**
     * Der ObservableValue, der den Zustand des FlyOuts steuert.
     *
     * @type {ObservableValue<boolean>}
     * @memberof MrdFlyOutComponent
     */
    stateToggle: ObservableValue<boolean>;
    private resizeObserver;
    constructor(cdr: ChangeDetectorRef, flyOutService: FlyOutService);
    /**
     * Initialisiert das Einfahren des FlyOut.
     *
     * @memberof MrdFlyOutComponent
     */
    ngAfterViewInit(): void;
    ngOnDestroy(): void;
    private updateContainerSize;
    /**
     * Wird aufgerufen, wenn auf den Hintergrund geklickt wurde.
     *
     * @memberof MrdFlyOutComponent
     */
    backdropClicked(): void;
    /**
     * Schließt das FlyOut.
     *
     * @param {*} [returnValue]
     * @memberof MrdFlyOutComponent
     */
    close(returnValue?: any): void;
    /**
     * Wird aufgerufen, wenn das FlyOut über eine MrdFlyOutCloseDirective geschlossen wird.
     *
     * @memberof MrdFlyOutComponent
     */
    closeDirectiveClicked(returnValue: any): void;
    get containerHeight(): string;
    get containerWidth(): string;
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdFlyOutComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<MrdFlyOutComponent, "mrd-fly-out", never, {}, {}, never, never, false, never>;
}

/**
 * Diese Directive kann verwendet werden, um das, die Komponente umgebende, FlyOut zu schließen.
 * Wird ein Wert übergebene, wird dieser über die Events onClose und afterClosed der FlyOut-Komponente zurückgegeben.
 *
 * @class MrdFlyOutCloseDirective
 */
declare class MrdFlyOutCloseDirective {
    componentRef: ComponentRef<MrdFlyOutComponent>;
    /**
     * Setzt den Wert, der über die Events onClose und afterClosed der FlyOut-Komponente zurückgegeben wird.
     * Default: undefined
     *
     * @memberof MrdFlyOutCloseDirective
     */
    set mrdFlyOutClose(value: any);
    /**
     * Der Rückgabewert, der über die Events onClose und afterClosed der FlyOut-Komponente zurückgegeben wird.
     *
     * @private
     * @type {*}
     * @memberof MrdFlyOutCloseDirective
     */
    private value;
    constructor(componentRef: ComponentRef<MrdFlyOutComponent>);
    /**
     * Der Hostlistener, wenn das Element der Directive geklickt wird.
     * Falls die Komponente innerhalb eines MrdFlyOuts liegt,
     * wird die closeDirectiveClicked-Methode der FlyOut-Komponente mit dem übergebenen Rückgabewert aufgerufen.
     */
    onClick(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdFlyOutCloseDirective, never>;
    static ɵdir: i0.ɵɵDirectiveDeclaration<MrdFlyOutCloseDirective, "[mrdFlyOutClose]", never, { "mrdFlyOutClose": { "alias": "mrdFlyOutClose"; "required": false; }; }, {}, never, never, false, never>;
}

declare class MrdFlyOutModule {
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdFlyOutModule, never>;
    static ɵmod: i0.ɵɵNgModuleDeclaration<MrdFlyOutModule, [typeof MrdFlyOutComponent, typeof MrdFlyOutCloseDirective], [typeof i2.CommonModule, typeof MrdButtonModule], [typeof MrdFlyOutComponent, typeof MrdFlyOutCloseDirective]>;
    static ɵinj: i0.ɵɵInjectorDeclaration<MrdFlyOutModule>;
}

declare class MrdButtonToggleGroupComponent extends BaseObject implements AfterViewInit {
    protected cdr: ChangeDetectorRef;
    buttons: QueryList<MrdButtonComponent>;
    rounded: boolean;
    /**
     * Gibt an, ob die ButtonGroup als einfache Variante dargestellt wird.
     *
     * Die Buttons stossen ohne Ueberlappung aneinander, der selektierte Button wird nur eingefaerbt
     * (keine Vergroesserung, kein Schatten) und nur die Aussenecken der Gruppe sind abgerundet.
     *
     * @memberof MrdButtonToggleGroupComponent
     */
    simple: boolean;
    set disabled(value: boolean);
    multiple: boolean;
    set index(index: number | number[]);
    get index(): number | number[];
    private _selectedIndex;
    /**
     * Gibt an, ob die ButtonGroup das Theme "primary" hat.
     *
     * Hierdurch wird die Hintergrundfarbe des Buttons auf die primäre Farbe des Themes gesetzt.
     *
     * @memberof MrdButtonComponent
     */
    primary: boolean;
    /**
     * Gibt an, ob die ButtonGroup das Theme "accent" hat.
     *
     * Hierdurch wird die Hintergrundfarbe des Buttons auf die Akzentfarbe des Themes gesetzt.
     *
     * @memberof MrdButtonComponent
     */
    accent: boolean;
    /**
     * Gibt an, ob die ButtonGroup das Theme "warn" hat.
     *
     * Hierdurch wird die Hintergrundfarbe des Buttons auf die Warnfarbe des Themes gesetzt.
     *
     * @memberof MrdButtonComponent
     */
    warn: boolean;
    /**
     * Setzt die Grundfarbe des Buttons.
     *
     * Diese wird je nach Style des Buttons als Hintergrundfarbe oder Textfarbe verwendet.
     *
     * Es können Hex-, RGB- oder RGBA-Werte, sowie "primary", "accent" oder "warn" angegeben werden.
     *
     * @memberof MrdButtonComponent
     */
    customTextColor: string;
    /**
     * Setzt die Hintergrundfarbe des Buttons.
     *
     * Es können Hex-, RGB- oder RGBA-Werte angegeben werden.
     *
     * @memberof MrdButtonComponent
     */
    customBgColor: string;
    /**
     * Gibt an, ob die benutzerdefinierte Textfarbe nicht durch ein defniertes Thema überschrieben werden soll.
     *
     * @type {boolean}
     * @memberof MrdButtonComponent
     */
    keepCustomTextColor: boolean;
    /**
     * Gibt an, ob die benutzerdefinierte Hintergrundfarbe nicht durch ein definiertes Thema überschrieben werden soll.
     *
     * @type {boolean}
     * @memberof MrdButtonComponent
     */
    keepCustomBgColor: boolean;
    customToggleUnselectedColor: string;
    customToggleUnselectedTextColor: string;
    customToggleSelectedColor: string;
    customToggleSelectedTextColor: string;
    /**
     * Die Mindesthöhe des Buttons.
     *
     * @type {string | number}
     * @memberof MrdButtonComponent
     */
    minHeight: string;
    /**
     * Die Schriftgröße des Buttons.
     *
     * @type {string | number}
     * @memberof MrdButtonComponent
     */
    fontSize: string;
    /**
     * Der Radius der Ecken des Buttons.
     *
     * @type {string | number}
     * @memberof MrdButtonComponent
     */
    borderRadius: string;
    set value(value: any | any[]);
    get value(): any | any[];
    private _value;
    valueChange: EventEmitter<any>;
    /**
     * Das Klick-Event durch den Nutzer.
     *
     * @type {EventEmitter<Event>}
     * @memberof MrdButtonComponent
     */
    indexChange: EventEmitter<number | number[]>;
    /**
     * Die Konfiguration des Mrd-Buttons.
     *
     * @private
     * @type {MrdConfigModel}
     * @memberof MrdButtonComponent
     */
    private _config;
    constructor(cdr: ChangeDetectorRef);
    ngAfterViewInit(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdButtonToggleGroupComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<MrdButtonToggleGroupComponent, "mrd-button-toggle-group", never, { "rounded": { "alias": "rounded"; "required": false; }; "simple": { "alias": "simple"; "required": false; }; "disabled": { "alias": "disabled"; "required": false; }; "multiple": { "alias": "multiple"; "required": false; }; "index": { "alias": "index"; "required": false; }; "primary": { "alias": "primary"; "required": false; }; "accent": { "alias": "accent"; "required": false; }; "warn": { "alias": "warn"; "required": false; }; "customTextColor": { "alias": "color"; "required": false; }; "customBgColor": { "alias": "backgroundColor"; "required": false; }; "keepCustomTextColor": { "alias": "keepCustomTextColor"; "required": false; }; "keepCustomBgColor": { "alias": "keepCustomBgColor"; "required": false; }; "customToggleUnselectedColor": { "alias": "unselectedBgColor"; "required": false; }; "customToggleUnselectedTextColor": { "alias": "unselectedTextColor"; "required": false; }; "customToggleSelectedColor": { "alias": "selectedBgColor"; "required": false; }; "customToggleSelectedTextColor": { "alias": "selectedTextColor"; "required": false; }; "minHeight": { "alias": "minHeight"; "required": false; }; "fontSize": { "alias": "fontSize"; "required": false; }; "borderRadius": { "alias": "borderRadius"; "required": false; }; "value": { "alias": "value"; "required": false; }; }, { "valueChange": "valueChange"; "indexChange": "indexChange"; }, ["buttons"], ["*"], false, never>;
    static ngAcceptInputType_rounded: unknown;
    static ngAcceptInputType_simple: unknown;
    static ngAcceptInputType_disabled: unknown;
    static ngAcceptInputType_multiple: unknown;
    static ngAcceptInputType_index: unknown;
    static ngAcceptInputType_primary: unknown;
    static ngAcceptInputType_accent: unknown;
    static ngAcceptInputType_warn: unknown;
    static ngAcceptInputType_customTextColor: string;
    static ngAcceptInputType_customBgColor: string;
    static ngAcceptInputType_keepCustomTextColor: unknown;
    static ngAcceptInputType_keepCustomBgColor: unknown;
    static ngAcceptInputType_customToggleUnselectedColor: string;
    static ngAcceptInputType_customToggleUnselectedTextColor: string;
    static ngAcceptInputType_customToggleSelectedColor: string;
    static ngAcceptInputType_customToggleSelectedTextColor: string;
    static ngAcceptInputType_minHeight: string | number;
    static ngAcceptInputType_fontSize: string | number;
    static ngAcceptInputType_borderRadius: string | number;
}

declare class MrdButtonToggleModule {
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdButtonToggleModule, never>;
    static ɵmod: i0.ɵɵNgModuleDeclaration<MrdButtonToggleModule, [typeof MrdButtonToggleGroupComponent], [typeof i2.CommonModule, typeof MrdButtonModule], [typeof MrdButtonToggleGroupComponent]>;
    static ɵinj: i0.ɵɵInjectorDeclaration<MrdButtonToggleModule>;
}

declare class MrdCheckboxComponent extends BaseObject implements AfterViewInit, AfterViewChecked {
    private cdr;
    private static readonly INTERAKTIVE_ELEMENTE;
    label: ElementRef<HTMLElement>;
    /** Wert und Deaktivierung des Controls werden laufend uebernommen, auch nach setValue(), reset(), disable() und enable() */
    set formControl(control: AccessableFormControl);
    get formControl(): AccessableFormControl;
    private _formControl;
    private formularAbo;
    private controlAbmelden?;
    rounded: boolean;
    color: string;
    colorHover: string;
    colorChecked: string;
    colorCheckedHover: string;
    bgColor: string;
    bgColorHover: string;
    bgColorChecked: string;
    bgColorCheckedHover: string;
    /**
     * Hintergrund des Kaestchens bei Haken und Strich (Standard: mrd-Gruen). Alternativ fuer alle Checkboxen
     * eines Bereichs per CSS-Variable `--mrd-checkbox-checked-background`.
     */
    boxColorChecked?: string;
    border: string;
    borderHover: string;
    borderChecked: string;
    borderCheckedHover: string;
    checked: boolean;
    /**
     * Teilweise ausgewaehlt (z. B. "alle uebernehmen", wenn nur ein Teil gewaehlt ist): Strich statt Haken.
     * Ein Klick hebt den Zustand auf (`indeterminateChange`) und schaltet `checked` wie gewohnt um.
     * Gilt nur fuer das Standard-Kaestchen, nicht fuer `customIcons`.
     */
    indeterminate: boolean;
    disabled: boolean;
    customIcons: boolean;
    customHoverIcons: boolean;
    checkboxSize: string;
    checkboxHeight: string;
    checkboxWidth: string;
    singleLine: boolean;
    fitContent: boolean;
    ellipsis: boolean;
    tooltip: boolean;
    tooltipIfTruncated: boolean;
    set tooltipText(value: string);
    get tooltipText(): string;
    private _tooltipText;
    private customTooltipText;
    tooltipPosition: 'top' | 'bottom' | 'left' | 'right';
    tooltipDisabled: boolean;
    /**
     * Die Checkbox schaltet nicht selbst um, sondern meldet den gewuenschten Wert ueber `checkedChange`;
     * angezeigt wird allein `checked`. Fuer Listen, die selbst entscheiden, ob ein Klick zaehlt. Nicht mit `mrdFormControl` kombinieren.
     */
    controlled: boolean;
    /** Nicht per Tab erreichbar, z. B. als reine Anzeige in einer Auswahl-Option, die selbst bedient wird */
    ohneTabStopp: boolean;
    /** Klick nicht an umgebende Elemente weitergeben (auch wenn deaktiviert), z. B. in einer klickbaren Zeile */
    stopPropagation: boolean;
    checkedChange: EventEmitter<boolean>;
    indeterminateChange: EventEmitter<boolean>;
    private config;
    constructor(cdr: ChangeDetectorRef);
    ngOnDestroy(): void;
    ngAfterViewInit(): void;
    ngAfterViewChecked(): void;
    get ariaChecked(): 'true' | 'false' | 'mixed';
    get istDeaktiviert(): boolean;
    /** Leertaste schaltet um. Tasten auf Links oder Buttons im Label behalten ihre eigene Aufgabe. */
    taste(event: KeyboardEvent): void;
    toggle(event?: Event): void;
    /** Nur Elemente innerhalb der Beschriftung zaehlen: Die Checkbox selbst darf in einem Link oder Button stehen */
    private klickAufInteraktivesElement;
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdCheckboxComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<MrdCheckboxComponent, "mrd-checkbox", never, { "formControl": { "alias": "mrdFormControl"; "required": false; }; "rounded": { "alias": "rounded"; "required": false; }; "color": { "alias": "color"; "required": false; }; "colorHover": { "alias": "colorHover"; "required": false; }; "colorChecked": { "alias": "colorChecked"; "required": false; }; "colorCheckedHover": { "alias": "colorCheckedHover"; "required": false; }; "bgColor": { "alias": "bgColor"; "required": false; }; "bgColorHover": { "alias": "bgColorHover"; "required": false; }; "bgColorChecked": { "alias": "bgColorChecked"; "required": false; }; "bgColorCheckedHover": { "alias": "bgColorCheckedHover"; "required": false; }; "boxColorChecked": { "alias": "boxColorChecked"; "required": false; }; "border": { "alias": "border"; "required": false; }; "borderHover": { "alias": "borderHover"; "required": false; }; "borderChecked": { "alias": "borderChecked"; "required": false; }; "borderCheckedHover": { "alias": "borderCheckedHover"; "required": false; }; "checked": { "alias": "checked"; "required": false; }; "indeterminate": { "alias": "indeterminate"; "required": false; }; "disabled": { "alias": "disabled"; "required": false; }; "customIcons": { "alias": "customIcons"; "required": false; }; "customHoverIcons": { "alias": "customHoverIcons"; "required": false; }; "checkboxSize": { "alias": "checkboxSize"; "required": false; }; "checkboxHeight": { "alias": "checkboxHeight"; "required": false; }; "checkboxWidth": { "alias": "checkboxWidth"; "required": false; }; "singleLine": { "alias": "single-line"; "required": false; }; "fitContent": { "alias": "fit-content"; "required": false; }; "ellipsis": { "alias": "ellipsis"; "required": false; }; "tooltip": { "alias": "tooltip"; "required": false; }; "tooltipIfTruncated": { "alias": "tooltipIfTruncated"; "required": false; }; "tooltipText": { "alias": "tooltipText"; "required": false; }; "tooltipPosition": { "alias": "tooltipPosition"; "required": false; }; "tooltipDisabled": { "alias": "tooltipDisabled"; "required": false; }; "controlled": { "alias": "controlled"; "required": false; }; "ohneTabStopp": { "alias": "ohneTabStopp"; "required": false; }; "stopPropagation": { "alias": "stopPropagation"; "required": false; }; }, { "checkedChange": "checkedChange"; "indeterminateChange": "indeterminateChange"; }, never, ["[icon-checked]", "[icon-unchecked]", "[icon-checked-hover]", "[icon-unchecked-hover]", "*"], false, never>;
    static ngAcceptInputType_rounded: unknown;
    static ngAcceptInputType_color: string;
    static ngAcceptInputType_colorHover: string;
    static ngAcceptInputType_colorChecked: string;
    static ngAcceptInputType_colorCheckedHover: string;
    static ngAcceptInputType_bgColor: string;
    static ngAcceptInputType_bgColorHover: string;
    static ngAcceptInputType_bgColorChecked: string;
    static ngAcceptInputType_bgColorCheckedHover: string;
    static ngAcceptInputType_boxColorChecked: string;
    static ngAcceptInputType_checked: unknown;
    static ngAcceptInputType_indeterminate: unknown;
    static ngAcceptInputType_disabled: unknown;
    static ngAcceptInputType_customIcons: unknown;
    static ngAcceptInputType_customHoverIcons: unknown;
    static ngAcceptInputType_checkboxSize: string | number;
    static ngAcceptInputType_checkboxHeight: string | number;
    static ngAcceptInputType_checkboxWidth: string | number;
    static ngAcceptInputType_singleLine: unknown;
    static ngAcceptInputType_fitContent: unknown;
    static ngAcceptInputType_ellipsis: unknown;
    static ngAcceptInputType_tooltip: unknown;
    static ngAcceptInputType_tooltipIfTruncated: unknown;
    static ngAcceptInputType_tooltipDisabled: unknown;
    static ngAcceptInputType_controlled: unknown;
    static ngAcceptInputType_ohneTabStopp: unknown;
    static ngAcceptInputType_stopPropagation: unknown;
}

/**
 * Dieses Modul stellt den Mrd-Checkbox zur Verfügung.
 *
 * @export MrdCheckboxComponent
 * @class MrdCheckboxModule
 */
declare class MrdCheckboxModule {
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdCheckboxModule, never>;
    static ɵmod: i0.ɵɵNgModuleDeclaration<MrdCheckboxModule, [typeof MrdCheckboxComponent], [typeof i2.CommonModule, typeof MrdTooltipModule], [typeof MrdCheckboxComponent]>;
    static ɵinj: i0.ɵɵInjectorDeclaration<MrdCheckboxModule>;
}

declare class MrdChipComponent implements AfterViewInit {
    private cdr;
    chipText: ElementRef<HTMLElement> | undefined;
    primary: boolean;
    accent: boolean;
    warn: boolean;
    set color(value: string);
    get color(): string;
    private _color;
    set backgroundColor(value: string);
    get backgroundColor(): string;
    private _backgroundColor;
    clickable: boolean;
    closeable: boolean;
    prefixIcon: string;
    suffixIcon: string;
    set disabled(value: boolean);
    get disabled(): boolean;
    private _disabled;
    /**
     * Der Chip ist waehlbar: Ein Klick schaltet `selected` um und meldet den neuen Zustand ueber `selectedChange`.
     * Nicht gewaehlt ist er neutral grau, gewaehlt in der Farbe des Themes (`primary`/`accent`/`warn`, Standard `primary`)
     * bzw. in `backgroundColor`. Das Schliessen-Symbol blendet `closeable="false"` aus.
     */
    selectable: boolean;
    set selected(value: boolean);
    get selected(): boolean;
    private _selected;
    /**
     * Mit `selectable`: Der Chip schaltet nicht selbst um, sondern meldet den gewuenschten Zustand ueber `selectedChange`;
     * angezeigt wird allein `selected`. Fuer Auswahlen, die selbst entscheiden, ob ein Klick zaehlt (z. B. "Alle").
     */
    controlled: boolean;
    closeIconColor: string;
    closeIconCrossColor: string;
    close: EventEmitter<void>;
    selectedChange: EventEmitter<boolean>;
    /**
       * Die Konfiguration des Mrd-Buttons.
       *
       * @private
       * @type {MrdConfigModel}
       * @memberof MrdButtonComponent
       */
    private _config;
    chipTextValue: string;
    /** Mit `selectable`: Farben eines gewaehlten Chips, festgehalten aus den Eingaben */
    private auswahlHintergrund;
    private auswahlSchrift;
    private initialisiert;
    /** Vom Verwender gesetzte Farbe des Schliessen-Symbols; `null`: keine, die Farbe folgt dem Hintergrund */
    private eigeneSchliessenFarbe;
    constructor(cdr: ChangeDetectorRef);
    ngAfterViewInit(): void;
    get istKlickbar(): boolean;
    chipGeklickt(): void;
    closeClicked(event: MouseEvent): void;
    private auswahlfarbenSetzen;
    private schliessenFarbenSetzen;
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdChipComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<MrdChipComponent, "mrd-chip", never, { "primary": { "alias": "primary"; "required": false; }; "accent": { "alias": "accent"; "required": false; }; "warn": { "alias": "warn"; "required": false; }; "color": { "alias": "color"; "required": false; }; "backgroundColor": { "alias": "backgroundColor"; "required": false; }; "clickable": { "alias": "clickable"; "required": false; }; "closeable": { "alias": "closeable"; "required": false; }; "prefixIcon": { "alias": "prefixIcon"; "required": false; }; "suffixIcon": { "alias": "suffixIcon"; "required": false; }; "disabled": { "alias": "disabled"; "required": false; }; "selectable": { "alias": "selectable"; "required": false; }; "selected": { "alias": "selected"; "required": false; }; "controlled": { "alias": "controlled"; "required": false; }; "closeIconColor": { "alias": "closeIconColor"; "required": false; }; "closeIconCrossColor": { "alias": "closeIconCrossColor"; "required": false; }; }, { "close": "close"; "selectedChange": "selectedChange"; }, never, ["*"], false, never>;
    static ngAcceptInputType_primary: unknown;
    static ngAcceptInputType_accent: unknown;
    static ngAcceptInputType_warn: unknown;
    static ngAcceptInputType_color: string;
    static ngAcceptInputType_backgroundColor: string;
    static ngAcceptInputType_clickable: unknown;
    static ngAcceptInputType_closeable: unknown;
    static ngAcceptInputType_disabled: unknown;
    static ngAcceptInputType_selectable: unknown;
    static ngAcceptInputType_selected: unknown;
    static ngAcceptInputType_controlled: unknown;
    static ngAcceptInputType_closeIconColor: string;
    static ngAcceptInputType_closeIconCrossColor: string;
}

/**
 * Dieses Modul stellt den Mrd-Chip zur Verfügung.
 *
 * @export MrdChipComponent
 * @class MrdChipModule
 */
declare class MrdChipModule {
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdChipModule, never>;
    static ɵmod: i0.ɵɵNgModuleDeclaration<MrdChipModule, [typeof MrdChipComponent], [typeof i2.CommonModule, typeof MrdIconModule, typeof MrdButtonModule, typeof MrdTooltipModule], [typeof MrdChipComponent]>;
    static ɵinj: i0.ɵɵInjectorDeclaration<MrdChipModule>;
}

/** Was ein Radio-Button von seiner Gruppe braucht; als Token, damit Button und Gruppe sich nicht gegenseitig importieren. */
interface MrdRadioGroupKontext {
    readonly value: unknown;
    readonly disabled: boolean;
    /** Meldet jede Aenderung von Wert oder Deaktivierung, damit die Buttons (OnPush) neu zeichnen */
    readonly geaendert: Observable<void>;
    auswaehlen(value: unknown): void;
    /** Pfeiltasten: zum naechsten (`1`) bzw. vorherigen (`-1`) waehlbaren Button der Gruppe */
    weiter(von: unknown, richtung: 1 | -1): void;
}
declare const MRD_RADIO_GROUP: InjectionToken<MrdRadioGroupKontext>;

/** Ein Wert einer `mrd-radio-group`; die Beschriftung ist der Inhalt. */
declare class MrdRadioButtonComponent extends BaseObject implements AfterViewInit {
    gruppe: MrdRadioGroupKontext;
    private cdr;
    private kreis;
    value: unknown;
    set disabled(value: boolean);
    get disabled(): boolean;
    private _disabled;
    constructor(gruppe: MrdRadioGroupKontext, cdr: ChangeDetectorRef);
    ngAfterViewInit(): void;
    get ausgewaehlt(): boolean;
    /** Per Tab erreichbar ist nur der gewaehlte Button (bzw. jeder, solange keiner gewaehlt ist); die Pfeiltasten wechseln. */
    get tabIndex(): number;
    geklickt(): void;
    taste(event: KeyboardEvent): void;
    fokussieren(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdRadioButtonComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<MrdRadioButtonComponent, "mrd-radio-button", never, { "value": { "alias": "value"; "required": false; }; "disabled": { "alias": "disabled"; "required": false; }; }, {}, never, ["*"], false, never>;
    static ngAcceptInputType_disabled: unknown;
}

/**
 * Gruppe von Radio-Buttons: genau ein Wert ist gewaehlt. Bindung ueber `[(value)]` oder `[mrdFormControl]`.
 *
 * ```html
 * <mrd-radio-group [(value)]="sortierung" vertical>
 *   <mrd-radio-button value="datum">Datum</mrd-radio-button>
 *   <mrd-radio-button value="schlag">Schlagname</mrd-radio-button>
 * </mrd-radio-group>
 * ```
 */
declare class MrdRadioGroupComponent extends BaseObject implements MrdRadioGroupKontext {
    private cdr;
    buttons: QueryList<MrdRadioButtonComponent>;
    /** Wert und Deaktivierung des Controls werden laufend uebernommen, auch nach setValue(), reset(), disable() und enable() */
    set formControl(control: AccessableFormControl);
    get formControl(): AccessableFormControl;
    private _formControl;
    private formularAbo;
    private controlAbmelden?;
    set value(value: unknown);
    get value(): unknown;
    private _value;
    set disabled(value: boolean);
    get disabled(): boolean;
    private _disabled;
    /** Buttons untereinander statt nebeneinander */
    vertical: boolean;
    /** Nur bei Auswahl durch den Benutzer, nicht beim Setzen von aussen */
    valueChange: EventEmitter<unknown>;
    private readonly geaendert$;
    readonly geaendert: Observable<void>;
    constructor(cdr: ChangeDetectorRef);
    ngOnDestroy(): void;
    auswaehlen(value: unknown): void;
    weiter(von: unknown, richtung: 1 | -1): void;
    private wertSetzen;
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdRadioGroupComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<MrdRadioGroupComponent, "mrd-radio-group", never, { "formControl": { "alias": "mrdFormControl"; "required": false; }; "value": { "alias": "value"; "required": false; }; "disabled": { "alias": "disabled"; "required": false; }; "vertical": { "alias": "vertical"; "required": false; }; }, { "valueChange": "valueChange"; }, ["buttons"], ["*"], false, never>;
    static ngAcceptInputType_disabled: unknown;
    static ngAcceptInputType_vertical: unknown;
}

/**
 * Dieses Modul stellt die Mrd-Radio-Buttons zur Verfügung.
 *
 * @export MrdRadioGroupComponent, MrdRadioButtonComponent
 * @class MrdRadioModule
 */
declare class MrdRadioModule {
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdRadioModule, never>;
    static ɵmod: i0.ɵɵNgModuleDeclaration<MrdRadioModule, [typeof MrdRadioGroupComponent, typeof MrdRadioButtonComponent], [typeof i2.CommonModule], [typeof MrdRadioGroupComponent, typeof MrdRadioButtonComponent]>;
    static ɵinj: i0.ɵɵInjectorDeclaration<MrdRadioModule>;
}

declare class MrdDatepickerComponent implements OnInit {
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
type MrdDatepickerAnsicht = 'month' | 'year' | 'multi-year';
/** Grenze fuer `min`/`max` der Datumsauswahl */
type MrdDatumsgrenze = Moment | Date | string | null | undefined;
interface Day {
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

declare class MrdInputComponent extends BaseObject implements AfterViewInit, OnDestroy {
    private cdr;
    private static readonly DEFAULT_MIN_ROWS;
    private static readonly DEFAULT_MAX_ROWS;
    private static readonly DEFAULT_LINE_HEIGHT;
    private static readonly DATE_REGEX_INPUT;
    baseInputElement?: ElementRef<HTMLInputElement>;
    textAreaElement?: ElementRef<HTMLTextAreaElement>;
    dateInputElement?: ElementRef<HTMLInputElement>;
    timeInputElement?: ElementRef<HTMLInputElement>;
    /** Kann nach dem Aufbau wechseln (z. B. anderer Eintrag eines FormArrays); das Feld bindet sich dann neu. */
    set formControl(value: AccessableFormControl | undefined);
    get formControl(): AccessableFormControl | undefined;
    private _formControl?;
    placeholder: string;
    /** Meldet `mrd-form-field` jede Aenderung, damit das Label auch einem spaeter gesetzten `[value]` folgt */
    set value(wert: string | null);
    get value(): string | null;
    private _value;
    /** Gilt fuer Eingabefeld und Textarea */
    maxLength?: number;
    minRows: number;
    maxRows: number;
    lineHeight: number;
    /**
     * Sperrt nur die Bedienung. Auch zusammen mit `mrdFormControl` erlaubt: Das Control bleibt dann aktiv
     * (Wert im Formular, Validierung); fuer ein komplett gesperrtes Feld `control.disable()` verwenden.
     */
    set disabled(wert: boolean);
    get disabled(): boolean;
    private _disabled;
    readonly: boolean;
    required: boolean;
    textarea: boolean;
    date: boolean;
    rangeStart: boolean;
    rangeEnd: boolean;
    time: boolean;
    number: boolean;
    customDateTimeToggle: boolean;
    /**
     * Kalender-/Uhr-Button als eigener Tab-Stopp. Standardmäßig nicht: Datum und Uhrzeit lassen sich tippen,
     * der Button ist ein Zusatz für die Maus.
     */
    toggleTabStopp: boolean;
    validateOnBlur: boolean;
    formControlChangeOnBlur: boolean;
    set color(value: string);
    get color(): string | undefined;
    private _color?;
    set centered(value: boolean);
    get centered(): boolean;
    private _centered;
    set textEnd(value: boolean);
    get textEnd(): boolean;
    private _textEnd;
    /** Nur mit `date`: fruehestes Datum im Kalender und fuer die Pruefung am Control (Moment, Date, "01.01.2000" oder "2000-01-01") */
    set min(wert: MrdDatumsgrenze);
    get min(): MrdDatumsgrenze;
    private _min;
    /** Nur mit `date`: spaetestes Datum im Kalender und fuer die Pruefung am Control */
    set max(wert: MrdDatumsgrenze);
    get max(): MrdDatumsgrenze;
    private _max;
    /** Nur mit `date`: Ansicht beim Oeffnen des Kalenders, z. B. `multi-year` fuer ein Geburtsdatum */
    startView: MrdDatepickerAnsicht;
    datePickerToggle?: HTMLElement;
    maxDigits?: number;
    autofocus: boolean;
    touched: EventEmitter<void>;
    focused: EventEmitter<void>;
    blurred: EventEmitter<void>;
    valueChange: EventEmitter<string | null>;
    inputChange: EventEmitter<string | null>;
    /** Meldet `mrd-form-field`, dass `mrdFormControl` nach dem Aufbau gewechselt hat */
    readonly formControlGewechselt: Subject<void>;
    /** Meldet `mrd-form-field`, dass sich der angezeigte Wert geaendert hat (Eingabe, `[value]` oder Control) */
    readonly wertGeaendert: Subject<void>;
    /** Meldet `mrd-form-field` eine Aenderung von `[disabled]` */
    readonly sperreGeaendert: Subject<void>;
    disabledColor: string;
    set labelPresent(value: boolean);
    get labelPresent(): boolean;
    private _labelPresent;
    /**
     * Von `mrd-form-field` mit mehreren Inputs (`mrd-date-range-picker`) gesetzt, solange das Label oben steht:
     * Dann ueberdeckt es keinen Placeholder, und alle Placeholder (z. B. "Von" und "Bis") bleiben sichtbar.
     */
    set labelOben(value: boolean);
    get labelOben(): boolean;
    private _labelOben;
    isFocused: boolean;
    showDatepicker: ObservableValue<boolean>;
    showTimepicker: ObservableValue<boolean>;
    private formControlChangeValue;
    private selectTimeout;
    private ansichtInitialisiert;
    private formControlAbo?;
    private controlAbmelden?;
    /** Nur aus dem ValidatorFloat des Controls uebernommene Nachkommastellen werden beim Control-Wechsel neu ermittelt */
    private maxDigitsAusValidator;
    _positions: ConnectedPosition[];
    constructor(cdr: ChangeDetectorRef);
    ngOnDestroy(): void;
    ngAfterViewInit(): void;
    /** Uebernimmt Wert, Validatoren und Konvertierung des aktuellen Controls und abonniert dessen Aenderungen. */
    private formControlBinden;
    private formControlChanged;
    /**
     * Zeigt den aktuellen Wert des Controls an. Laeuft bei jeder Wertaenderung von selbst, auch ohne Event;
     * von aussen nur noetig, wenn der Wert am Control vorbei geaendert wurde (z. B. `emitModelToViewChange: false`).
     */
    anzeigeAktualisieren(): void;
    /**
     * Ein Control ohne `showAs` (z. B. `AccessableControlFactory.dateControl`) haelt einen Moment-Wert;
     * im Eingabefeld erscheint er wie bei `momentDateControl` als Datum bzw. Uhrzeit statt als `moment.toString()`.
     */
    private anzeigeWert;
    /** Gibt `min`/`max` an den ValidatorDatum des Controls weiter und prueft den Wert neu (ohne Event) */
    private datumsgrenzenAnwenden;
    input(event: InputEvent): void;
    dateChanged(event: Moment): void;
    timeChanged(event: Moment): void;
    get nachkommastellen(): number;
    private calculateTextAreaHeight;
    inputClicked(event: MouseEvent): void;
    focus(event: FocusEvent | null): void;
    blur(event: FocusEvent | null): void;
    toggleClicked(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdInputComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<MrdInputComponent, "mrd-input", never, { "formControl": { "alias": "mrdFormControl"; "required": false; }; "placeholder": { "alias": "placeholder"; "required": false; }; "value": { "alias": "value"; "required": false; }; "maxLength": { "alias": "maxLength"; "required": false; }; "minRows": { "alias": "minRows"; "required": false; }; "maxRows": { "alias": "maxRows"; "required": false; }; "lineHeight": { "alias": "lineHeight"; "required": false; }; "disabled": { "alias": "disabled"; "required": false; }; "readonly": { "alias": "readonly"; "required": false; }; "required": { "alias": "required"; "required": false; }; "textarea": { "alias": "textarea"; "required": false; }; "date": { "alias": "date"; "required": false; }; "rangeStart": { "alias": "rangeStart"; "required": false; }; "rangeEnd": { "alias": "rangeEnd"; "required": false; }; "time": { "alias": "time"; "required": false; }; "number": { "alias": "number"; "required": false; }; "customDateTimeToggle": { "alias": "customDateTimeToggle"; "required": false; }; "toggleTabStopp": { "alias": "toggleTabStopp"; "required": false; }; "validateOnBlur": { "alias": "validateOnBlur"; "required": false; }; "formControlChangeOnBlur": { "alias": "formControlChangeOnBlur"; "required": false; }; "color": { "alias": "color"; "required": false; }; "centered": { "alias": "text-centered"; "required": false; }; "textEnd": { "alias": "text-end"; "required": false; }; "min": { "alias": "min"; "required": false; }; "max": { "alias": "max"; "required": false; }; "startView": { "alias": "startView"; "required": false; }; "datePickerToggle": { "alias": "datePickerToggle"; "required": false; }; "maxDigits": { "alias": "maxDigits"; "required": false; }; "autofocus": { "alias": "autofocus"; "required": false; }; }, { "touched": "touched"; "focused": "focused"; "blurred": "blurred"; "valueChange": "valueChange"; "inputChange": "inputChange"; }, never, ["[unfocusedOverlay]"], false, never>;
    static ngAcceptInputType_maxLength: unknown;
    static ngAcceptInputType_minRows: unknown;
    static ngAcceptInputType_maxRows: unknown;
    static ngAcceptInputType_lineHeight: unknown;
    static ngAcceptInputType_disabled: unknown;
    static ngAcceptInputType_readonly: unknown;
    static ngAcceptInputType_required: unknown;
    static ngAcceptInputType_textarea: unknown;
    static ngAcceptInputType_date: unknown;
    static ngAcceptInputType_rangeStart: unknown;
    static ngAcceptInputType_rangeEnd: unknown;
    static ngAcceptInputType_time: unknown;
    static ngAcceptInputType_number: unknown;
    static ngAcceptInputType_customDateTimeToggle: unknown;
    static ngAcceptInputType_toggleTabStopp: unknown;
    static ngAcceptInputType_validateOnBlur: unknown;
    static ngAcceptInputType_formControlChangeOnBlur: unknown;
    static ngAcceptInputType_color: string;
    static ngAcceptInputType_centered: unknown;
    static ngAcceptInputType_textEnd: unknown;
    static ngAcceptInputType_autofocus: unknown;
}
declare class MrdDatePickerToggle implements AfterViewInit {
    private elementRef;
    mrdDateTimePickerToggle?: MrdInputComponent;
    constructor(elementRef: ElementRef);
    ngAfterViewInit(): void;
    onClick(event: MouseEvent): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdDatePickerToggle, never>;
    static ɵdir: i0.ɵɵDirectiveDeclaration<MrdDatePickerToggle, "[mrdDateTimePickerToggle]", never, { "mrdDateTimePickerToggle": { "alias": "mrdDateTimePickerToggle"; "required": false; }; }, {}, never, never, false, never>;
}

declare class MrdLabelComponent extends BasePushStrategyObject {
    protected cdr: ChangeDetectorRef;
    set labelTop(value: boolean);
    get labelTop(): boolean;
    private _labelTop;
    float: 'always' | 'auto' | 'never';
    floating: ObservableValue<boolean>;
    required: ObservableValue<boolean>;
    labelColor: string;
    labelFloatingColor: string;
    constructor(cdr: ChangeDetectorRef);
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdLabelComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<MrdLabelComponent, "mrd-label", never, { "labelTop": { "alias": "labelTop"; "required": false; }; "float": { "alias": "float"; "required": false; }; }, {}, never, ["*"], false, never>;
    static ngAcceptInputType_labelTop: unknown;
}

declare class MrdErrorComponent {
    private cdr;
    ellipsis?: number;
    private _error;
    set error(value: string);
    get error(): string;
    constructor(cdr: ChangeDetectorRef);
    ngAfterViewInit(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdErrorComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<MrdErrorComponent, "mrd-error", never, { "ellipsis": { "alias": "ellipsis"; "required": false; }; }, {}, never, never, false, never>;
    static ngAcceptInputType_ellipsis: unknown;
}

declare class MrdSelectOptionComponent implements AfterViewInit {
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
interface MrdSelectOptionChange {
    key: any;
    value: string;
    option: MrdSelectOptionComponent;
    checked?: boolean;
    /** Auswahl durch den Benutzer (Klick, Enter) statt Anzeige eines vorhandenen Werts; nur dann wird das Control dirty */
    durchNutzer?: boolean;
}

declare class MrdSelectCustomTriggerComponent {
    triggerClick: EventEmitter<void>;
    triggerClicked(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdSelectCustomTriggerComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<MrdSelectCustomTriggerComponent, "mrd-select-custom-trigger", never, {}, { "triggerClick": "triggerClick"; }, never, ["*"], false, never>;
}

interface MrdVirtualScrollItemContext<T> {
    $implicit: T;
    index: number;
}
interface MrdVirtualScrollRange {
    /** Erster gerenderter Index (inklusive) */
    start: number;
    /** Letzter gerenderter Index (exklusive) */
    end: number;
}
type MrdVirtualScrollPosition = 'start' | 'center' | 'end' | 'nearest';
/** Feste Zeilenhoehe in px oder Hoehe je Eintrag; die Funktion muss fuer denselben Eintrag immer denselben Wert liefern */
type MrdVirtualScrollItemSize<T = any> = number | ((item: T, index: number) => number);

/**
 * Inhalt einer Option im `mrd-select` mit `virtualScroll`; ohne Template wird das Label angezeigt:
 * `<ng-template mrdSelectOption let-item>{{item.bezeichnung}} ({{item.nummer}})</ng-template>`
 */
declare class MrdSelectOptionTemplateDirective<T = any> {
    templateRef: TemplateRef<MrdVirtualScrollItemContext<T>>;
    /** Nur fuer die Typisierung des Template-Kontexts: `[mrdSelectOption]="items"` */
    mrdSelectOption: T[] | '';
    constructor(templateRef: TemplateRef<MrdVirtualScrollItemContext<T>>);
    static ngTemplateContextGuard<T>(dir: MrdSelectOptionTemplateDirective<T>, ctx: unknown): ctx is MrdVirtualScrollItemContext<T>;
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdSelectOptionTemplateDirective<any>, never>;
    static ɵdir: i0.ɵɵDirectiveDeclaration<MrdSelectOptionTemplateDirective<any>, "ng-template[mrdSelectOption]", never, { "mrdSelectOption": { "alias": "mrdSelectOption"; "required": false; }; }, {}, never, never, false, never>;
}

interface MrdVirtualScrollEintrag<T> {
    item: T;
    index: number;
    hoehe: number;
}
/**
 * Rendert von einer langen Liste nur die sichtbaren Zeilen (plus Puffer).
 * Voraussetzungen: die Hoehe jeder Zeile ist vorab bekannt (`itemSize` als Zahl oder Funktion je Eintrag)
 * und das Element selbst hat eine feste Hoehe (z. B. ueber `height` oder `flex: 1`) oder `maxHeight` ist gesetzt.
 */
declare class MrdVirtualScrollComponent<T = any> implements AfterViewInit, OnDestroy {
    private elementRef;
    private cdr;
    private ngZone;
    private contentItem;
    /** Alternativ zum Content-Template, z. B. wenn eine umschliessende Komponente das Template durchreicht */
    itemTemplate: TemplateRef<MrdVirtualScrollItemContext<T>>;
    set items(value: T[]);
    get items(): T[];
    private _items;
    /**
     * Zeilenhoehe in px fuer alle Eintraege oder `(item, index) => px` je Eintrag.
     * Aendert sich das Ergebnis der Funktion fuer vorhandene Items, danach `checkViewportSize()` aufrufen.
     */
    set itemSize(value: MrdVirtualScrollItemSize<T>);
    get itemSize(): MrdVirtualScrollItemSize<T>;
    private _itemSize;
    /**
     * Nur bei `itemSize` als Funktion: offsets[i] ist die Oberkante von Eintrag i, offsets[anzahl] die Gesamthoehe.
     * Bei fester Hoehe wird gerechnet statt gespeichert.
     */
    private offsets;
    /** Anzahl zusaetzlich gerenderter Zeilen ober- und unterhalb des sichtbaren Bereichs */
    buffer: number;
    trackBy: TrackByFunction<T>;
    /** Hoehe in px, bis zu der das Element mit seinem Inhalt waechst; ohne Angabe bestimmt der Aufrufer die Hoehe */
    maxHeight: number;
    visibleRangeChange: EventEmitter<MrdVirtualScrollRange>;
    /**
     * Tatsaechlich sichtbare Zeilen ohne Puffer (auch angeschnittene), z. B. um eine ausgewaehlte Zeile anzuheften,
     * sobald sie herausgescrollt ist. `visibleRangeChange` meldet dagegen den gerenderten Bereich inklusive Puffer.
     */
    sichtbarerBereichChange: EventEmitter<MrdVirtualScrollRange>;
    sichtbareEintraege: MrdVirtualScrollEintrag<T>[];
    versatz: number;
    gesamtHoehe: number;
    private bereich;
    private sichtbarerBereich;
    private initialisiert;
    private animationFrame;
    private resizeObserver;
    private readonly scrollListener;
    readonly eintragTrackBy: TrackByFunction<MrdVirtualScrollEintrag<T>>;
    constructor(elementRef: ElementRef<HTMLElement>, cdr: ChangeDetectorRef, ngZone: NgZone);
    ngAfterViewInit(): void;
    ngOnDestroy(): void;
    get template(): TemplateRef<MrdVirtualScrollItemContext<T>>;
    get automatischeHoehe(): number;
    get renderedRange(): MrdVirtualScrollRange;
    /** Scrollt so, dass der Eintrag mit dem Index sichtbar ist. */
    scrollToIndex(index: number, position?: MrdVirtualScrollPosition, behavior?: ScrollBehavior): void;
    /**
     * Neu berechnen, wenn sich die Groesse von aussen geaendert hat, ohne dass der ResizeObserver es bemerkt,
     * oder wenn `itemSize` als Funktion fuer vorhandene Items andere Hoehen liefert.
     */
    checkViewportSize(): void;
    private offsetsBerechnen;
    private oberkante;
    private hoeheVon;
    /** Index des Eintrags, der die Position y (px ab Listenanfang) enthaelt */
    private indexBei;
    private bereichPlanen;
    private sichtbarenBereichSetzen;
    /**
     * @param erzwingen Auch neu aufbauen, wenn sich der Bereich nicht geaendert hat (z. B. neue Items)
     * @param rendern Sofort rendern; im Input-Setter nicht noetig, weil die Change Detection ohnehin folgt
     */
    private bereichBerechnen;
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdVirtualScrollComponent<any>, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<MrdVirtualScrollComponent<any>, "mrd-virtual-scroll", never, { "itemTemplate": { "alias": "itemTemplate"; "required": false; }; "items": { "alias": "items"; "required": false; }; "itemSize": { "alias": "itemSize"; "required": false; }; "buffer": { "alias": "buffer"; "required": false; }; "trackBy": { "alias": "trackBy"; "required": false; }; "maxHeight": { "alias": "maxHeight"; "required": false; }; }, { "visibleRangeChange": "visibleRangeChange"; "sichtbarerBereichChange": "sichtbarerBereichChange"; }, ["contentItem"], never, false, never>;
    static ngAcceptInputType_itemSize: MrdVirtualScrollItemSize | string;
    static ngAcceptInputType_buffer: unknown;
    static ngAcceptInputType_maxHeight: unknown;
}

declare class MrdSelectComponent extends BasePushStrategyObject implements OnInit, AfterContentInit, AfterViewInit {
    private elementRef;
    protected cdr: ChangeDetectorRef;
    selectContainer?: ElementRef;
    searchSelectionInput?: ElementRef;
    /** Eingebauter Trigger (normal oder bei chipSelection); fehlt bei Custom-Trigger und autoComplete */
    triggerElement?: ElementRef<HTMLElement>;
    options?: QueryList<MrdSelectOptionComponent>;
    customTrigger?: MrdSelectCustomTriggerComponent;
    optionTemplate?: MrdSelectOptionTemplateDirective;
    virtuellesScroll?: MrdVirtualScrollComponent;
    private _initialized;
    readonly optionSelectionChanges: Observable<any>;
    /** Kann nach dem Aufbau wechseln (z. B. anderer Eintrag eines FormArrays); das Select bindet sich dann neu. */
    set formControl(value: AccessableFormControl | undefined);
    get formControl(): AccessableFormControl | undefined;
    private _formControl?;
    set formArrayControl(value: AccessableFormArray<any> | undefined);
    get formArrayControl(): AccessableFormArray<any> | undefined;
    private _formArrayControl?;
    set value(value: any);
    get value(): any;
    private _value;
    identifier: string;
    set items(value: any[]);
    get items(): any[];
    private _items;
    /**
     * Rendert nur die sichtbaren Optionen. Die Optionen kommen dann aus `[items]` statt aus `<mrd-select-option>`;
     * Wert ist `item[identifier]`, angezeigt wird `displayWith(item)` bzw. `item[labelKey]` oder ein `<ng-template mrdSelectOption>`.
     */
    virtualScroll: boolean;
    /** Nur mit `virtualScroll` */
    labelKey: string;
    /** Nur mit `virtualScroll`; hat Vorrang vor `labelKey` */
    displayWith?: (item: any) => string;
    /** Nur mit `virtualScroll`: Hoehe einer Option in px, fuer alle gleich oder `(item, index) => px` je Option */
    itemSize?: MrdVirtualScrollItemSize;
    /** Nur mit `virtualScroll`: maximale Hoehe der Optionsliste in px */
    virtualScrollMaxHeight: number;
    autoComplete: boolean;
    searchSelection: boolean;
    chipSelection: boolean;
    nullable: boolean;
    set multiple(value: boolean);
    get multiple(): boolean;
    private _multiple;
    closeOnSelect: boolean;
    /**
     * Sperrt nur die Bedienung. Auch zusammen mit `mrdFormControl`/`mrdFormArray` erlaubt, z. B. "Tarif", solange
     * kein Versorger gewaehlt ist: Das Control bleibt aktiv (Wert im Formular, Validierung); fuer ein komplett
     * gesperrtes Feld `control.disable()` verwenden.
     */
    set disabled(wert: boolean);
    get disabled(): boolean;
    private _disabled;
    chipPrefixIcon?: string;
    chipSuffixIcon?: string;
    showOptions: ObservableValue<boolean>;
    smoothScroll: boolean;
    searchAutofocus: boolean;
    touched: EventEmitter<void>;
    focused: EventEmitter<void>;
    blurred: EventEmitter<void>;
    /**
     * Event that is emitted when the chip close button is clicked.
     * @type {EventEmitter<void>}
     * @memberof MrdSelectComponent
     * @returns The value of the chip that was closed.
     */
    chipClose: EventEmitter<void>;
    valueChange: EventEmitter<any>;
    /** Meldet `mrd-form-field`, dass `mrdFormControl` bzw. `mrdFormArray` nach dem Aufbau gewechselt hat */
    readonly formControlGewechselt: Subject<void>;
    /** Meldet `mrd-form-field`, dass `anzeigeAktualisieren()` die Anzeige neu abgeglichen hat */
    readonly anzeigeGeaendert: Subject<void>;
    /** Meldet `mrd-form-field` eine Aenderung von `[disabled]` */
    readonly sperreGeaendert: Subject<void>;
    private ansichtInitialisiert;
    private formControlAbo?;
    private controlAbmelden?;
    optionsVisible: boolean;
    _showNoOptionsOnSearch: boolean;
    standalone: boolean;
    showValue: string;
    searchText: string;
    optionsWidthExceeded: boolean;
    optionsHeightExceeded: boolean;
    private optionChangeSubscription?;
    gefilterteItems: any[];
    virtuelleAusgewaehlteItems: any[];
    fokusIndex: number;
    private virtuelleAuswahl;
    private virtuellInitialisiert;
    readonly virtuellerTrackBy: TrackByFunction<any>;
    _positions: ConnectedPosition[];
    constructor(elementRef: ElementRef, cdr: ChangeDetectorRef);
    ngOnInit(): void;
    ngAfterContentInit(): void;
    ngAfterViewInit(): void;
    ngOnDestroy(): void;
    /**
     * Zeigt den aktuellen Wert von Control, FormArray bzw. `[value]` an. Bei einem FormControl laeuft das bei jeder
     * Aenderung von selbst, auch ohne Event; noetig ist es fuer ein FormArray, das ohne Event geaendert wurde.
     */
    anzeigeAktualisieren(): void;
    private formControlAbonnieren;
    /** Vor dem Aufbau uebernimmt ngAfterViewInit das Binden; danach Anzeige und Abo auf das neue Control umstellen. */
    private nachControlWechselNeuBinden;
    private formControlChanged;
    private formArrayControlChanged;
    private modelChanged;
    private _resetOptions;
    private formArrayAbgleichen;
    /** Nur bei Aenderungen durch den Benutzer; vor dem Schreiben, damit valueChanges-Abonnenten das Control schon als geaendert sehen */
    private alsGeaendertMarkieren;
    removeSelected(): void;
    chipClosed(option: MrdSelectOptionComponent): void;
    autoCompleteInput(event: InputEvent): void;
    searchInput(event: InputEvent): void;
    onKeyDown(event: KeyboardEvent): void;
    /** Scrollt die per Pfeiltaste erreichte Option in den sichtbaren Bereich der Liste */
    private optionSichtbarMachen;
    /** Tasten im Suchfeld des Overlays */
    onSucheKeyDown(event: KeyboardEvent): void;
    /**
     * Gibt den Fokus nach dem Schließen an den Trigger zurück, damit Tab dort weitermacht. Nur wenn der Fokus im
     * Overlay lag oder verloren ging: Hat der Nutzer schon ein anderes Feld fokussiert, bleibt er dort.
     */
    private fokusZumTrigger;
    triggerClicked(): void;
    get selectedOptions(): MrdSelectOptionComponent[];
    set showNoOptionsOnSearch(value: boolean);
    get showNoOptionsOnSearch(): boolean;
    focus(event: FocusEvent | null): void;
    blur(event: FocusEvent | null): void;
    get istDeaktiviert(): boolean;
    /** null statt -1: ein tabindex von -1 laesst sich per Mausklick weiterhin fokussieren */
    get triggerTabIndex(): number | null;
    onTriggerFocus(): void;
    onTriggerBlur(): void;
    onTriggerKeyDown(event: KeyboardEvent): void;
    chipCloseClicked(value: any): void;
    wertVon(item: any): any;
    labelVon(item: any): string;
    istVirtuellAusgewaehlt(item: any): boolean;
    virtuelleOptionGeklickt(item: any): void;
    virtuellenChipSchliessen(item: any): void;
    /** Nur fuer `multiple` und nur bei Auswahl durch den Benutzer */
    private virtuelleWerteSetzen;
    private ausgewaehlteWerteLesen;
    /** @param rendern Sofort rendern; im Input-Setter nicht noetig, weil die Change Detection ohnehin folgt */
    private virtuelleAnzeigeAktualisieren;
    private virtuellFiltern;
    private virtuelleTasteVerarbeiten;
    get optionsMinWidth(): string;
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdSelectComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<MrdSelectComponent, "mrd-select", never, { "formControl": { "alias": "mrdFormControl"; "required": false; }; "formArrayControl": { "alias": "mrdFormArray"; "required": false; }; "value": { "alias": "value"; "required": false; }; "identifier": { "alias": "identifier"; "required": false; }; "items": { "alias": "items"; "required": false; }; "virtualScroll": { "alias": "virtualScroll"; "required": false; }; "labelKey": { "alias": "labelKey"; "required": false; }; "displayWith": { "alias": "displayWith"; "required": false; }; "itemSize": { "alias": "itemSize"; "required": false; }; "virtualScrollMaxHeight": { "alias": "virtualScrollMaxHeight"; "required": false; }; "autoComplete": { "alias": "autoComplete"; "required": false; }; "searchSelection": { "alias": "searchSelection"; "required": false; }; "chipSelection": { "alias": "chipSelection"; "required": false; }; "nullable": { "alias": "nullable"; "required": false; }; "multiple": { "alias": "multiple"; "required": false; }; "closeOnSelect": { "alias": "closeOnSelect"; "required": false; }; "disabled": { "alias": "disabled"; "required": false; }; "chipPrefixIcon": { "alias": "chipPrefixIcon"; "required": false; }; "chipSuffixIcon": { "alias": "chipSuffixIcon"; "required": false; }; "showOptions": { "alias": "showOptions"; "required": false; }; "smoothScroll": { "alias": "smoothScroll"; "required": false; }; "searchAutofocus": { "alias": "searchAutofocus"; "required": false; }; }, { "touched": "touched"; "focused": "focused"; "blurred": "blurred"; "chipClose": "chipClose"; "valueChange": "valueChange"; }, ["customTrigger", "optionTemplate", "options"], ["mrd-select-custom-trigger", "[addButton]", "mrd-select-option"], false, never>;
    static ngAcceptInputType_virtualScroll: unknown;
    static ngAcceptInputType_itemSize: MrdVirtualScrollItemSize | string;
    static ngAcceptInputType_virtualScrollMaxHeight: unknown;
    static ngAcceptInputType_autoComplete: unknown;
    static ngAcceptInputType_searchSelection: unknown;
    static ngAcceptInputType_chipSelection: unknown;
    static ngAcceptInputType_nullable: unknown;
    static ngAcceptInputType_multiple: unknown;
    static ngAcceptInputType_closeOnSelect: unknown;
    static ngAcceptInputType_disabled: unknown;
    static ngAcceptInputType_smoothScroll: unknown;
    static ngAcceptInputType_searchAutofocus: unknown;
}

declare class MrdHintComponent implements AfterViewInit {
    private cdr;
    hintContent?: ElementRef;
    ellipsis?: number;
    tootltipText: string;
    constructor(cdr: ChangeDetectorRef);
    ngAfterViewInit(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdHintComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<MrdHintComponent, "mrd-hint", never, { "ellipsis": { "alias": "ellipsis"; "required": false; }; }, {}, never, ["*"], false, never>;
    static ngAcceptInputType_ellipsis: unknown;
}

declare class MrdFormFieldComponent extends BaseObject implements AfterViewInit, DoCheck, OnDestroy {
    private cdr;
    config: MrdConfigModel;
    input?: MrdInputComponent;
    /** Mehrere Inputs gibt es im `mrd-date-range-picker`; das Label gehoert zu allen, Fehler und Pflichtfeld kommen vom ersten */
    inputs?: QueryList<MrdInputComponent>;
    select?: MrdSelectComponent;
    label?: MrdLabelComponent;
    outerError?: MrdErrorComponent;
    hint?: MrdHintComponent;
    errorNewFill?: MrdErrorComponent;
    focusArea?: ElementRef;
    outline: boolean;
    fill: boolean;
    newFill: boolean;
    dark: boolean;
    small: boolean;
    requiredAsterisk: boolean;
    rounded: boolean;
    borderRadius: string | undefined;
    centered: boolean;
    textEnd: boolean;
    fillColor: string | undefined;
    hideErrorIcon: boolean;
    hideHintIcon: boolean;
    iconHint: string | undefined;
    MrdColor: typeof MrdColor;
    error?: MrdErrorComponent;
    iconError?: string;
    disabled: boolean;
    focused: boolean;
    hasError: boolean;
    hasHint: boolean;
    labelFloating: boolean;
    isTextarea: boolean;
    focusColor: string;
    focusColorDark: string;
    focusColorOutline: string;
    errorColor: string;
    errorColorDark: string;
    errorColorOutline: string;
    private timeouts;
    private controlAbos;
    private controlAbmelden?;
    private gebundenesControl?;
    /** Gesetzt, wenn eine Wertaenderung angekommen ist, auf die (noch) kein valueChanges folgte */
    private stilleAenderungOffen;
    /** touched des gebundenen Controls beim letzten Abgleich; siehe ngDoCheck */
    private touchedBekannt;
    private zerstoert;
    constructor(cdr: ChangeDetectorRef);
    private focusAreaClickListener;
    ngOnDestroy(): void;
    /**
     * `markAsTouched()`/`markAllAsTouched()` melden in Angular 16 nichts (`control.events` gibt es erst ab Angular 18).
     * Wird das Control von aussen touched, z. B. beim Klick auf "Weiter", zeigt das Feld seine Fehler wie bei Material.
     * Laeuft auch bei OnPush, sobald die Eltern geprueft werden, und vergleicht nur einen Wahrheitswert.
     */
    ngDoCheck(): void;
    ngAfterViewInit(): void;
    /**
     * Abonniert Wert und Status des FormControls von `mrd-input`. Wechselt das Control, beginnt die Anzeige von
     * Fehler, Pflichtfeld und Sperre neu.
     */
    private inputControlBinden;
    /** Wie `inputControlBinden` fuer `mrd-select` mit `mrdFormControl` oder `mrdFormArray`. */
    private selectControlBinden;
    private controlAbosBeenden;
    private fehlerLeeren;
    /**
     * Gleicht Label und Sperre auch bei Aenderungen ohne Event ab (`setValue`/`reset`/`disable` mit `emitEvent: false`).
     * Die Fehler erst danach: Der Rueckruf kommt vor der Validierung. Ohne Event wird ein unberuehrtes Feld
     * (z. B. nach `reset()`) ohne Fehler angezeigt, ein beruehrtes oder geaendertes mit den aktuellen Fehlern.
     */
    private controlBeobachtenOhneEvent;
    private stilleAenderungAbschliessen;
    /** Label oben, solange das Feld (oder bei `mrd-date-range-picker` eines der Felder) einen Wert oder den Fokus hat */
    private inputLabelAbgleichen;
    private fehlerUebernehmen;
    /** Verzoegert, weil sich der Pflichtfeld-Status waehrend der Change Detection aendern kann. */
    private pflichtfeldAnzeigen;
    get errorIconTooltip(): string;
    private inputHasRawValue;
    private get weitereInputs();
    /** Bindet die Inputs ab dem zweiten an Label und Fokus; Fehler und Pflichtfeld bleiben beim ersten. */
    private weitereInputsBinden;
    private weitererInputAktiv;
    private bereichLabelAktualisieren;
    /** Beim Wechsel von "Von" nach "Bis" kommt der Fokus erst nach dem Blur an; sofort geprueft, wuerde das Label kurz herunterspringen. */
    private bereichLabelNachBlurAktualisieren;
    private static inputHatWert;
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdFormFieldComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<MrdFormFieldComponent, "mrd-form-field", never, { "outline": { "alias": "outline"; "required": false; }; "fill": { "alias": "fill"; "required": false; }; "newFill": { "alias": "newFill"; "required": false; }; "dark": { "alias": "dark"; "required": false; }; "small": { "alias": "small"; "required": false; }; "requiredAsterisk": { "alias": "requiredAsterisk"; "required": false; }; "rounded": { "alias": "rounded"; "required": false; }; "borderRadius": { "alias": "borderRadius"; "required": false; }; "centered": { "alias": "text-centered"; "required": false; }; "textEnd": { "alias": "text-end"; "required": false; }; "fillColor": { "alias": "fillColor"; "required": false; }; "hideErrorIcon": { "alias": "hideErrorIcon"; "required": false; }; "hideHintIcon": { "alias": "hideHintIcon"; "required": false; }; "iconHint": { "alias": "iconHint"; "required": false; }; }, {}, ["input", "select", "label", "outerError", "hint", "inputs"], ["mrd-prefix", "mrd-input", "mrd-select", "mrd-label", "mrd-date-range-picker", "mrd-suffix", "mrd-error", "mrd-hint"], false, never>;
    static ngAcceptInputType_outline: unknown;
    static ngAcceptInputType_fill: unknown;
    static ngAcceptInputType_newFill: unknown;
    static ngAcceptInputType_dark: unknown;
    static ngAcceptInputType_small: unknown;
    static ngAcceptInputType_rounded: unknown;
    static ngAcceptInputType_borderRadius: string | number;
    static ngAcceptInputType_centered: unknown;
    static ngAcceptInputType_textEnd: unknown;
    static ngAcceptInputType_fillColor: string;
    static ngAcceptInputType_hideErrorIcon: unknown;
    static ngAcceptInputType_hideHintIcon: unknown;
}

declare class MrdPrefixComponent {
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdPrefixComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<MrdPrefixComponent, "mrd-prefix", never, {}, {}, never, ["*"], false, never>;
}

declare class MrdSuffixComponent {
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdSuffixComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<MrdSuffixComponent, "mrd-suffix", never, {}, {}, never, ["*"], false, never>;
}

declare class MrdDateRangePickerComponent implements AfterViewInit {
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

declare class MrdDateRangeIndicatorDirective implements AfterViewInit {
    private _elementRef;
    set startDate(value: Moment | null);
    private _startDate;
    set buttonDate(value: Day);
    private _buttonDate;
    private day;
    set hoverEndDate(value: Moment | null);
    private _hoverEndDate;
    set endDate(value: Moment | null);
    private _endDate;
    isHovering: EventEmitter<Moment>;
    constructor(_elementRef: ElementRef);
    ngAfterViewInit(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdDateRangeIndicatorDirective, never>;
    static ɵdir: i0.ɵɵDirectiveDeclaration<MrdDateRangeIndicatorDirective, "[mrdDateRangeIndicator]", never, { "startDate": { "alias": "startDate"; "required": false; }; "buttonDate": { "alias": "mrdDateRangeIndicator"; "required": false; }; "hoverEndDate": { "alias": "hoverEndDate"; "required": false; }; "endDate": { "alias": "endDate"; "required": false; }; }, { "isHovering": "isHovering"; }, never, never, false, never>;
}

declare class MrdTimepickerComponent implements AfterViewInit {
    time: string | Moment | null;
    timeChanged: EventEmitter<moment.Moment>;
    hour: number;
    minute: number;
    hours: number[];
    minutes: number[];
    constructor();
    ngAfterViewInit(): void;
    private checkDate;
    save(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdTimepickerComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<MrdTimepickerComponent, "mrd-timepicker", never, { "time": { "alias": "time"; "required": false; }; }, { "timeChanged": "timeChanged"; }, never, never, false, never>;
}

/**
 * Markiert das Zeilen-Template einer virtuellen Liste:
 * `<ng-template mrdVirtualScrollItem let-item let-i="index">...</ng-template>`
 */
declare class MrdVirtualScrollItemDirective<T = any> {
    templateRef: TemplateRef<MrdVirtualScrollItemContext<T>>;
    /** Nur fuer die Typisierung des Template-Kontexts: `[mrdVirtualScrollItem]="items"` */
    mrdVirtualScrollItem: T[] | '';
    constructor(templateRef: TemplateRef<MrdVirtualScrollItemContext<T>>);
    static ngTemplateContextGuard<T>(dir: MrdVirtualScrollItemDirective<T>, ctx: unknown): ctx is MrdVirtualScrollItemContext<T>;
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdVirtualScrollItemDirective<any>, never>;
    static ɵdir: i0.ɵɵDirectiveDeclaration<MrdVirtualScrollItemDirective<any>, "ng-template[mrdVirtualScrollItem]", never, { "mrdVirtualScrollItem": { "alias": "mrdVirtualScrollItem"; "required": false; }; }, {}, never, never, false, never>;
}

declare class MrdVirtualScrollModule {
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdVirtualScrollModule, never>;
    static ɵmod: i0.ɵɵNgModuleDeclaration<MrdVirtualScrollModule, [typeof MrdVirtualScrollComponent, typeof MrdVirtualScrollItemDirective], [typeof i2.CommonModule], [typeof MrdVirtualScrollComponent, typeof MrdVirtualScrollItemDirective]>;
    static ɵinj: i0.ɵɵInjectorDeclaration<MrdVirtualScrollModule>;
}

declare class MrdFormFieldModule {
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdFormFieldModule, never>;
    static ɵmod: i0.ɵɵNgModuleDeclaration<MrdFormFieldModule, [typeof MrdFormFieldComponent, typeof MrdInputComponent, typeof MrdSelectComponent, typeof MrdSelectOptionComponent, typeof MrdSelectCustomTriggerComponent, typeof MrdErrorComponent, typeof MrdHintComponent, typeof MrdLabelComponent, typeof MrdPrefixComponent, typeof MrdSuffixComponent, typeof MrdDatePickerToggle, typeof MrdDatepickerComponent, typeof MrdDateRangePickerComponent, typeof MrdDateRangeIndicatorDirective, typeof MrdTimepickerComponent, typeof MrdSelectOptionTemplateDirective], [typeof i2.CommonModule, typeof i17.OverlayModule, typeof MrdVirtualScrollModule, typeof MrdTooltipModule, typeof MrdChipModule, typeof MrdCheckboxModule, typeof MrdButtonModule, typeof MrdIconModule, typeof MrdDirectiveModule], [typeof MrdFormFieldComponent, typeof MrdInputComponent, typeof MrdSelectComponent, typeof MrdSelectOptionComponent, typeof MrdSelectCustomTriggerComponent, typeof MrdErrorComponent, typeof MrdHintComponent, typeof MrdLabelComponent, typeof MrdPrefixComponent, typeof MrdSuffixComponent, typeof MrdDatePickerToggle, typeof MrdDateRangePickerComponent, typeof MrdSelectOptionTemplateDirective]>;
    static ɵinj: i0.ɵɵInjectorDeclaration<MrdFormFieldModule>;
}

declare class MrdDecimalComponent {
    private cdr;
    set backgroundColor(value: string);
    get backgroundColor(): string;
    private _backgroundColor;
    set color(value: string);
    get color(): string;
    private _color;
    set textEnd(value: boolean);
    get textEnd(): boolean;
    private _textEnd;
    set centered(value: boolean);
    get centered(): boolean;
    private _centered;
    set value(value: number);
    get value(): number;
    private _value;
    set maxDigits(value: number);
    get maxDigits(): number;
    private _maxDigits;
    set minDigits(value: number);
    get minDigits(): number;
    private _minDigits;
    set tausendertrennpunkt(value: boolean);
    get tausendertrennpunkt(): boolean;
    private _tausendertrennpunkt;
    smallDigits: boolean;
    private decimalString;
    private digitsString;
    constructor(cdr: ChangeDetectorRef);
    get decimalValue(): string;
    get digitsValue(): string;
    private generateValueString;
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdDecimalComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<MrdDecimalComponent, "mrd-decimal", never, { "backgroundColor": { "alias": "backgroundColor"; "required": false; }; "color": { "alias": "color"; "required": false; }; "textEnd": { "alias": "text-end"; "required": false; }; "centered": { "alias": "text-centered"; "required": false; }; "value": { "alias": "value"; "required": false; }; "maxDigits": { "alias": "maxDigits"; "required": false; }; "minDigits": { "alias": "minDigits"; "required": false; }; "tausendertrennpunkt": { "alias": "tausendertrennpunkt"; "required": false; }; "smallDigits": { "alias": "smallDigits"; "required": false; }; }, {}, never, never, false, never>;
    static ngAcceptInputType_textEnd: unknown;
    static ngAcceptInputType_centered: unknown;
    static ngAcceptInputType_maxDigits: unknown;
    static ngAcceptInputType_minDigits: unknown;
    static ngAcceptInputType_tausendertrennpunkt: unknown;
    static ngAcceptInputType_smallDigits: unknown;
}

declare class MrdDecimalModule {
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdDecimalModule, never>;
    static ɵmod: i0.ɵɵNgModuleDeclaration<MrdDecimalModule, [typeof MrdDecimalComponent], [typeof i2.CommonModule], [typeof MrdDecimalComponent]>;
    static ɵinj: i0.ɵɵInjectorDeclaration<MrdDecimalModule>;
}

type SvgState = 'default' | 'hover' | 'active' | 'focus' | 'disabled' | 'loading' | 'error' | 'success';
type SvgStateMap = Partial<Record<SvgState, SafeHtml | string | null>>;
declare class MrdIconGroupComponent implements OnInit, OnDestroy {
    private _svgs;
    set svgs(value: SvgStateMap);
    get svgs(): SvgStateMap;
    state: SvgState;
    disabled: boolean;
    hovered: boolean;
    loading: boolean;
    size: number;
    hostElement?: HTMLElement;
    private cdr;
    private sanitizer;
    private _hovered;
    private _active;
    private _focused;
    private _loading;
    private _listeners;
    get activeSvg(): SafeHtml;
    private get effectiveState();
    ngOnInit(): void;
    ngOnDestroy(): void;
    onMouseEnter(): void;
    onMouseLeave(): void;
    onMouseDown(): void;
    onMouseUp(): void;
    onFocus(): void;
    onBlur(): void;
    private _bindToElement;
    private _unbindListeners;
    private sanitize;
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdIconGroupComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<MrdIconGroupComponent, "mrd-icon-group", never, { "svgs": { "alias": "svgs"; "required": false; }; "state": { "alias": "state"; "required": false; }; "disabled": { "alias": "disabled"; "required": false; }; "hovered": { "alias": "hovered"; "required": false; }; "loading": { "alias": "loading"; "required": false; }; "size": { "alias": "size"; "required": false; }; "hostElement": { "alias": "hostElement"; "required": false; }; }, {}, never, never, true, never>;
}

declare enum MrdToggleSwitchState {
    LEFT = "left",
    NEUTRAL = "neutral",
    RIGHT = "right"
}

/**
 * Schalter mit zwei Betriebsarten:
 * - Auswahl ueber `state`/`stateChange` (links, neutral, rechts), beide Seiten in `bgColor`
 * - An/Aus ueber `[(checked)]` oder `[mrdFormControl]`: aus = links in `bgNeutralColor`, an = rechts in `bgColor`
 * Inhalt zwischen den Tags wird als klickbare Beschriftung angezeigt.
 */
declare class MrdToggleSwitchComponent extends BaseObject implements OnInit {
    private cdr;
    MrdToggleSwitchState: typeof MrdToggleSwitchState;
    bgColor: string;
    bgNeutralColor: string;
    knobColor: string;
    knobNeutralColor: string;
    width: string;
    height: string;
    bgDisabledColor: string;
    knobDisabledColor: string;
    disabled: boolean;
    /** Schmale Schiene mit rundem Knopf in voller Hoehe; `height` ist dann der Knopf-Durchmesser */
    slim: boolean;
    /** Nur bei `slim` */
    trackHeight: string;
    /** Nur bei `slim`, z. B. `1px solid #293D4F` oder `none` */
    knobBorder: string;
    /** Position der Beschriftung (Inhalt zwischen den Tags) relativ zum Schalter */
    labelPosition: 'before' | 'after';
    /** Bild im Knopf je Zustand (URL zu jpg/png/svg/...); in der An/Aus-Betriebsart ist links aus und rechts an */
    imageLeft: string;
    imageNeutral: string;
    imageRight: string;
    set state(value: MrdToggleSwitchState);
    get state(): MrdToggleSwitchState;
    private _state;
    /** Schaltet in die An/Aus-Betriebsart; null/undefined gilt als aus */
    set checked(value: boolean);
    get checked(): boolean;
    /** Schaltet in die An/Aus-Betriebsart und uebernimmt Wert und Deaktivierung des Controls */
    set formControl(control: AccessableFormControl);
    get formControl(): AccessableFormControl;
    private _formControl;
    private formularAbo;
    private controlAbmelden?;
    stateChange: EventEmitter<MrdToggleSwitchState>;
    /** Nur bei Bedienung durch den Nutzer, nicht beim Setzen von `checked` oder des Formularwerts */
    checkedChange: EventEmitter<boolean>;
    /** An/Aus-Betriebsart: aus wird in den Neutral-Farben dargestellt statt wie eine Auswahl-Seite */
    binaer: boolean;
    private _config;
    constructor(cdr: ChangeDetectorRef);
    ngOnDestroy(): void;
    get istDeaktiviert(): boolean;
    get aktuellesBild(): string | undefined;
    ngOnInit(): void;
    toggle(event: Event, state?: MrdToggleSwitchState): void;
    private formularWertUebernehmen;
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdToggleSwitchComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<MrdToggleSwitchComponent, "mrd-toggle-switch", never, { "bgColor": { "alias": "bgColor"; "required": false; }; "bgNeutralColor": { "alias": "bgNeutralColor"; "required": false; }; "knobColor": { "alias": "knobColor"; "required": false; }; "knobNeutralColor": { "alias": "knobNeutralColor"; "required": false; }; "width": { "alias": "width"; "required": false; }; "height": { "alias": "height"; "required": false; }; "bgDisabledColor": { "alias": "bgDisabledColor"; "required": false; }; "knobDisabledColor": { "alias": "knobDisabledColor"; "required": false; }; "disabled": { "alias": "disabled"; "required": false; }; "slim": { "alias": "slim"; "required": false; }; "trackHeight": { "alias": "trackHeight"; "required": false; }; "knobBorder": { "alias": "knobBorder"; "required": false; }; "labelPosition": { "alias": "labelPosition"; "required": false; }; "imageLeft": { "alias": "imageLeft"; "required": false; }; "imageNeutral": { "alias": "imageNeutral"; "required": false; }; "imageRight": { "alias": "imageRight"; "required": false; }; "state": { "alias": "state"; "required": false; }; "checked": { "alias": "checked"; "required": false; }; "formControl": { "alias": "mrdFormControl"; "required": false; }; }, { "stateChange": "stateChange"; "checkedChange": "checkedChange"; }, never, ["*"], false, never>;
    static ngAcceptInputType_bgColor: string;
    static ngAcceptInputType_bgNeutralColor: string;
    static ngAcceptInputType_knobColor: string;
    static ngAcceptInputType_knobNeutralColor: string;
    static ngAcceptInputType_width: string | number;
    static ngAcceptInputType_height: string | number;
    static ngAcceptInputType_bgDisabledColor: string;
    static ngAcceptInputType_knobDisabledColor: string;
    static ngAcceptInputType_disabled: unknown;
    static ngAcceptInputType_slim: unknown;
    static ngAcceptInputType_trackHeight: string | number;
    static ngAcceptInputType_checked: unknown;
}

declare class MrdToggleSwitchModule {
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdToggleSwitchModule, never>;
    static ɵmod: i0.ɵɵNgModuleDeclaration<MrdToggleSwitchModule, [typeof MrdToggleSwitchComponent], [typeof i2.CommonModule], [typeof MrdToggleSwitchComponent]>;
    static ɵinj: i0.ɵɵInjectorDeclaration<MrdToggleSwitchModule>;
}

declare class MrdStepComponent {
    private cdr;
    readonly tr: TemplateRef<any>;
    _implicitContent: TemplateRef<any>;
    set label(value: string);
    get label(): string;
    private _label;
    mrdStepControl: AccessableFormControl;
    private _embeddedViewRef;
    get content(): ViewRef | null;
    /**
     * Zero based index of the step
     *
     * @memberof MrdStepComponent
     */
    set index(value: number);
    get index(): number;
    private _index;
    set active(value: boolean);
    get active(): boolean;
    private _active;
    get valid(): boolean;
    get touched(): boolean;
    private _touched;
    constructor(cdr: ChangeDetectorRef, tr: TemplateRef<any>);
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdStepComponent, never>;
    static ɵdir: i0.ɵɵDirectiveDeclaration<MrdStepComponent, "[mrdStep]", never, { "label": { "alias": "mrdStep"; "required": false; }; "mrdStepControl": { "alias": "mrdStepControl"; "required": false; }; }, {}, never, never, false, never>;
}

declare class MrdStepperComponent extends BaseObject implements AfterViewInit {
    private cdr;
    private router;
    private route;
    steps: QueryList<MrdStepComponent>;
    stepBodys: QueryList<MrdTabBodyComponent>;
    stepHeader: QueryList<ElementRef>;
    labelposition: 'top' | 'right' | 'bottom' | 'left';
    set headerHeight(value: number);
    get headerHeight(): number;
    private _headerHeight;
    set selectedIndex(value: number);
    get selectedIndex(): number;
    private _selectedIndex;
    changeStep: ObservableValue<number>;
    linear: boolean;
    selectedStepChanged: EventEmitter<MrdStepComponent>;
    selectedStepIndexChanged: EventEmitter<number>;
    activeIndex: number;
    private activeStep;
    private activeStepBody;
    constructor(cdr: ChangeDetectorRef, router: Router, route: ActivatedRoute);
    ngAfterViewInit(): void;
    activateStep(index: number): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdStepperComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<MrdStepperComponent, "mrd-stepper", never, { "labelposition": { "alias": "labelposition"; "required": false; }; "headerHeight": { "alias": "headerHeight"; "required": false; }; "selectedIndex": { "alias": "selectedIndex"; "required": false; }; "changeStep": { "alias": "changeStep"; "required": false; }; "linear": { "alias": "linear"; "required": false; }; }, { "selectedStepChanged": "selectedStepChanged"; "selectedStepIndexChanged": "selectedStepIndexChanged"; }, ["steps"], never, false, never>;
    static ngAcceptInputType_linear: unknown;
}

declare class MrdStepperModule {
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdStepperModule, never>;
    static ɵmod: i0.ɵɵNgModuleDeclaration<MrdStepperModule, [typeof MrdStepComponent, typeof MrdStepperComponent], [typeof i2.CommonModule, typeof MrdTabsModule], [typeof MrdStepComponent, typeof MrdStepperComponent]>;
    static ɵinj: i0.ɵɵInjectorDeclaration<MrdStepperModule>;
}

/**
 * Dieses Komponente stellt den Mrd-Button zur Verfügung.
 *
 * Der Button kann mittels der entsprechenden Attribute in folgenden Stilen dargestellt werden:
 * - Standard-Button (default)
 * - Icon-Button (Attributname: icon-button)
 * - Raised-Button (Attributname: raised-button)
 * - Outline-Button (Attributname: outline-button)
 * - Flat-Button (Attributname: flat-button)
 * - Fab-Button (Attributname: fab-button)
 * - MiniFab-Button (Attributname: miniFab-button)
 *
 * Weiterhin können die standard Themes (primary, accent, warn) für die Hintergrund- bzw. Textfarbe festgelegt werden (je nach Style).
 *
 * Für weitere Anpassungen siehe die Informationen der einzelnen Attribute oder die Dokumentation.
 *
 * @class MrdSButtonComponent
 * @extends {BasePushStrategyObject}
 * @implements {AfterViewInit}
 */
declare class MrdSButtonComponent extends BasePushStrategyObject implements AfterViewInit, OnDestroy {
    protected cdr: ChangeDetectorRef;
    private ngZone;
    elementRef: ElementRef<HTMLElement>;
    /**
     * Referenz auf das Text-Element des Buttons.
     *
     * @type {ElementRef<HTMLElement>}
     * @memberof MrdSButtonComponent
     */
    mrdButtonTextContent?: ElementRef<HTMLElement>;
    /**
     * Referenz auf das Touch-Area-Element des Buttons.
     *
     * @type {ElementRef<HTMLElement>}
     * @memberof MrdSButtonComponent
     */
    buttonTouchArea?: ElementRef<HTMLElement>;
    /**
     * Gibt an, welches Theme der Button hat.
     *
     * @memberof MrdSButtonComponent
     */
    theme?: MrdSButtonType;
    /**
     * Gibt an, ob der Button ein Edit-Button ist.
     *
     * @type {boolean}
     * @memberof MrdSButtonComponent
     */
    editButton: boolean;
    saveButton: boolean;
    cancelButton: boolean;
    closeIconButton: boolean;
    deleteButton: boolean;
    addButton: boolean;
    /**
     * Gibt an, ob der Button ein Toggle-Button ist.
     *
     * Toggle-Buttons sollten immer innerhalb einer Toggle-Button-Group verwendet werden.
     * Standardmäßig haben sie einen weißen Hintergrund und die Textfarbe ist schwarz, außerdem besitzen sie im selektierten Zustand einen Schatten.
     *
     * @type {boolean}
     * @memberof MrdSButtonComponent
     */
    toggle: boolean;
    /**
     * Gibt an, ob der Button, als Toggle-Button, selektiert ist.
     *
     * @type {boolean}
     * @memberof MrdSButtonComponent
     */
    toggleSelected: boolean;
    /**
     * Gibt an, ob der Button deaktiviert ist.
     *
     * @memberof MrdSButtonComponent
     */
    disabled: boolean;
    /**
     * Gibt an, ob der Button deaktiviert ist.
     *
     * @memberof MrdSButtonComponent
     */
    hovered: boolean;
    /**
     * Eine ObservableValue, die übergeben werden kann, um zu bestimmen,
     * ob der Button einen Ladebalken/Ladespinner anzeigen soll.
     *
     * @memberof MrdSButtonComponent
     */
    loading?: ObservableValue<boolean>;
    /**
     * Ein boolean, der bestimmt, ob der Button einen Ladebalken/Ladespinner anzeigen soll.
     *
     * @type {boolean}
     * @memberof MrdSButtonComponent
     */
    isLoading: boolean;
    /**
     * Eine ObservableValue, die übergeben werden kann, um den Fortschritt des Ladebalkens/Ladespinners zu bestimmen.
     *
     * @type {ObservableValue<number>}
     * @memberof MrdSButtonComponent
     */
    loadingProgress?: ObservableValue<number>;
    /**
     * Gibt an, ob der Button-Text verschwindet, wenn er zu lang ist und ausgepunktet werden würde.
     *
     * @type {boolean}
     * @memberof MrdSButtonComponent
     */
    collapse: boolean;
    private _collapseTo;
    /**
     * Gibt an, ob der Button einen Tooltip anzeigen soll.
     *
     * Der Tooltip-Text wird standardmäßig aus dem Inhalt des Buttons ohne durch [mrd-icon] gekennzeichnete Icons generiert.
     *
     * @type {boolean}
     * @memberof MrdSButtonComponent
     */
    showTooltip: boolean;
    /**
     * Der Text des Tooltips.
     *
     * @type {string}
     * @memberof MrdSButtonComponent
     */
    tooltipText?: string;
    /**
     * Gibt an, ob der Tooltip nur angezeigt werden soll, wenn der Button-Text ausgepunktet wird.
     *
     * @type {boolean}
     * @memberof MrdSButtonComponent
     */
    set tooltipIfTruncated(value: boolean);
    get tooltipIfTruncated(): boolean;
    private _tooltipIfTruncated;
    /**
     * Gibt an, ob der Tooltip nur angezeigt werden soll, wenn der Button collabiert ist.
     *
     * @type {boolean}
     * @memberof MrdSButtonComponent
     */
    tooltipIfCollapsed: boolean;
    /**
     * Gibt an, ob Icon des Buttons die volle Größe des Buttons einnehmen soll.
     *
     * @type {boolean}
     * @memberof MrdSButtonComponent
     */
    size: MrdSButtonSizeType;
    /**
     * Der Wert des Buttons als Toggle-Button.
     *
     * @type {any}
     * @memberof MrdSButtonComponent
     */
    value?: any;
    iconStateMap: SvgStateMap | undefined;
    iconEnd: boolean;
    /**
     * Die Konfiguration des Mrd-Buttons.
     *
     * @private
     * @type {MrdConfigModel}
     * @memberof MrdSButtonComponent
     */
    private _config;
    private mouseEnterListener?;
    private mouseLeaveListener?;
    private uncollapsedAppearance?;
    private buttonConfig?;
    private themeConfig?;
    private sizeConfig?;
    textColor?: string;
    hoverTextColor?: string;
    disabledTextColor?: string;
    activeTextColor?: string;
    bgColor?: string;
    hoverBgColor?: string;
    disabledBgColor?: string;
    activeBgColor?: string;
    border?: string;
    hoverBorder?: string;
    disabledBorder?: string;
    activeBorder?: string;
    progressColor?: string;
    hoverProgressColor?: string;
    disabledProgressColor?: string;
    activeProgressColor?: string;
    toggleUnselectedColor?: string;
    borderRadius?: string;
    minHeight?: string;
    fontSize?: string;
    fontFamily?: string;
    fontWeight?: string;
    diameter?: string;
    iconSize?: string;
    iconSizeNumber?: number;
    textIconGap?: string;
    padding?: string;
    isIconButton: boolean;
    isFullIcon: boolean;
    isCollapsed: boolean;
    isHovered: boolean;
    isSpecificButton: boolean;
    isTouchHovered: boolean;
    isTouchActive: boolean;
    buttonText: string;
    /** Icon eines vordefinierten Buttons per mrd-icon (Farbe folgt dem Text); nur ohne iconStateMap */
    iconDefinition?: MrdIconDefinition;
    defaultButtonText: string;
    constructor(cdr: ChangeDetectorRef, ngZone: NgZone, elementRef: ElementRef<HTMLElement>);
    ngAfterViewInit(): void;
    ngOnDestroy(): void;
    updateStyle(): void;
    /**
     * Callback, wenn sich der Collabs-Status des Buttons ändert.
     *
     * @param isCollapsed Gibt an, ob der Button kollabiert ist.
     */
    buttonCollapsed(isCollapsed: boolean): void;
    onMouseEnter(): void;
    onMouseLeave(): void;
    /**
     * Capture-Phase am Host: laeuft vor Angulars `(click)`, auch wenn direkt auf den Host geklickt wird.
     * Deaktiviert endet der Klick hier, sodass weder `(click)` noch umgebende Elemente ihn erhalten.
     */
    private readonly klickPruefen;
    /** Wie bisher: `(click)` am Host feuert, umgebende Elemente (z. B. eine klickbare Listenzeile) erhalten den Klick nicht */
    private readonly klickAbschirmen;
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdSButtonComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<MrdSButtonComponent, "mrd-s-button", never, { "theme": { "alias": "theme"; "required": false; }; "editButton": { "alias": "edit-button"; "required": false; }; "saveButton": { "alias": "save-button"; "required": false; }; "cancelButton": { "alias": "cancel-button"; "required": false; }; "closeIconButton": { "alias": "close-icon-button"; "required": false; }; "deleteButton": { "alias": "delete-button"; "required": false; }; "addButton": { "alias": "add-button"; "required": false; }; "toggle": { "alias": "toggle-button"; "required": false; }; "toggleSelected": { "alias": "selected"; "required": false; }; "disabled": { "alias": "disabled"; "required": false; }; "hovered": { "alias": "hovered"; "required": false; }; "loading": { "alias": "loading"; "required": false; }; "isLoading": { "alias": "isLoading"; "required": false; }; "loadingProgress": { "alias": "loadingProgress"; "required": false; }; "showTooltip": { "alias": "tooltip"; "required": false; }; "tooltipText": { "alias": "tooltipText"; "required": false; }; "tooltipIfTruncated": { "alias": "tooltipIfTruncated"; "required": false; }; "tooltipIfCollapsed": { "alias": "tooltipIfCollapsed"; "required": false; }; "size": { "alias": "size"; "required": false; }; "value": { "alias": "value"; "required": false; }; "iconStateMap": { "alias": "iconStateMap"; "required": false; }; "iconEnd": { "alias": "iconEnd"; "required": false; }; }, {}, never, ["mrd-icon:not([icon-end]), [mrd-icon]:not([icon-end])", ":not([mrd-icon]):not(mrd-icon)", "mrd-icon[icon-end], [mrd-icon][icon-end]"], false, never>;
    static ngAcceptInputType_editButton: unknown;
    static ngAcceptInputType_saveButton: unknown;
    static ngAcceptInputType_cancelButton: unknown;
    static ngAcceptInputType_closeIconButton: unknown;
    static ngAcceptInputType_deleteButton: unknown;
    static ngAcceptInputType_addButton: unknown;
    static ngAcceptInputType_toggle: unknown;
    static ngAcceptInputType_toggleSelected: unknown;
    static ngAcceptInputType_disabled: unknown;
    static ngAcceptInputType_hovered: unknown;
    static ngAcceptInputType_isLoading: unknown;
    static ngAcceptInputType_showTooltip: unknown;
    static ngAcceptInputType_tooltipIfTruncated: unknown;
    static ngAcceptInputType_tooltipIfCollapsed: unknown;
    static ngAcceptInputType_iconEnd: unknown;
}

declare class MrdSButtonModule {
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdSButtonModule, never>;
    static ɵmod: i0.ɵɵNgModuleDeclaration<MrdSButtonModule, [typeof MrdSButtonComponent], [typeof i2.CommonModule, typeof MrdTooltipModule, typeof MrdDirectiveModule, typeof MrdProgressBarModule, typeof MrdProgressSpinnerModule, typeof MrdIconGroupComponent, typeof MrdIconModule], [typeof MrdSButtonComponent]>;
    static ɵinj: i0.ɵɵInjectorDeclaration<MrdSButtonModule>;
}

/**
 * Zeilen-Template einer `mrd-list` mit `virtualScroll`:
 * `<ng-template mrdListItem let-item let-i="index"><mrd-list-item>...</mrd-list-item></ng-template>`
 */
declare class MrdListItemTemplateDirective<T = any> {
    templateRef: TemplateRef<MrdVirtualScrollItemContext<T>>;
    /** Nur fuer die Typisierung des Template-Kontexts: `[mrdListItem]="items"` */
    mrdListItem: T[] | '';
    constructor(templateRef: TemplateRef<MrdVirtualScrollItemContext<T>>);
    static ngTemplateContextGuard<T>(dir: MrdListItemTemplateDirective<T>, ctx: unknown): ctx is MrdVirtualScrollItemContext<T>;
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdListItemTemplateDirective<any>, never>;
    static ɵdir: i0.ɵɵDirectiveDeclaration<MrdListItemTemplateDirective<any>, "ng-template[mrdListItem]", never, { "mrdListItem": { "alias": "mrdListItem"; "required": false; }; }, {}, never, never, false, never>;
}

/**
 * Liste aus `mrd-list-item`s. Ohne `virtualScroll` werden die Eintraege normal projiziert,
 * mit `virtualScroll` kommen sie ueber `[items]` und ein `<ng-template mrdListItem>`.
 * Farben und Trennlinie werden als CSS-Variablen an die Eintraege vererbt.
 */
declare class MrdListComponent<T = any> {
    private cdr;
    itemTemplate: MrdListItemTemplateDirective<T>;
    private virtualScrollComponent;
    private virtualScrollElement;
    /** Trennlinie unter jedem Eintrag */
    divider: boolean;
    /** Eintraege sind anklickbar: Zeiger-Cursor und Hover-Farbe */
    selectable: boolean;
    virtualScroll: boolean;
    /** Nur mit `virtualScroll` */
    set items(value: T[]);
    get items(): T[];
    private _items;
    /**
     * Nur mit `virtualScroll`: dieser Eintrag (z. B. die Auswahl) bleibt oben bzw. unten sichtbar, solange er herausgescrollt ist.
     * Erkannt wird er ueber `trackBy`, ohne `trackBy` ueber die Objekt-Identitaet.
     */
    set angeheftet(value: T);
    get angeheftet(): T;
    private _angeheftet;
    /**
     * Zeilenhoehe in px; mit `virtualScroll` die feste Hoehe (Zahl oder `(item, index) => px` je Eintrag),
     * ohne `virtualScroll` die Mindesthoehe (nur als Zahl)
     */
    itemSize: MrdVirtualScrollItemSize<T>;
    /** Nur mit `virtualScroll`: zusaetzlich gerenderte Zeilen ober- und unterhalb des sichtbaren Bereichs */
    buffer: number;
    /** Nur mit `virtualScroll`: maximale Hoehe in px, bis dahin waechst die Liste mit ihrem Inhalt */
    maxHeight: number;
    set trackBy(value: TrackByFunction<T>);
    get trackBy(): TrackByFunction<T>;
    private _trackBy;
    selectedBackgroundColor: string;
    selectedTextColor: string;
    hoverColor: string;
    dividerColor: string;
    visibleRangeChange: EventEmitter<MrdVirtualScrollRange>;
    readonly config: MrdConfigModel;
    /** Wo der angeheftete Eintrag gerade eingeblendet ist; `null`, solange er in der Liste sichtbar ist */
    anheftPosition: 'oben' | 'unten' | null;
    anheftIndex: number;
    scrollbarBreite: number;
    private sichtbarerBereich;
    constructor(cdr: ChangeDetectorRef);
    get mindestZeilenhoehe(): number;
    get anheftHoehe(): number;
    sichtbarerBereichGeaendert(bereich: MrdVirtualScrollRange): void;
    /** Nur mit `virtualScroll` wirksam */
    scrollToIndex(index: number, position?: MrdVirtualScrollPosition, behavior?: ScrollBehavior): void;
    /** Nur mit `virtualScroll` wirksam */
    checkViewportSize(): void;
    private anheftIndexBerechnen;
    private anheftPositionBerechnen;
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdListComponent<any>, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<MrdListComponent<any>, "mrd-list", never, { "divider": { "alias": "divider"; "required": false; }; "selectable": { "alias": "selectable"; "required": false; }; "virtualScroll": { "alias": "virtualScroll"; "required": false; }; "items": { "alias": "items"; "required": false; }; "angeheftet": { "alias": "angeheftet"; "required": false; }; "itemSize": { "alias": "itemSize"; "required": false; }; "buffer": { "alias": "buffer"; "required": false; }; "maxHeight": { "alias": "maxHeight"; "required": false; }; "trackBy": { "alias": "trackBy"; "required": false; }; "selectedBackgroundColor": { "alias": "selectedBackgroundColor"; "required": false; }; "selectedTextColor": { "alias": "selectedTextColor"; "required": false; }; "hoverColor": { "alias": "hoverColor"; "required": false; }; "dividerColor": { "alias": "dividerColor"; "required": false; }; }, { "visibleRangeChange": "visibleRangeChange"; }, ["itemTemplate"], ["*"], false, never>;
    static ngAcceptInputType_divider: unknown;
    static ngAcceptInputType_selectable: unknown;
    static ngAcceptInputType_virtualScroll: unknown;
    static ngAcceptInputType_itemSize: MrdVirtualScrollItemSize | string;
    static ngAcceptInputType_buffer: unknown;
    static ngAcceptInputType_maxHeight: unknown;
    static ngAcceptInputType_selectedBackgroundColor: string;
    static ngAcceptInputType_selectedTextColor: string;
    static ngAcceptInputType_hoverColor: string;
    static ngAcceptInputType_dividerColor: string;
}

declare class MrdListItemComponent {
    selected: boolean;
    disabled: boolean;
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdListItemComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<MrdListItemComponent, "mrd-list-item", never, { "selected": { "alias": "selected"; "required": false; }; "disabled": { "alias": "disabled"; "required": false; }; }, {}, never, ["*"], false, never>;
    static ngAcceptInputType_selected: unknown;
    static ngAcceptInputType_disabled: unknown;
}

declare class MrdListModule {
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdListModule, never>;
    static ɵmod: i0.ɵɵNgModuleDeclaration<MrdListModule, [typeof MrdListComponent, typeof MrdListItemComponent, typeof MrdListItemTemplateDirective], [typeof i2.CommonModule, typeof MrdVirtualScrollModule], [typeof MrdListComponent, typeof MrdListItemComponent, typeof MrdListItemTemplateDirective]>;
    static ɵinj: i0.ɵɵInjectorDeclaration<MrdListModule>;
}

/**
 * Kopf- oder Fusszeile mit fester Hoehe. Die Farbe kommt aus `color`/`textColor`,
 * sonst aus den Attributen `green`, `grey` oder `blue`, sonst aus der Config.
 */
declare class MrdToolbarComponent {
    /** Hintergrundfarbe; hat Vorrang vor `green`, `grey` und `blue` */
    color: string;
    textColor: string;
    green: boolean;
    grey: boolean;
    blue: boolean;
    height: string;
    padding: string;
    fontSize: string;
    readonly config: MrdConfigModel;
    get hintergrundfarbe(): string;
    get textfarbe(): string;
    private get thema();
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdToolbarComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<MrdToolbarComponent, "mrd-toolbar", never, { "color": { "alias": "color"; "required": false; }; "textColor": { "alias": "textColor"; "required": false; }; "green": { "alias": "green"; "required": false; }; "grey": { "alias": "grey"; "required": false; }; "blue": { "alias": "blue"; "required": false; }; "height": { "alias": "height"; "required": false; }; "padding": { "alias": "padding"; "required": false; }; "fontSize": { "alias": "fontSize"; "required": false; }; }, {}, never, ["*"], false, never>;
    static ngAcceptInputType_color: string;
    static ngAcceptInputType_textColor: string;
    static ngAcceptInputType_green: unknown;
    static ngAcceptInputType_grey: unknown;
    static ngAcceptInputType_blue: unknown;
    static ngAcceptInputType_height: string | number;
    static ngAcceptInputType_fontSize: string | number;
}

declare class MrdToolbarModule {
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdToolbarModule, never>;
    static ɵmod: i0.ɵɵNgModuleDeclaration<MrdToolbarModule, [typeof MrdToolbarComponent], [typeof i2.CommonModule], [typeof MrdToolbarComponent]>;
    static ɵinj: i0.ɵɵInjectorDeclaration<MrdToolbarModule>;
}

/**
 * Seitenlayout aus `mrd-sidenav` (links) und `mrd-sidenav-content`.
 * Unterhalb von `breakpoint` ist die Ansicht mobil: die Sidenav nimmt die volle Breite ein und verdeckt den Inhalt, solange sie geoeffnet ist.
 */
declare class MrdSidenavContainerComponent implements AfterContentInit, OnDestroy {
    private cdr;
    private sidenav;
    private content;
    /** Fensterbreite in px, ab der die Desktop-Ansicht gilt (Standard wie Tailwind `lg`) */
    set breakpoint(value: number);
    get breakpoint(): number;
    private _breakpoint;
    /** Wird beim Start und bei jedem Wechsel zwischen mobiler und Desktop-Ansicht ausgegeben */
    mobileChange: EventEmitter<boolean>;
    mobile: boolean;
    private initialisiert;
    private mediaQuery;
    private sidenavSubscription;
    private readonly mediaQueryListener;
    constructor(cdr: ChangeDetectorRef);
    ngAfterContentInit(): void;
    ngOnDestroy(): void;
    private mediaQueryEinrichten;
    private mediaQueryEntfernen;
    private mobilSetzen;
    private zustandAnwenden;
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdSidenavContainerComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<MrdSidenavContainerComponent, "mrd-sidenav-container", never, { "breakpoint": { "alias": "breakpoint"; "required": false; }; }, { "mobileChange": "mobileChange"; }, ["sidenav", "content"], ["mrd-sidenav", "mrd-sidenav-content"], false, never>;
    static ngAcceptInputType_breakpoint: unknown;
}

declare class MrdSidenavComponent implements OnDestroy {
    private elementRef;
    private renderer;
    set opened(value: boolean);
    get opened(): boolean;
    private _opened;
    /** Beim Wechsel von mobil auf Desktop automatisch oeffnen, damit die Navigation dort nicht verschwunden bleibt */
    autoOpen: boolean;
    width: string;
    maxWidth: string;
    /** Rahmen rechts, nur in der Desktop-Ansicht */
    borderWidth: string;
    borderColor: string;
    openedChange: EventEmitter<boolean>;
    /** Informiert den Container ueber Oeffnen und Schliessen */
    readonly zustandGeaendert: Subject<void>;
    readonly config: MrdConfigModel;
    private mobil;
    constructor(elementRef: ElementRef<HTMLElement>, renderer: Renderer2);
    ngOnDestroy(): void;
    open(): void;
    close(): void;
    toggle(): void;
    /** Wird vom Container gesetzt */
    mobilSetzen(mobil: boolean): void;
    private geoeffnetSetzen;
    private klassenAktualisieren;
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdSidenavComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<MrdSidenavComponent, "mrd-sidenav", never, { "opened": { "alias": "opened"; "required": false; }; "autoOpen": { "alias": "autoOpen"; "required": false; }; "width": { "alias": "width"; "required": false; }; "maxWidth": { "alias": "maxWidth"; "required": false; }; "borderWidth": { "alias": "borderWidth"; "required": false; }; "borderColor": { "alias": "borderColor"; "required": false; }; }, { "openedChange": "openedChange"; }, never, ["*"], false, never>;
    static ngAcceptInputType_opened: unknown;
    static ngAcceptInputType_autoOpen: unknown;
    static ngAcceptInputType_width: string | number;
    static ngAcceptInputType_maxWidth: string | number;
    static ngAcceptInputType_borderWidth: string | number;
    static ngAcceptInputType_borderColor: string;
}

declare class MrdSidenavContentComponent {
    private elementRef;
    private renderer;
    constructor(elementRef: ElementRef<HTMLElement>, renderer: Renderer2);
    /** Wird vom Container gesetzt: in der mobilen Ansicht verdeckt die geoeffnete Sidenav den Inhalt */
    verborgenSetzen(verborgen: boolean): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdSidenavContentComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<MrdSidenavContentComponent, "mrd-sidenav-content", never, {}, {}, never, ["*"], false, never>;
}

declare class MrdSidenavModule {
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdSidenavModule, never>;
    static ɵmod: i0.ɵɵNgModuleDeclaration<MrdSidenavModule, [typeof MrdSidenavContainerComponent, typeof MrdSidenavComponent, typeof MrdSidenavContentComponent], [typeof i2.CommonModule], [typeof MrdSidenavContainerComponent, typeof MrdSidenavComponent, typeof MrdSidenavContentComponent]>;
    static ɵinj: i0.ɵɵInjectorDeclaration<MrdSidenavModule>;
}

/**
 * Nimmt eine Zahl (auch als Attribut-String) oder eine Funktion; ungueltige Werte ergeben null (= Standard aus der Config).
 * Nicht generisch, weil Angular keine generischen Input-Transforms erlaubt (NG1010).
 */
declare function itemSizeAttribute(value: MrdVirtualScrollItemSize | string): MrdVirtualScrollItemSize;

interface MrdIconsConfig {
    /** Namensraum fuer `icons` und `literals`; ohne Angabe der Standard-Namensraum (`svgIcon="name"`) */
    namespace?: string;
    /** Wird jedem Namen aus `icons` und `literals` vorangestellt, z. B. `'mrd_'` fuer bestehende Templates */
    prefix?: string;
    /** Basis-URL der SVG-Dateien, z. B. `'assets/icons/'` */
    basePath?: string;
    /** SVG-Dateien (per HTTP geladen): als Liste ist der Name der Dateiname ohne `.svg`, sonst `{name: 'datei.svg'}` */
    icons?: string[] | Record<string, string>;
    /** SVG-Markup ohne HTTP, `{name: '<svg ...>...</svg>'}`; nur Markup aus dem eigenen Code (wird nicht bereinigt) */
    literals?: Record<string, string>;
    /**
     * Eigene Symbole im 64x64-Raster fuer `<mrd-icon icon="name" outline>` und `svgIcon="mrd:name"`;
     * mit `{svg, pur}` zusaetzlich eine groessere Variante fuer die Darstellung ohne Rahmen;
     * sie gelten global, `namespace` und `prefix` wirken hier nicht
     */
    symbols?: Record<string, string | MrdIconSymbolDefinition>;
}
/**
 * Registriert Icons fuer `mrd-icon`, im AppModule oder einem Lazy-Modul:
 * `providers: [provideMrdIcons({prefix: 'mrd_', basePath: 'assets/icons/', icons: ['favorite', 'plant']})]`
 * Fuer Datei-Icons muss der Host `HttpClient` bereitstellen.
 */
declare function provideMrdIcons(...configs: MrdIconsConfig[]): EnvironmentProviders;
/**
 * Lädt die Icon-Symbole beim Start der Anwendung aus der Datenbank (Endpunkt `alg/icons` des AllgemeinService),
 * nur im AppModule: `providers: [provideMrdIconDatenbank()]`.
 * Der Start wartet höchstens `zeitlimitMs` darauf, sonst werden die Icons nachträglich ausgetauscht.
 * Ohne diesen Provider werden keine Symbole aus der Datenbank geladen, es gelten nur die mitgelieferten Icons.
 * Bis die Symbole da sind und wenn der Server nicht erreichbar ist, gelten die mitgelieferten Icons.
 * Voraussetzung: Der Host stellt `HttpClient` bereit (`HttpClientModule`).
 */
declare function provideMrdIconDatenbank(config?: Partial<MrdIconDatenbankConfig>): EnvironmentProviders;

/** Wie `colorAttribute`, erlaubt zusaetzlich `currentColor`, `transparent` und `none` */
declare function iconColorAttribute(value: string): string;

/** Was ein Panel vom umgebenden Akkordeon braucht; als Token, damit Panel und Akkordeon sich nicht gegenseitig importieren */
interface MrdAccordionBase {
    registrieren(panel: MrdAccordionPanel): void;
    abmelden(panel: MrdAccordionPanel): void;
    panelGeoeffnet(panel: MrdAccordionPanel): void;
}
interface MrdAccordionPanel {
    readonly expanded: boolean;
    open(): void;
    close(): void;
}
declare const MRD_ACCORDION: InjectionToken<MrdAccordionBase>;
type MrdExpansionTogglePosition = 'before' | 'after';

/**
 * Fasst mehrere `mrd-expansion-panel` zusammen. Ohne `multi` ist immer hoechstens ein Panel geoeffnet.
 */
declare class MrdAccordionComponent implements MrdAccordionBase {
    /** Mehrere Panels duerfen gleichzeitig geoeffnet sein */
    multi: boolean;
    private readonly panels;
    registrieren(panel: MrdAccordionPanel): void;
    abmelden(panel: MrdAccordionPanel): void;
    panelGeoeffnet(panel: MrdAccordionPanel): void;
    /** Nur mit `multi`, sonst bliebe ohnehin nur das letzte Panel offen */
    openAll(): void;
    closeAll(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdAccordionComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<MrdAccordionComponent, "mrd-accordion", never, { "multi": { "alias": "multi"; "required": false; }; }, {}, never, ["*"], false, never>;
    static ngAcceptInputType_multi: unknown;
}

/**
 * Inhalt eines Panels, der erst beim ersten Aufklappen erzeugt wird (danach bleibt er bestehen):
 * `<ng-template mrdExpansionPanelContent>...</ng-template>`
 */
declare class MrdExpansionPanelContentDirective {
    templateRef: TemplateRef<unknown>;
    constructor(templateRef: TemplateRef<unknown>);
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdExpansionPanelContentDirective, never>;
    static ɵdir: i0.ɵɵDirectiveDeclaration<MrdExpansionPanelContentDirective, "ng-template[mrdExpansionPanelContent]", never, {}, {}, never, never, false, never>;
}

/**
 * Aufklappbarer Bereich mit `mrd-expansion-panel-header` als Kopf. Einzeln nutzbar oder innerhalb von `mrd-accordion`.
 * Inhalt als `ng-content` (sofort erzeugt) oder als `<ng-template mrdExpansionPanelContent>` (erst beim ersten Aufklappen).
 */
declare class MrdExpansionPanelComponent implements MrdAccordionPanel, OnDestroy {
    private cdr;
    private accordion;
    set expanded(value: boolean);
    get expanded(): boolean;
    private _expanded;
    set disabled(value: boolean);
    get disabled(): boolean;
    private _disabled;
    hideToggle: boolean;
    togglePosition: MrdExpansionTogglePosition;
    headerHeight: string;
    headerPadding: string;
    headerBackground: string;
    headerColor: string;
    background: string;
    /** Nur bei Bedienung ueber den Kopf oder open()/close()/toggle(), nicht beim Setzen von `expanded` */
    expandedChange: EventEmitter<boolean>;
    opened: EventEmitter<void>;
    closed: EventEmitter<void>;
    lazyInhalt: MrdExpansionPanelContentDirective;
    /** Informiert den Kopf (OnPush) ueber Aenderungen */
    readonly zustandGeaendert: Subject<void>;
    readonly config: MrdConfigModel;
    readonly id: string;
    /** Lazy-Inhalt bleibt nach dem ersten Aufklappen erhalten, damit Zustand (z. B. Formulare) nicht verloren geht */
    inhaltErzeugt: boolean;
    constructor(cdr: ChangeDetectorRef, accordion: MrdAccordionBase);
    ngOnDestroy(): void;
    open(): void;
    close(): void;
    toggle(): void;
    get headerId(): string;
    get inhaltId(): string;
    private geoeffnetSetzen;
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdExpansionPanelComponent, [null, { optional: true; }]>;
    static ɵcmp: i0.ɵɵComponentDeclaration<MrdExpansionPanelComponent, "mrd-expansion-panel", never, { "expanded": { "alias": "expanded"; "required": false; }; "disabled": { "alias": "disabled"; "required": false; }; "hideToggle": { "alias": "hideToggle"; "required": false; }; "togglePosition": { "alias": "togglePosition"; "required": false; }; "headerHeight": { "alias": "headerHeight"; "required": false; }; "headerPadding": { "alias": "headerPadding"; "required": false; }; "headerBackground": { "alias": "headerBackground"; "required": false; }; "headerColor": { "alias": "headerColor"; "required": false; }; "background": { "alias": "background"; "required": false; }; }, { "expandedChange": "expandedChange"; "opened": "opened"; "closed": "closed"; }, ["lazyInhalt"], ["mrd-expansion-panel-header", "*"], false, never>;
    static ngAcceptInputType_expanded: unknown;
    static ngAcceptInputType_disabled: unknown;
    static ngAcceptInputType_hideToggle: unknown;
    static ngAcceptInputType_headerHeight: string | number;
    static ngAcceptInputType_headerBackground: string;
    static ngAcceptInputType_headerColor: string;
    static ngAcceptInputType_background: string;
}

/** Kopf eines `mrd-expansion-panel`; Klick, Enter und Leertaste klappen das Panel auf und zu */
declare class MrdExpansionPanelHeaderComponent implements OnDestroy {
    panel: MrdExpansionPanelComponent;
    private readonly abo;
    constructor(panel: MrdExpansionPanelComponent, cdr: ChangeDetectorRef);
    ngOnDestroy(): void;
    umschalten(): void;
    tasteGedrueckt(event: KeyboardEvent): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdExpansionPanelHeaderComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<MrdExpansionPanelHeaderComponent, "mrd-expansion-panel-header", never, {}, {}, never, ["*"], false, never>;
}

declare class MrdExpansionModule {
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdExpansionModule, never>;
    static ɵmod: i0.ɵɵNgModuleDeclaration<MrdExpansionModule, [typeof MrdAccordionComponent, typeof MrdExpansionPanelComponent, typeof MrdExpansionPanelHeaderComponent, typeof MrdExpansionPanelContentDirective], [typeof i2.CommonModule], [typeof MrdAccordionComponent, typeof MrdExpansionPanelComponent, typeof MrdExpansionPanelHeaderComponent, typeof MrdExpansionPanelContentDirective]>;
    static ɵinj: i0.ɵɵInjectorDeclaration<MrdExpansionModule>;
}

type MrdSortDirection = 'asc' | 'desc' | '';
interface MrdSortierung {
    /** Id der Spalte (Wert von `mrd-sort-header`) */
    active: string;
    direction: MrdSortDirection;
}
type MrdSortArrowPosition = 'before' | 'after';

/**
 * Haelt die Sortierung fuer alle `mrd-sort-header` darunter (Tabellenkopf, Div-Zeile o. Ae.).
 * Der Zustand kommt von aussen (`[mrdSort]`), z. B. aus einem Cookie; `mrdSortChange` meldet nur Klicks.
 *
 * `<tr [mrdSort]="sortierung" (mrdSortChange)="sortieren($event)"><th mrd-sort-header="datum">Datum</th></tr>`
 */
declare class MrdSortDirective implements OnDestroy {
    /** Ohne Wert (`mrdSort` als reines Attribut) ist nichts sortiert */
    set sortierung(value: MrdSortierung | '' | null);
    /** Richtung beim ersten Klick auf eine Spalte; je Spalte ueber `start` am Header ueberschreibbar */
    start: Exclude<MrdSortDirection, ''>;
    /** Dritter Klick hebt die Sortierung auf; ohne bleibt es beim Wechsel zwischen auf- und absteigend */
    clear: boolean;
    set disabled(value: boolean);
    get disabled(): boolean;
    private _disabled;
    readonly mrdSortChange: EventEmitter<MrdSortierung>;
    active: string;
    direction: MrdSortDirection;
    /** Informiert die Header (OnPush) ueber Aenderungen */
    readonly zustandGeaendert: Subject<void>;
    ngOnDestroy(): void;
    /** Wird vom Header beim Klick aufgerufen */
    sortieren(id: string, start?: Exclude<MrdSortDirection, ''>): void;
    private naechsteRichtung;
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdSortDirective, never>;
    static ɵdir: i0.ɵɵDirectiveDeclaration<MrdSortDirective, "[mrdSort]", ["mrdSort"], { "sortierung": { "alias": "mrdSort"; "required": false; }; "start": { "alias": "mrdSortStart"; "required": false; }; "clear": { "alias": "mrdSortClear"; "required": false; }; "disabled": { "alias": "mrdSortDisabled"; "required": false; }; }, { "mrdSortChange": "mrdSortChange"; }, never, never, false, never>;
    static ngAcceptInputType_clear: unknown;
    static ngAcceptInputType_disabled: unknown;
}

/**
 * Sortierbarer Spaltenkopf innerhalb von `[mrdSort]`; funktioniert auf `th` wie auf beliebigen Elementen.
 * Der Pfeil uebernimmt die Textfarbe; bei inaktiver Spalte erscheint er nur beim Hovern.
 */
declare class MrdSortHeaderComponent implements OnDestroy {
    private sort;
    id: string;
    /** Richtung beim ersten Klick, abweichend von `mrdSortStart` (z. B. Datum zuerst absteigend) */
    start: Exclude<MrdSortDirection, ''>;
    disabled: boolean;
    /** `before` fuer rechtsbuendige Spalten, damit der Text buendig bleibt */
    arrowPosition: MrdSortArrowPosition;
    arrowSize: string;
    readonly config: MrdConfigModel;
    private readonly abo;
    constructor(sort: MrdSortDirective, cdr: ChangeDetectorRef);
    ngOnDestroy(): void;
    get aktiv(): boolean;
    get absteigend(): boolean;
    get gesperrt(): boolean;
    get ariaSort(): string;
    sortieren(): void;
    tasteGedrueckt(event: KeyboardEvent): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdSortHeaderComponent, [{ optional: true; }, null]>;
    static ɵcmp: i0.ɵɵComponentDeclaration<MrdSortHeaderComponent, "[mrd-sort-header]", never, { "id": { "alias": "mrd-sort-header"; "required": true; }; "start": { "alias": "start"; "required": false; }; "disabled": { "alias": "disabled"; "required": false; }; "arrowPosition": { "alias": "arrowPosition"; "required": false; }; "arrowSize": { "alias": "arrowSize"; "required": false; }; }, {}, never, ["*"], false, never>;
    static ngAcceptInputType_disabled: unknown;
    static ngAcceptInputType_arrowSize: string | number;
}

declare class MrdSortModule {
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdSortModule, never>;
    static ɵmod: i0.ɵɵNgModuleDeclaration<MrdSortModule, [typeof MrdSortDirective, typeof MrdSortHeaderComponent], [typeof i2.CommonModule], [typeof MrdSortDirective, typeof MrdSortHeaderComponent]>;
    static ɵinj: i0.ɵɵInjectorDeclaration<MrdSortModule>;
}

/** `after`: Menue beginnt an der linken Kante des Triggers und waechst nach rechts; `before`: buendig an der rechten Kante */
type MrdMenuPositionX = 'before' | 'after';
/** `below`: unter dem Trigger; `above`: darueber. Reicht der Platz nicht, wird auf die Gegenseite ausgewichen. */
type MrdMenuPositionY = 'above' | 'below';
/** Anlass, aus dem das Menue sich schliessen moechte */
type MrdMenuSchliessGrund = 'eintrag' | 'escape' | 'tab';
/** Was ein Eintrag vom umgebenden Menue braucht; als Token, damit Menue und Eintrag sich nicht gegenseitig importieren */
interface MrdMenuElternteil {
    eintragGewaehlt(): void;
}
declare const MRD_MENU: InjectionToken<MrdMenuElternteil>;

/**
 * Eintrag in einem `mrd-menu`, am besten auf einem `button`. Ein Klick schliesst das Menue.
 * Das Icon steht vor dem Text: `icon` fuer Symbole der IconFactory, `svgIcon` fuer registrierte Icons.
 */
declare class MrdMenuItemComponent {
    private elementRef;
    private menu;
    icon: MrdIconSymbol;
    svgIcon: string;
    disabled: boolean;
    readonly istButton: boolean;
    constructor(elementRef: ElementRef<HTMLElement>, menu: MrdMenuElternteil);
    geklickt(): void;
    fokussieren(): void;
    hatFokus(): boolean;
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdMenuItemComponent, [null, { optional: true; }]>;
    static ɵcmp: i0.ɵɵComponentDeclaration<MrdMenuItemComponent, "[mrd-menu-item]", never, { "icon": { "alias": "icon"; "required": false; }; "svgIcon": { "alias": "svgIcon"; "required": false; }; "disabled": { "alias": "disabled"; "required": false; }; }, {}, never, ["*"], false, never>;
    static ngAcceptInputType_disabled: unknown;
}

/**
 * Aufklappmenue, das ueber `[mrdMenuTriggerFor]` geoeffnet wird. Der Inhalt erscheint erst beim Oeffnen im Overlay.
 *
 * `<mrd-s-button [mrdMenuTriggerFor]="menu">...</mrd-s-button>`
 * `<mrd-menu #menu="mrdMenu"><button mrd-menu-item icon="download">Exportieren</button></mrd-menu>`
 */
declare class MrdMenuComponent implements MrdMenuElternteil, OnDestroy {
    panelTemplate: TemplateRef<unknown>;
    eintraege: QueryList<MrdMenuItemComponent>;
    xPosition: MrdMenuPositionX;
    yPosition: MrdMenuPositionY;
    /** Zusaetzliche CSS-Klasse(n) am Panel, z. B. fuer eine Mindestbreite */
    panelClass: string;
    readonly opened: EventEmitter<void>;
    readonly closed: EventEmitter<void>;
    /** Der Trigger entscheidet ueber das Schliessen, weil ihm das Overlay gehoert */
    readonly schliessenAngefordert: Subject<MrdMenuSchliessGrund>;
    ngOnDestroy(): void;
    eintragGewaehlt(): void;
    fokusErsterEintrag(): void;
    tasteGedrueckt(event: KeyboardEvent): void;
    private aktiveEintraege;
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdMenuComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<MrdMenuComponent, "mrd-menu", ["mrdMenu"], { "xPosition": { "alias": "xPosition"; "required": false; }; "yPosition": { "alias": "yPosition"; "required": false; }; "panelClass": { "alias": "panelClass"; "required": false; }; }, { "opened": "opened"; "closed": "closed"; }, ["eintraege"], ["*"], false, never>;
}

/** Trennlinie zwischen Gruppen von Menueeintraegen */
declare class MrdMenuDividerComponent {
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdMenuDividerComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<MrdMenuDividerComponent, "mrd-menu-divider", never, {}, {}, never, never, false, never>;
}

/**
 * Oeffnet ein `mrd-menu` beim Klick auf das Element (auch auf `mrd-s-button`) in einem Overlay.
 * Geschlossen wird per Eintrag, Klick daneben, Escape oder Tab; danach geht der Fokus zurueck an den Trigger.
 */
declare class MrdMenuTriggerDirective implements OnDestroy {
    private overlay;
    private elementRef;
    private viewContainerRef;
    menu: MrdMenuComponent;
    /** Sperrt das Oeffnen; ein deaktivierter Button als Trigger (auch der innere eines `mrd-s-button`) sperrt automatisch */
    disabled: boolean;
    readonly menuOpened: EventEmitter<void>;
    readonly menuClosed: EventEmitter<void>;
    private overlayRef;
    private abos;
    constructor(overlay: Overlay, elementRef: ElementRef<HTMLElement>, viewContainerRef: ViewContainerRef);
    ngOnDestroy(): void;
    get offen(): boolean;
    toggle(): void;
    get gesperrt(): boolean;
    open(): void;
    close(): void;
    /** Bei Komponenten wie `mrd-s-button` ist der Host selbst nicht fokussierbar, sondern der Button darin */
    private fokusZurueck;
    private positionen;
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdMenuTriggerDirective, never>;
    static ɵdir: i0.ɵɵDirectiveDeclaration<MrdMenuTriggerDirective, "[mrdMenuTriggerFor]", ["mrdMenuTrigger"], { "menu": { "alias": "mrdMenuTriggerFor"; "required": true; }; "disabled": { "alias": "mrdMenuTriggerDisabled"; "required": false; }; }, { "menuOpened": "menuOpened"; "menuClosed": "menuClosed"; }, never, never, false, never>;
    static ngAcceptInputType_disabled: unknown;
}

declare class MrdMenuModule {
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdMenuModule, never>;
    static ɵmod: i0.ɵɵNgModuleDeclaration<MrdMenuModule, [typeof MrdMenuComponent, typeof MrdMenuItemComponent, typeof MrdMenuDividerComponent, typeof MrdMenuTriggerDirective], [typeof i2.CommonModule, typeof i17.OverlayModule, typeof MrdIconModule], [typeof MrdMenuComponent, typeof MrdMenuItemComponent, typeof MrdMenuDividerComponent, typeof MrdMenuTriggerDirective]>;
    static ɵinj: i0.ɵɵInjectorDeclaration<MrdMenuModule>;
}

/**
 * Tabelle auf Basis der CDK-Tabelle, als natives `<table mrd-table>` oder als Element `<mrd-table>`.
 * `dataSource` nimmt ein Array, ein Observable oder eine `MrdTableDataSource`; sortiert wird mit `mrdSort` + `mrd-sort-header`.
 *
 * `<table mrd-table [dataSource]="daten" mrdSort><ng-container mrdColumnDef="name">
 *   <th mrd-header-cell *mrdHeaderCellDef mrd-sort-header="name">Name</th><td mrd-cell *mrdCellDef="let zeile">{{zeile.name}}</td>
 * </ng-container><tr mrd-header-row *mrdHeaderRowDef="spalten; sticky: true"></tr><tr mrd-row *mrdRowDef="let zeile; columns: spalten"></tr></table>`
 */
declare class MrdTableComponent<T> extends CdkTable<T> {
    protected stickyCssClass: string;
    protected needsPositionStickyOnElement: boolean;
    /** Vertikale Linien zwischen allen Spalten; einzelne Linien ueber `trennlinieVor`/`trennlinieNach` an `mrdColumnDef` */
    spaltenTrennlinien: boolean;
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdTableComponent<any>, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<MrdTableComponent<any>, "mrd-table, table[mrd-table]", ["mrdTable"], { "spaltenTrennlinien": { "alias": "spaltenTrennlinien"; "required": false; }; }, {}, never, ["caption", "colgroup, col"], false, never>;
    static ngAcceptInputType_spaltenTrennlinien: unknown;
}

/** Kopfzeile, gerendert aus `*mrdHeaderRowDef` */
declare class MrdHeaderRowComponent extends CdkHeaderRow {
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdHeaderRowComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<MrdHeaderRowComponent, "mrd-header-row, tr[mrd-header-row]", ["mrdHeaderRow"], {}, {}, never, never, false, never>;
}
/** Fusszeile, gerendert aus `*mrdFooterRowDef` */
declare class MrdFooterRowComponent extends CdkFooterRow {
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdFooterRowComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<MrdFooterRowComponent, "mrd-footer-row, tr[mrd-footer-row]", ["mrdFooterRow"], {}, {}, never, never, false, never>;
}
/** Datenzeile, gerendert aus `*mrdRowDef` */
declare class MrdRowComponent extends CdkRow {
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdRowComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<MrdRowComponent, "mrd-row, tr[mrd-row]", ["mrdRow"], {}, {}, never, never, false, never>;
}

/** Template der Datenzelle einer Spalte: `<td mrd-cell *mrdCellDef="let zeile">` */
declare class MrdCellDefDirective extends CdkCellDef {
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdCellDefDirective, never>;
    static ɵdir: i0.ɵɵDirectiveDeclaration<MrdCellDefDirective, "[mrdCellDef]", never, {}, {}, never, never, false, never>;
}
/** Template der Kopfzelle einer Spalte: `<th mrd-header-cell *mrdHeaderCellDef>` */
declare class MrdHeaderCellDefDirective extends CdkHeaderCellDef {
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdHeaderCellDefDirective, never>;
    static ɵdir: i0.ɵɵDirectiveDeclaration<MrdHeaderCellDefDirective, "[mrdHeaderCellDef]", never, {}, {}, never, never, false, never>;
}
/** Template der Fusszelle einer Spalte: `<td mrd-footer-cell *mrdFooterCellDef>` */
declare class MrdFooterCellDefDirective extends CdkFooterCellDef {
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdFooterCellDefDirective, never>;
    static ɵdir: i0.ɵɵDirectiveDeclaration<MrdFooterCellDefDirective, "[mrdFooterCellDef]", never, {}, {}, never, never, false, never>;
}
/**
 * Spalte der Tabelle; die Zellen bekommen die Klassen `cdk-column-<name>` und `mrd-column-<name>`.
 * `sticky`/`stickyEnd` heften die Spalte beim horizontalen Scrollen an, `trennlinieVor`/`trennlinieNach` ziehen eine vertikale Linie.
 */
declare class MrdColumnDefDirective extends CdkColumnDef {
    get name(): string;
    set name(name: string);
    /** Vertikale Linie vor bzw. nach der Spalte, durch Kopf, Daten und Fuss (z. B. zwischen Spaltengruppen) */
    trennlinieVor: boolean;
    trennlinieNach: boolean;
    protected _updateColumnCssClassName(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdColumnDefDirective, never>;
    static ɵdir: i0.ɵɵDirectiveDeclaration<MrdColumnDefDirective, "[mrdColumnDef]", never, { "name": { "alias": "mrdColumnDef"; "required": false; }; "trennlinieVor": { "alias": "trennlinieVor"; "required": false; }; "trennlinieNach": { "alias": "trennlinieNach"; "required": false; }; }, {}, never, never, false, never>;
    static ngAcceptInputType_trennlinieVor: unknown;
    static ngAcceptInputType_trennlinieNach: unknown;
}
declare class MrdHeaderCellDirective extends CdkHeaderCell {
    readonly spalte: MrdColumnDefDirective;
    constructor(spalte: MrdColumnDefDirective, elementRef: ElementRef<HTMLElement>);
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdHeaderCellDirective, never>;
    static ɵdir: i0.ɵɵDirectiveDeclaration<MrdHeaderCellDirective, "mrd-header-cell, th[mrd-header-cell]", never, {}, {}, never, never, false, never>;
}
declare class MrdCellDirective extends CdkCell {
    readonly spalte: MrdColumnDefDirective;
    constructor(spalte: MrdColumnDefDirective, elementRef: ElementRef<HTMLElement>);
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdCellDirective, never>;
    static ɵdir: i0.ɵɵDirectiveDeclaration<MrdCellDirective, "mrd-cell, td[mrd-cell]", never, {}, {}, never, never, false, never>;
}
declare class MrdFooterCellDirective extends CdkFooterCell {
    readonly spalte: MrdColumnDefDirective;
    constructor(spalte: MrdColumnDefDirective, elementRef: ElementRef<HTMLElement>);
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdFooterCellDirective, never>;
    static ɵdir: i0.ɵɵDirectiveDeclaration<MrdFooterCellDirective, "mrd-footer-cell, td[mrd-footer-cell]", never, {}, {}, never, never, false, never>;
}

/** Kopfzeile mit ihren Spalten: `<tr mrd-header-row *mrdHeaderRowDef="spalten; sticky: true">` */
declare class MrdHeaderRowDefDirective extends CdkHeaderRowDef {
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdHeaderRowDefDirective, never>;
    static ɵdir: i0.ɵɵDirectiveDeclaration<MrdHeaderRowDefDirective, "[mrdHeaderRowDef]", never, { "columns": { "alias": "mrdHeaderRowDef"; "required": false; }; "sticky": { "alias": "mrdHeaderRowDefSticky"; "required": false; }; }, {}, never, never, false, never>;
}
/** Fusszeile mit ihren Spalten: `<tr mrd-footer-row *mrdFooterRowDef="spalten; sticky: true">` */
declare class MrdFooterRowDefDirective extends CdkFooterRowDef {
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdFooterRowDefDirective, never>;
    static ɵdir: i0.ɵɵDirectiveDeclaration<MrdFooterRowDefDirective, "[mrdFooterRowDef]", never, { "columns": { "alias": "mrdFooterRowDef"; "required": false; }; "sticky": { "alias": "mrdFooterRowDefSticky"; "required": false; }; }, {}, never, never, false, never>;
}
/** Datenzeile: `<tr mrd-row *mrdRowDef="let zeile; columns: spalten; when: istGruppe">` */
declare class MrdRowDefDirective<T> extends CdkRowDef<T> {
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdRowDefDirective<any>, never>;
    static ɵdir: i0.ɵɵDirectiveDeclaration<MrdRowDefDirective<any>, "[mrdRowDef]", never, { "columns": { "alias": "mrdRowDefColumns"; "required": false; }; "when": { "alias": "mrdRowDefWhen"; "required": false; }; }, {}, never, never, false, never>;
}
/** Zeile, die erscheint, solange die Tabelle keine Daten hat: `<tr *mrdNoDataRow><td [attr.colspan]="n">Keine Einträge</td></tr>` */
declare class MrdNoDataRowDirective extends CdkNoDataRow {
    _contentClassNames: string[];
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdNoDataRowDirective, never>;
    static ɵdir: i0.ɵɵDirectiveDeclaration<MrdNoDataRowDirective, "ng-template[mrdNoDataRow]", never, {}, {}, never, never, false, never>;
}

/**
 * Datenquelle fuer `mrd-table` mit clientseitiger Sortierung (ueber `mrdSort`) und Textfilter.
 * Ohne Sortierung und Filter genuegt ein einfaches Array als `dataSource`.
 *
 * `quelle = new MrdTableDataSource(zeilen); quelle.sort = this.sortierung; quelle.filter = 'weizen';`
 */
declare class MrdTableDataSource<T> extends DataSource<T> {
    /** Ungefilterte, unsortierte Daten */
    get data(): T[];
    set data(daten: T[]);
    private _daten;
    /** Suchtext; leer zeigt alle Zeilen */
    get filter(): string;
    set filter(filter: string);
    private _filter;
    /** Sortier-Direktive der Tabelle; sortiert wird bei jedem Klick und bei Aenderung von `[mrdSort]` */
    get sort(): MrdSortDirective | null;
    set sort(sort: MrdSortDirective | null);
    private _sort;
    /** Daten nach dem Filter, vor der Sortierung */
    filteredData: T[];
    /** Liefert den Sortierwert einer Zeile fuer die Spalte (Id aus `mrd-sort-header`); Standard ist die gleichnamige Eigenschaft */
    sortingDataAccessor: (zeile: T, spalte: string) => string | number | null | undefined;
    /** true, wenn die Zeile zum (kleingeschriebenen, getrimmten) Filter passt; Standard durchsucht alle einfachen Werte */
    filterPredicate: (zeile: T, filter: string) => boolean;
    private readonly renderDaten;
    private sortAbo;
    constructor(daten?: T[]);
    connect(): Observable<T[]>;
    disconnect(): void;
    /**
     * Sortiert eine Kopie der Daten; Leerwerte (null, undefined, '') stehen in beiden Richtungen am Ende.
     * Texte werden deutsch verglichen (Umlaute, Zahlen im Text numerisch, Gross-/Kleinschreibung egal).
     */
    sortData(daten: T[], sort: MrdSortDirective): T[];
    private sortBeobachten;
    private aktualisieren;
    private static istLeer;
    private static textWerte;
}

/** Daten fuer die virtuelle Tabelle; eine MrdTableDataSource liefert sie bereits gefiltert und sortiert */
type MrdTableVirtualScrollDaten<T> = MrdTableDataSource<T> | T[] | Observable<T[]>;
/** Gerenderter Ausschnitt: Index der ersten und hinter der letzten gerenderten Zeile (inkl. Puffer) */
interface MrdTableVirtualScrollBereich {
    start: number;
    ende: number;
}
/**
 * Virtuelles Scrollen fuer `mrd-table`: gerendert werden nur die sichtbaren Zeilen samt Puffer, oben und unten halten
 * Platzhalter die Scrollhoehe. Ohne transform, daher funktionieren angeheftete Kopf-/Fusszeilen und Spalten weiter.
 *
 * Die Daten kommen ueber die Direktive statt ueber `dataSource`; alle Datenzeilen muessen genau `zeilenHoehe` hoch sein.
 * Gescrollt wird im naechsten scrollbaren Vorfahren (Hoehe bzw. max-height und overflow: auto setzen).
 *
 * `<div class="h-96 overflow-auto"><table mrd-table [mrdTableVirtualScroll]="quelle" zeilenHoehe="48">...</table></div>`
 */
declare class MrdTableVirtualScrollDirective<T> implements OnInit, AfterViewInit, OnDestroy {
    private tabelle;
    private elementRef;
    private ngZone;
    set daten(daten: MrdTableVirtualScrollDaten<T>);
    /** Feste Hoehe jeder Datenzeile in px */
    zeilenHoehe: number;
    /** Zusaetzlich gerenderte Zeilen ober- und unterhalb des sichtbaren Bereichs */
    puffer: number;
    readonly bereichGeaendert: EventEmitter<MrdTableVirtualScrollBereich>;
    bereich: MrdTableVirtualScrollBereich;
    /** Anzahl aller Zeilen (nach Filter) */
    get anzahl(): number;
    private alle;
    private readonly quelle;
    private datenAbo;
    private vorherigeQuelle;
    private scrollContainer;
    private platzhalterOben;
    private platzhalterUnten;
    private groessenBeobachter;
    private bereit;
    private readonly scrollHandler;
    constructor(tabelle: CdkTable<T>, elementRef: ElementRef<HTMLElement>, ngZone: NgZone);
    ngOnInit(): void;
    ngAfterViewInit(): void;
    ngOnDestroy(): void;
    /** Scrollt zur Zeile mit dem Index (bezogen auf die gefilterten und sortierten Daten) */
    scrollToIndex(index: number, behavior?: ScrollBehavior): void;
    /** Berechnet den Ausschnitt; `erzwingen`, wenn sich die Daten geaendert haben */
    private aktualisieren;
    /**
     * Abstand vom Anfang des Scrollinhalts bis zur ersten Datenzeile (Inhalt ueber der Tabelle und Kopfzeilen),
     * gemessen am oberen Platzhalter; angeheftete Kopfzeilen verschieben ihn nicht
     */
    private datenBeginn;
    private scrollContainerSuchen;
    /**
     * Platzhalter direkt vor der ersten und hinter der letzten Datenzeile. Angular fuegt Zeilen vor dem Anker des
     * Zeilen-Outlets ein, die Platzhalter bleiben daher an ihrem Platz.
     */
    private platzhalterEinfuegen;
    private platzhalterErzeugen;
    private platzhalterSetzen;
    /** Bleibt auch mit Hoehe 0 im Layout, weil datenBeginn() am oberen Platzhalter misst */
    private platzhalterHoehe;
    private spaltenAnzahl;
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdTableVirtualScrollDirective<any>, never>;
    static ɵdir: i0.ɵɵDirectiveDeclaration<MrdTableVirtualScrollDirective<any>, "table[mrd-table][mrdTableVirtualScroll], mrd-table[mrdTableVirtualScroll]", ["mrdTableVirtualScroll"], { "daten": { "alias": "mrdTableVirtualScroll"; "required": true; }; "zeilenHoehe": { "alias": "zeilenHoehe"; "required": true; }; "puffer": { "alias": "puffer"; "required": false; }; }, { "bereichGeaendert": "bereichGeaendert"; }, never, never, false, never>;
    static ngAcceptInputType_zeilenHoehe: unknown;
    static ngAcceptInputType_puffer: unknown;
}

/** Tabelle auf Basis der CDK-Tabelle; sortiert wird mit dem MrdSortModule */
declare class MrdTableModule {
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdTableModule, never>;
    static ɵmod: i0.ɵɵNgModuleDeclaration<MrdTableModule, [typeof MrdTableComponent, typeof MrdHeaderRowComponent, typeof MrdRowComponent, typeof MrdFooterRowComponent, typeof MrdColumnDefDirective, typeof MrdHeaderCellDefDirective, typeof MrdCellDefDirective, typeof MrdFooterCellDefDirective, typeof MrdHeaderCellDirective, typeof MrdCellDirective, typeof MrdFooterCellDirective, typeof MrdHeaderRowDefDirective, typeof MrdRowDefDirective, typeof MrdFooterRowDefDirective, typeof MrdNoDataRowDirective, typeof MrdTableVirtualScrollDirective], [typeof i2.CommonModule, typeof i7.CdkTableModule], [typeof MrdTableComponent, typeof MrdHeaderRowComponent, typeof MrdRowComponent, typeof MrdFooterRowComponent, typeof MrdColumnDefDirective, typeof MrdHeaderCellDefDirective, typeof MrdCellDefDirective, typeof MrdFooterCellDefDirective, typeof MrdHeaderCellDirective, typeof MrdCellDirective, typeof MrdFooterCellDirective, typeof MrdHeaderRowDefDirective, typeof MrdRowDefDirective, typeof MrdFooterRowDefDirective, typeof MrdNoDataRowDirective, typeof MrdTableVirtualScrollDirective]>;
    static ɵinj: i0.ɵɵInjectorDeclaration<MrdTableModule>;
}

/**
 * Auswaehlbares Upload-Format. Aufrufer koennen es um eigene Felder erweitern (z. B. `url`, `handbuchUrl`);
 * `mrd-upload` gibt bei `formatChange` dasselbe Objekt zurueck.
 */
interface MrdUploadFormat {
    key: string;
    bezeichnung: string;
    /** Erlaubte Typen wie beim `accept`-Attribut: Endungen (`.csv`), MIME-Typen (`image/*`) oder `*` fuer alle */
    acceptedDataTypes: string;
    /** Tooltip am Info-Symbol neben dem Hinweis */
    infoIconText?: string;
}
/** Wird ergaenzt, wenn `alleDateitypen` gesetzt ist oder keine Formate uebergeben werden */
declare const MRD_UPLOAD_ALLE_DATEITYPEN: MrdUploadFormat;

/**
 * Dateiauswahl per Klick oder Drag & Drop, optional mit vorgeschalteter Formatauswahl.
 * Gemeldet werden nur Dateien, die zum gewaehlten Format passen; abgelehnte kommen ueber `ungueltigeDateien`.
 *
 * `<mrd-upload [formate]="formate" (dateienChange)="dateien = $event" (formatChange)="format = $event"></mrd-upload>`
 */
declare class MrdUploadComponent<T extends MrdUploadFormat = MrdUploadFormat> extends BaseObject {
    private cdr;
    /** Auswaehlbare Formate; das Array wird nicht veraendert */
    set formate(formate: T[]);
    get formate(): T[];
    private _formate;
    /** Ergaenzt "Alle Dateitypen" als Format */
    set alleDateitypen(wert: boolean);
    get alleDateitypen(): boolean;
    private _alleDateitypen;
    /** Mehrere Dateien zulassen; sonst zaehlt nur die erste */
    mehrfach: boolean;
    iconGroesse: string;
    formatLabel: string;
    hinweisText: string;
    formatFehltText: string;
    buttonText: string;
    keineDateiText: string;
    ungueltigText: string;
    zuruecksetzenText: string;
    readonly dateienChange: EventEmitter<File[]>;
    readonly formatChange: EventEmitter<T | null>;
    readonly ungueltigeDateien: EventEmitter<File[]>;
    /** Eigenes Control je Instanz, damit mehrere Upload-Felder sich nicht gegenseitig die Auswahl ueberschreiben */
    readonly infoFarbe: string;
    readonly zuruecksetzenIconFarbe: string;
    readonly formatControl: AccessableFormControl;
    /** Formate samt ergaenztem "Alle Dateitypen" */
    formatListe: T[];
    dateien: File[];
    fehler: string | null;
    ziehen: boolean;
    constructor(cdr: ChangeDetectorRef);
    get format(): T | null;
    get dateinamen(): string;
    dateiAuswaehlen(eingabe: HTMLInputElement): void;
    dateiGewaehlt(event: Event): void;
    ueberBereich(event: DragEvent): void;
    ablegen(event: DragEvent): void;
    zuruecksetzen(event?: Event): void;
    /** Passende Dateien uebernehmen, unpassende melden; ohne passende bleibt die bisherige Auswahl */
    private dateienUebernehmen;
    private formatListeAufbauen;
    /** Wie das `accept`-Attribut: Endungen ohne Gross-/Kleinschreibung, MIME-Typen auch mit `/*`, `*` fuer alle */
    static istErlaubt(datei: File, erlaubt: string): boolean;
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdUploadComponent<any>, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<MrdUploadComponent<any>, "mrd-upload", never, { "formate": { "alias": "formate"; "required": false; }; "alleDateitypen": { "alias": "alleDateitypen"; "required": false; }; "mehrfach": { "alias": "mehrfach"; "required": false; }; "iconGroesse": { "alias": "iconGroesse"; "required": false; }; "formatLabel": { "alias": "formatLabel"; "required": false; }; "hinweisText": { "alias": "hinweisText"; "required": false; }; "formatFehltText": { "alias": "formatFehltText"; "required": false; }; "buttonText": { "alias": "buttonText"; "required": false; }; "keineDateiText": { "alias": "keineDateiText"; "required": false; }; "ungueltigText": { "alias": "ungueltigText"; "required": false; }; "zuruecksetzenText": { "alias": "zuruecksetzenText"; "required": false; }; }, { "dateienChange": "dateienChange"; "formatChange": "formatChange"; "ungueltigeDateien": "ungueltigeDateien"; }, never, never, false, never>;
    static ngAcceptInputType_alleDateitypen: unknown;
    static ngAcceptInputType_mehrfach: unknown;
    static ngAcceptInputType_iconGroesse: string | number;
}

declare class MrdUploadModule {
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdUploadModule, never>;
    static ɵmod: i0.ɵɵNgModuleDeclaration<MrdUploadModule, [typeof MrdUploadComponent], [typeof i2.CommonModule, typeof MrdFormFieldModule, typeof MrdIconModule, typeof MrdTooltipModule, typeof MrdSButtonModule], [typeof MrdUploadComponent]>;
    static ɵinj: i0.ɵɵInjectorDeclaration<MrdUploadModule>;
}

declare enum MrdArrowPosition {
    Top = 0,
    TopRight = 1,
    Right = 2,
    BottomRight = 3,
    Bottom = 4,
    BottomLeft = 5,
    Left = 6,
    TopLeft = 7
}
declare enum MrdLineStyle {
    Straight = 0,
    StraightCurve = 1,
    Curved = 2
}
interface MrdLineOptions {
    style?: MrdLineStyle;
    color?: string;
    /** Strichstaerke als SVG-Wert, z. B. `'2'` */
    width?: string;
}
interface MrdArrowOptions {
    /** Startpunkt am Startelement, Standard `Right` */
    from?: MrdArrowPosition;
    /** Zielpunkt am Zielelement, Standard `Left` */
    to?: MrdArrowPosition;
    /** Linienstil oder vollstaendige Linienoptionen, Standard `StraightCurve`, schwarz, 2 */
    line?: MrdLineStyle | MrdLineOptions;
}
/** Ein gezeichneter Pfeil; `clear()` entfernt ihn wieder */
declare class MrdSvgArrow {
    readonly element: SVGSVGElement;
    constructor(element: SVGSVGElement);
    get id(): string;
    clear(): void;
}
/**
 * Zeichnet Pfeile zwischen zwei Elementen innerhalb eines gemeinsamen Root-Elements (z. B. Zuordnungen zwischen zwei Listen).
 * Positionen werden ueber offsetLeft/offsetTop bestimmt; das Root wird dafuer bei Bedarf auf `position: relative` gesetzt.
 */
declare class MrdSvgArrowService {
    private static zaehler;
    private pfeile;
    /**
     * Zeichnet einen Pfeil von `from` nach `to`; beide muessen im `root` liegen (offsetParent = root).
     * @param options werden nicht veraendert; fehlende Werte bekommen Standardwerte
     */
    addArrow(root: HTMLElement, from: HTMLElement, to: HTMLElement, options?: MrdArrowOptions): MrdSvgArrow;
    /** Entfernt die Pfeile im `root`, ohne Angabe alle */
    clearAll(root?: HTMLElement): void;
    private svgErzeugen;
    private static optionenVervollstaendigen;
    private static gueltig;
    private static punkt;
    private static pfadDaten;
    /** Punkt auf der Strecke start-ziel, der `abstand` vor dem Ziel liegt */
    private static verkuerzen;
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdSvgArrowService, never>;
    static ɵprov: i0.ɵɵInjectableDeclaration<MrdSvgArrowService>;
}

type MrdDatenListeWert = string | number | boolean | Date | null | undefined;
interface MrdDatenListeSpalte<T = any> {
    /** Eindeutig je Liste; ohne `wert` zugleich die Eigenschaft des Eintrags */
    schluessel: string;
    titel: string;
    /** Breite in px; bei `flex` die Mindestbreite, zusaetzlicher Platz (z. B. mobil) geht an diese Spalte */
    breite: number;
    flex?: boolean;
    /** Ueber den Spaltenkopf bzw. das Sortier-Select sortierbar */
    sortierbar?: boolean;
    /** Anzeige-, Such- und Sortierwert; ohne Angabe `eintrag[schluessel]` */
    wert?: (eintrag: T) => MrdDatenListeWert;
    ausrichtung?: 'links' | 'mitte' | 'rechts';
}
interface MrdDatenListeBetrieb {
    id: number;
    name: string;
}
interface MrdDatenListeSortierOption {
    schluessel: string;
    bezeichnung: string;
}
interface MrdDatenListeZelleKontext<T> {
    $implicit: T;
    ausgewaehlt: boolean;
}
/** Durchsuchte Werte: Eigenschaftsname des Eintrags oder Funktion */
type MrdDatenListeSuchfeld<T = any> = string | ((eintrag: T) => MrdDatenListeWert);

/**
 * Eigene Darstellung einer Spalte, z. B. ein Favoriten-Stern:
 * `<ng-template mrdDatenListeZelle="favorit" let-eintrag let-ausgewaehlt="ausgewaehlt">...</ng-template>`
 */
declare class MrdDatenListeZelleDirective<T = any> {
    templateRef: TemplateRef<MrdDatenListeZelleKontext<T>>;
    /** `schluessel` der Spalte */
    schluessel: string;
    constructor(templateRef: TemplateRef<MrdDatenListeZelleKontext<T>>);
    static ngTemplateContextGuard<T>(dir: MrdDatenListeZelleDirective<T>, ctx: unknown): ctx is MrdDatenListeZelleKontext<T>;
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdDatenListeZelleDirective<any>, never>;
    static ɵdir: i0.ɵɵDirectiveDeclaration<MrdDatenListeZelleDirective<any>, "ng-template[mrdDatenListeZelle]", never, { "schluessel": { "alias": "mrdDatenListeZelle"; "required": true; }; }, {}, never, never, false, never>;
}

/**
 * Liste mit Spalten fuer Stammdaten-Seiten: oben Suche, Betriebs-Filter, Sortierung und eigene Filter (`[mrdDatenListeFilter]`),
 * in der Mitte Spaltenkoepfe und virtuelle Liste, unten eigene Aktionen (`[mrdDatenListeAktionen]`), dort auch der
 * Schalter `<mrd-daten-liste-inaktiv-schalter>`.
 * Die Breite ergibt sich aus Spalten und Aktionen; in einer mobilen `mrd-sidenav` nimmt die Liste die volle Breite ein.
 * `eintraege` kommen in der Standardsortierung; jede Sortierung laesst sich wieder darauf zuruecksetzen.
 */
declare class MrdDatenListeComponent<T = any> extends BaseObject implements OnChanges {
    private cdr;
    static readonly STANDARD: string;
    static readonly BETRIEB: string;
    /** Option "Alle" im Betriebs-Filter; steht fuer einen leeren Filter */
    static readonly ALLE_BETRIEBE: string;
    readonly ALLE_BETRIEBE: string;
    readonly MrdColor: typeof MrdColor;
    set zellen(value: QueryList<MrdDatenListeZelleDirective<T>>);
    private liste;
    /** In der Standardsortierung, z. B. direkt aus dem Store */
    eintraege: T[];
    spalten: MrdDatenListeSpalte<T>[];
    identifier: string;
    /** Ausgewaehlter Eintrag; bleibt sichtbar (angeheftet), auch wenn er herausgescrollt ist */
    ausgewaehlt: T;
    zeilenhoehe: number;
    suche: boolean;
    suchPlatzhalter: string;
    /** Ohne Angabe werden die Werte aller Spalten durchsucht */
    suchfelder: MrdDatenListeSuchfeld<T>[];
    /** Kuerzere Suchtexte filtern nicht */
    suchMindestlaenge: number;
    suchVerzoegerung: number;
    /** Sortieren per Klick auf die Spaltenkoepfe (`sortierbar`); der dritte Klick stellt die Standardsortierung wieder her */
    kopfSortierung: boolean;
    /** Sortieren per Select (sortierbare Spalten, bei mehreren Betrieben auch "Betrieb") und Richtungs-Schalter */
    sortierAuswahl: boolean;
    /** Leer oder ohne Richtung: Standardsortierung */
    sortierung: MrdSortierung;
    /** Kennzeichnet inaktive Eintraege; nur damit erscheint `<mrd-daten-liste-inaktiv-schalter>` */
    inaktivPruefung: (eintrag: T) => boolean;
    inaktiveAusblenden: boolean;
    /** Ab zwei Betrieben erscheint der Betriebs-Filter */
    betriebe: MrdDatenListeBetrieb[];
    /** Eintraege ohne Betrieb (betriebsuebergreifend) bleiben bei jedem Betriebs-Filter sichtbar */
    betriebSchluessel: string;
    /** Leer: alle Betriebe */
    betriebFilter: number[];
    laedt: boolean;
    leerText: string;
    /** Volle Breite statt Breite aus den Spalten (mobil in einer `mrd-sidenav` automatisch) */
    volleBreite: boolean;
    /** Klick auf eine Zeile; ob sie ausgewaehlt wird, entscheidet der Aufrufer ueber `ausgewaehlt` */
    auswahl: EventEmitter<T>;
    sortierungChange: EventEmitter<MrdSortierung>;
    inaktiveAusblendenChange: EventEmitter<boolean>;
    betriebFilterChange: EventEmitter<number[]>;
    angezeigt: T[];
    /** Wert des Betriebs-Selects; ohne Filter steht dort "Alle" (stabil, damit das Select nicht bei jedem Durchlauf neu setzt) */
    betriebAuswahl: (number | string)[];
    suchtext: string;
    sortierOptionen: MrdDatenListeSortierOption[];
    readonly trackBy: TrackByFunction<T>;
    private zellenTemplates;
    private wirksamerSuchtext;
    private readonly suchtext$;
    constructor(cdr: ChangeDetectorRef);
    ngOnChanges(changes: SimpleChanges): void;
    get betriebFilterSichtbar(): boolean;
    get sortierSchluessel(): string;
    get absteigend(): boolean;
    get richtung(): 'asc' | 'desc' | null;
    get istSortiert(): boolean;
    /** Summe der Spaltenbreiten; die Liste selbst ergaenzt Innenabstand und Scrollbar */
    get spaltenBreite(): number;
    zelle(schluessel: string): TemplateRef<MrdDatenListeZelleKontext<T>> | undefined;
    text(spalte: MrdDatenListeSpalte<T>, eintrag: T): string;
    istAusgewaehlt(eintrag: T): boolean;
    istInaktiv(eintrag: T): boolean;
    suchtextGeaendert(text: string): void;
    sortierungSetzen(sortierung: MrdSortierung): void;
    sortierSchluesselGeaendert(schluessel: string): void;
    richtungGeaendert(richtung: 'asc' | 'desc'): void;
    /** Auch fuer `<mrd-daten-liste-inaktiv-schalter>`, der ausserhalb dieser View liegt */
    inaktiveAusblendenGeaendert(ausblenden: boolean): void;
    /**
     * "Alle" schliesst die einzelnen Betriebe aus und umgekehrt: Wird "Alle" neu angehakt, faellt der Filter weg;
     * wird ein Betrieb angehakt, verschwindet "Alle". Ohne Betrieb steht wieder "Alle" da.
     */
    betriebFilterGeaendert(werte: (number | string)[]): void;
    zurAuswahlScrollen(): void;
    private aktualisieren;
    private betriebAuswahlSetzen;
    private sortierOptionenBerechnen;
    private sortierwert;
    private idVon;
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdDatenListeComponent<any>, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<MrdDatenListeComponent<any>, "mrd-daten-liste", never, { "eintraege": { "alias": "eintraege"; "required": false; }; "spalten": { "alias": "spalten"; "required": false; }; "identifier": { "alias": "identifier"; "required": false; }; "ausgewaehlt": { "alias": "ausgewaehlt"; "required": false; }; "zeilenhoehe": { "alias": "zeilenhoehe"; "required": false; }; "suche": { "alias": "suche"; "required": false; }; "suchPlatzhalter": { "alias": "suchPlatzhalter"; "required": false; }; "suchfelder": { "alias": "suchfelder"; "required": false; }; "suchMindestlaenge": { "alias": "suchMindestlaenge"; "required": false; }; "suchVerzoegerung": { "alias": "suchVerzoegerung"; "required": false; }; "kopfSortierung": { "alias": "kopfSortierung"; "required": false; }; "sortierAuswahl": { "alias": "sortierAuswahl"; "required": false; }; "sortierung": { "alias": "sortierung"; "required": false; }; "inaktivPruefung": { "alias": "inaktivPruefung"; "required": false; }; "inaktiveAusblenden": { "alias": "inaktiveAusblenden"; "required": false; }; "betriebe": { "alias": "betriebe"; "required": false; }; "betriebSchluessel": { "alias": "betriebSchluessel"; "required": false; }; "betriebFilter": { "alias": "betriebFilter"; "required": false; }; "laedt": { "alias": "laedt"; "required": false; }; "leerText": { "alias": "leerText"; "required": false; }; "volleBreite": { "alias": "volleBreite"; "required": false; }; }, { "auswahl": "auswahl"; "sortierungChange": "sortierungChange"; "inaktiveAusblendenChange": "inaktiveAusblendenChange"; "betriebFilterChange": "betriebFilterChange"; }, ["zellen"], ["[mrdDatenListeFilter]", "[mrdDatenListeAktionen]"], false, never>;
    static ngAcceptInputType_zeilenhoehe: unknown;
    static ngAcceptInputType_suche: unknown;
    static ngAcceptInputType_suchMindestlaenge: unknown;
    static ngAcceptInputType_suchVerzoegerung: unknown;
    static ngAcceptInputType_kopfSortierung: unknown;
    static ngAcceptInputType_sortierAuswahl: unknown;
    static ngAcceptInputType_inaktiveAusblenden: unknown;
    static ngAcceptInputType_laedt: unknown;
    static ngAcceptInputType_volleBreite: unknown;
}

/**
 * Schalter "Inaktive ausblenden" fuer die Aktionen einer `mrd-daten-liste` (z. B. in `<mrd-toolbar mrdDatenListeAktionen>`);
 * steuert die umschliessende Liste und erscheint nur, wenn sie eine `inaktivPruefung` hat.
 * `kompakt` zeigt nur den Schalter, den Text als Tooltip - fuer schmale Listen.
 */
declare class MrdDatenListeInaktivSchalterComponent {
    liste: MrdDatenListeComponent;
    static readonly TEXT: string;
    readonly TEXT: string;
    kompakt: boolean;
    constructor(liste: MrdDatenListeComponent);
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdDatenListeInaktivSchalterComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<MrdDatenListeInaktivSchalterComponent, "mrd-daten-liste-inaktiv-schalter", never, { "kompakt": { "alias": "kompakt"; "required": false; }; }, {}, never, never, false, never>;
    static ngAcceptInputType_kompakt: unknown;
}

declare class MrdDatenListeModule {
    static ɵfac: i0.ɵɵFactoryDeclaration<MrdDatenListeModule, never>;
    static ɵmod: i0.ɵɵNgModuleDeclaration<MrdDatenListeModule, [typeof MrdDatenListeComponent, typeof MrdDatenListeInaktivSchalterComponent, typeof MrdDatenListeZelleDirective], [typeof i2.CommonModule, typeof MrdButtonModule, typeof MrdButtonToggleModule, typeof MrdFormFieldModule, typeof MrdIconModule, typeof MrdListModule, typeof MrdProgressSpinnerModule, typeof MrdSortModule, typeof MrdToggleSwitchModule, typeof MrdTooltipModule], [typeof MrdDatenListeComponent, typeof MrdDatenListeInaktivSchalterComponent, typeof MrdDatenListeZelleDirective]>;
    static ɵinj: i0.ɵɵInjectorDeclaration<MrdDatenListeModule>;
}

/** Reine Funktionen der `mrd-daten-liste`, damit Suche und Sortierung ohne Komponente testbar sind. */
declare class MrdDatenListeUtil {
    private static readonly SORTIERER;
    static wertVon<T>(spalte: MrdDatenListeSpalte<T>, eintrag: T): MrdDatenListeWert;
    static alsText(wert: MrdDatenListeWert): string;
    /** Leere Werte stehen unabhaengig von der Richtung am Ende. */
    static vergleichen(a: MrdDatenListeWert, b: MrdDatenListeWert, richtung: Exclude<MrdSortDirection, ''>): number;
    /** Stabil: gleiche Werte behalten die Reihenfolge der Eingabe (Standardsortierung). */
    static sortieren<T>(eintraege: T[], wert: (eintrag: T) => MrdDatenListeWert, richtung: Exclude<MrdSortDirection, ''>): T[];
    static suchen<T>(eintraege: T[], suchtext: string, suchfelder: MrdDatenListeSuchfeld<T>[]): T[];
}

export { ColorUtil, ConfigUtil, DecimalNumberDirective, FlyOutData, FlyOutService, HideIfTruncatedDirective, IconFactoryService, IconName, MRD_ACCORDION, MRD_ICON_CACHE_SCHLUESSEL, MRD_ICON_DATENBANK_CONFIG, MRD_ICON_DATENBANK_STANDARD, MRD_ICON_LOCATION, MRD_ICON_LOCATION_FACTORY, MRD_ICON_NAMESPACE, MRD_MENU, MRD_RADIO_GROUP, MRD_UPLOAD_ALLE_DATEITYPEN, MatTabBodyPortal, MrdAccordionComponent, MrdArrowPosition, MrdButtonComponent, MrdButtonModule, MrdButtonToggleGroupComponent, MrdButtonToggleModule, MrdCellDefDirective, MrdCellDirective, MrdCheckboxComponent, MrdCheckboxModule, MrdChipComponent, MrdChipModule, MrdColor, MrdColumnDefDirective, MrdDatePickerToggle, MrdDateRangeIndicatorDirective, MrdDateRangePickerComponent, MrdDatenListeComponent, MrdDatenListeInaktivSchalterComponent, MrdDatenListeModule, MrdDatenListeUtil, MrdDatenListeZelleDirective, MrdDatepickerComponent, MrdDatumUtil, MrdDecimalComponent, MrdDecimalModule, MrdDirectiveModule, MrdErrorComponent, MrdExpansionModule, MrdExpansionPanelComponent, MrdExpansionPanelContentDirective, MrdExpansionPanelHeaderComponent, MrdFlyOutCloseDirective, MrdFlyOutComponent, MrdFlyOutModule, MrdFooterCellDefDirective, MrdFooterCellDirective, MrdFooterRowComponent, MrdFooterRowDefDirective, MrdFormFieldComponent, MrdFormFieldModule, MrdGeoIconComponent, MrdGeoIconModule, MrdHeaderCellDefDirective, MrdHeaderCellDirective, MrdHeaderRowComponent, MrdHeaderRowDefDirective, MrdHintComponent, MrdIconComponent, MrdIconDatenbankService, MrdIconModule, MrdIconRegistryService, MrdIconSymbolRegistryService, MrdInputComponent, MrdLabelComponent, MrdLineStyle, MrdListComponent, MrdListItemComponent, MrdListItemTemplateDirective, MrdListModule, MrdMenuComponent, MrdMenuDividerComponent, MrdMenuItemComponent, MrdMenuModule, MrdMenuTriggerDirective, MrdNoDataRowDirective, MrdPrefixComponent, MrdProgressBarComponent, MrdProgressBarModule, MrdProgressSpinnerComponent, MrdProgressSpinnerModule, MrdRadioButtonComponent, MrdRadioGroupComponent, MrdRadioModule, MrdRowComponent, MrdRowDefDirective, MrdSButtonComponent, MrdSButtonModule, MrdSButtonSizeType, MrdSButtonType, MrdSelectComponent, MrdSelectCustomTriggerComponent, MrdSelectOptionComponent, MrdSelectOptionTemplateDirective, MrdSidenavComponent, MrdSidenavContainerComponent, MrdSidenavContentComponent, MrdSidenavModule, MrdSortDirective, MrdSortHeaderComponent, MrdSortModule, MrdStepComponent, MrdStepperComponent, MrdStepperModule, MrdSuffixComponent, MrdSvgArrow, MrdSvgArrowService, MrdTabBodyComponent, MrdTabComponent, MrdTabGroupComponent, MrdTableComponent, MrdTableDataSource, MrdTableModule, MrdTableVirtualScrollDirective, MrdTabsModule, MrdTimepickerComponent, MrdToggleSwitchComponent, MrdToggleSwitchModule, MrdToggleSwitchState, MrdToolbarComponent, MrdToolbarModule, MrdTooltipModule, MrdUploadComponent, MrdUploadModule, MrdVirtualScrollComponent, MrdVirtualScrollItemDirective, MrdVirtualScrollModule, PredefinedIconsService, TimeInputDirective, ToggleOnHoverDirective, ToolTipRendererDirective, ValidatorDatum, colorAttribute, colorThemeAttribute, iconColorAttribute, itemSizeAttribute, provideMrdIconDatenbank, provideMrdIcons, sizeAttribute, timeAttribute, zeilenAnzahlAttribute };
export type { Day, IconBuildConfig, IconDirection, IconOptions, IconResolver, MrdAccordionBase, MrdAccordionPanel, MrdArrowOptions, MrdConfigModel, MrdDatenListeBetrieb, MrdDatenListeSortierOption, MrdDatenListeSpalte, MrdDatenListeSuchfeld, MrdDatenListeWert, MrdDatenListeZelleKontext, MrdDatepickerAnsicht, MrdDatumsgrenze, MrdExpansionTogglePosition, MrdFlyOutComponentRef, MrdFlyOutConfig, MrdIconDatenbankConfig, MrdIconDefinition, MrdIconLocation, MrdIconOuter, MrdIconSvgOptions, MrdIconSymbol, MrdIconSymbolDefinition, MrdIconSymbolDto, MrdIconsConfig, MrdLineOptions, MrdMenuElternteil, MrdMenuPositionX, MrdMenuPositionY, MrdMenuSchliessGrund, MrdRadioGroupKontext, MrdSelectOptionChange, MrdSortArrowPosition, MrdSortDirection, MrdSortierung, MrdTabWechselPruefung, MrdTableVirtualScrollBereich, MrdTableVirtualScrollDaten, MrdUploadFormat, MrdVirtualScrollItemContext, MrdVirtualScrollItemSize, MrdVirtualScrollPosition, MrdVirtualScrollRange, SvgState, SvgStateMap };
