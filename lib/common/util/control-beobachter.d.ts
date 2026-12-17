import { AbstractControl } from '@angular/forms';
/**
 * Meldet Wert- und Sperraenderungen eines FormControls auch dann, wenn sie ohne Event passieren
 * (`setValue(x, {emitEvent: false})`, `reset(x, {emitEvent: false})`, `disable({emitEvent: false})`) -
 * auf demselben Weg wie die Formular-Direktiven von Angular und damit auch Material.
 *
 * - `beiWert` laeuft innerhalb von `setValue`, nachdem der Wert gesetzt ist, aber bevor die Validatoren laufen.
 * - `beiSperre` laeuft nach `disable()`/`enable()`, wenn der Status schon feststeht.
 *
 * Gibt eine Funktion zum Abmelden zurueck; sie muss beim Control-Wechsel und beim Zerstoeren aufgerufen werden.
 * Nur `FormControl` bietet diese Rueckrufe; fuer andere Controls (z. B. `FormArray`) passiert nichts.
 */
export declare function controlBeobachten(control: AbstractControl | undefined, beiWert: () => void, beiSperre: () => void): () => void;
