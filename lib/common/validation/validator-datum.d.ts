import { ValidatorFn } from '@angular/forms';
import moment from 'moment';
import { IValidator } from 'mrd-core';
/**
 * Meldet Eingaben, aus denen sich kein gueltiges Datum lesen laesst, und - wenn gesetzt - Daten vor `min` bzw.
 * nach `max`. Ein leeres Feld gilt als gueltig. `mrd-input date` setzt `min` und `max` aus seinen gleichnamigen Inputs.
 */
export declare class ValidatorDatum implements IValidator {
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
