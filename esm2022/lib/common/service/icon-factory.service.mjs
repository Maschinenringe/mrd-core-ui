import { Injectable } from '@angular/core';
import * as i0 from "@angular/core";
const DIRECTION_DEGREES = {
    right: 0,
    down: 90,
    left: 180,
    up: 270,
};
/** Baut aus Symbolen im 64x64-Raster (aeusserer Rahmen + inneres Symbol) ein SVG. */
export class IconFactoryService {
    static build(config) {
        const resolvedOuterColor = config.outerColor ?? config.color;
        const resolvedInnerColor = config.innerColor ?? config.color;
        const parts = [];
        if (config.outer) {
            let content = IconFactoryService.extractSvgContent(config.outer);
            if (resolvedOuterColor)
                content = IconFactoryService.applyColor(content, resolvedOuterColor);
            parts.push(`<g>${content}</g>`);
        }
        if (config.inner) {
            let content = IconFactoryService.extractSvgContent(config.inner);
            if (resolvedInnerColor)
                content = IconFactoryService.applyColor(content, resolvedInnerColor);
            const deg = IconFactoryService.resolveDirection(config.innerDirection);
            parts.push(deg !== 0 ? `<g transform="rotate(${deg}, 32, 32)">${content}</g>` : `<g>${content}</g>`);
        }
        const s = config.size ?? 64;
        return `<svg width="${s}" height="${s}" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">\n${parts.join('\n')}\n</svg>`;
    }
    static resolveDirection(direction) {
        if (direction == null)
            return 0;
        return (typeof direction === 'number' ? direction : DIRECTION_DEGREES[direction]) ?? 0;
    }
    static extractSvgContent(svg) {
        return svg.replace(/<svg[^>]*>/, '').replace(/<\/svg>/, '').trim();
    }
    /** Ersetzt vorhandene fill- und stroke-Farben; `none` bleibt erhalten, damit Aussparungen nicht gefuellt werden. */
    static applyColor(svgContent, color) {
        return svgContent
            .replace(/fill="(?!none)[^"]*"/g, `fill="${color}"`)
            .replace(/stroke="(?!none)[^"]*"/g, `stroke="${color}"`);
    }
    /** @nocollapse */ static ɵfac = function IconFactoryService_Factory(t) { return new (t || IconFactoryService)(); };
    /** @nocollapse */ static ɵprov = /** @pureOrBreakMyCode */ i0.ɵɵdefineInjectable({ token: IconFactoryService, factory: IconFactoryService.ɵfac, providedIn: 'root' });
}
(function () { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(IconFactoryService, [{
        type: Injectable,
        args: [{
                providedIn: 'root'
            }]
    }], null, null); })();
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiaWNvbi1mYWN0b3J5LnNlcnZpY2UuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi8uLi8uLi9wcm9qZWN0cy9tcmQtY29yZS11aS9zcmMvbGliL2NvbW1vbi9zZXJ2aWNlL2ljb24tZmFjdG9yeS5zZXJ2aWNlLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBLE9BQU8sRUFBRSxVQUFVLEVBQUUsTUFBTSxlQUFlLENBQUM7O0FBSTNDLE1BQU0saUJBQWlCLEdBQWtDO0lBQ3ZELEtBQUssRUFBRSxDQUFDO0lBQ1IsSUFBSSxFQUFFLEVBQUU7SUFDUixJQUFJLEVBQUUsR0FBRztJQUNULEVBQUUsRUFBRSxHQUFHO0NBQ1IsQ0FBQztBQVlGLHFGQUFxRjtBQUlyRixNQUFNLE9BQU8sa0JBQWtCO0lBRXRCLE1BQU0sQ0FBQyxLQUFLLENBQUMsTUFBdUI7UUFDekMsTUFBTSxrQkFBa0IsR0FBRyxNQUFNLENBQUMsVUFBVSxJQUFJLE1BQU0sQ0FBQyxLQUFLLENBQUM7UUFDN0QsTUFBTSxrQkFBa0IsR0FBRyxNQUFNLENBQUMsVUFBVSxJQUFJLE1BQU0sQ0FBQyxLQUFLLENBQUM7UUFFN0QsTUFBTSxLQUFLLEdBQWEsRUFBRSxDQUFDO1FBRTNCLElBQUksTUFBTSxDQUFDLEtBQUssRUFBRTtZQUNoQixJQUFJLE9BQU8sR0FBRyxrQkFBa0IsQ0FBQyxpQkFBaUIsQ0FBQyxNQUFNLENBQUMsS0FBSyxDQUFDLENBQUM7WUFDakUsSUFBSSxrQkFBa0I7Z0JBQUUsT0FBTyxHQUFHLGtCQUFrQixDQUFDLFVBQVUsQ0FBQyxPQUFPLEVBQUUsa0JBQWtCLENBQUMsQ0FBQztZQUM3RixLQUFLLENBQUMsSUFBSSxDQUFDLE1BQU0sT0FBTyxNQUFNLENBQUMsQ0FBQztTQUNqQztRQUVELElBQUksTUFBTSxDQUFDLEtBQUssRUFBRTtZQUNoQixJQUFJLE9BQU8sR0FBRyxrQkFBa0IsQ0FBQyxpQkFBaUIsQ0FBQyxNQUFNLENBQUMsS0FBSyxDQUFDLENBQUM7WUFDakUsSUFBSSxrQkFBa0I7Z0JBQUUsT0FBTyxHQUFHLGtCQUFrQixDQUFDLFVBQVUsQ0FBQyxPQUFPLEVBQUUsa0JBQWtCLENBQUMsQ0FBQztZQUU3RixNQUFNLEdBQUcsR0FBRyxrQkFBa0IsQ0FBQyxnQkFBZ0IsQ0FBQyxNQUFNLENBQUMsY0FBYyxDQUFDLENBQUM7WUFDdkUsS0FBSyxDQUFDLElBQUksQ0FBQyxHQUFHLEtBQUssQ0FBQyxDQUFDLENBQUMsQ0FBQyx3QkFBd0IsR0FBRyxjQUFjLE9BQU8sTUFBTSxDQUFDLENBQUMsQ0FBQyxNQUFNLE9BQU8sTUFBTSxDQUFDLENBQUM7U0FDdEc7UUFFRCxNQUFNLENBQUMsR0FBRyxNQUFNLENBQUMsSUFBSSxJQUFJLEVBQUUsQ0FBQztRQUM1QixPQUFPLGVBQWUsQ0FBQyxhQUFhLENBQUMsMEVBQTBFLEtBQUssQ0FBQyxJQUFJLENBQUMsSUFBSSxDQUFDLFVBQVUsQ0FBQztJQUM1SSxDQUFDO0lBRU8sTUFBTSxDQUFDLGdCQUFnQixDQUFDLFNBQTZDO1FBQzNFLElBQUksU0FBUyxJQUFJLElBQUk7WUFBRSxPQUFPLENBQUMsQ0FBQztRQUNoQyxPQUFPLENBQUMsT0FBTyxTQUFTLEtBQUssUUFBUSxDQUFDLENBQUMsQ0FBQyxTQUFTLENBQUMsQ0FBQyxDQUFDLGlCQUFpQixDQUFDLFNBQVMsQ0FBQyxDQUFDLElBQUksQ0FBQyxDQUFDO0lBQ3pGLENBQUM7SUFFTyxNQUFNLENBQUMsaUJBQWlCLENBQUMsR0FBVztRQUMxQyxPQUFPLEdBQUcsQ0FBQyxPQUFPLENBQUMsWUFBWSxFQUFFLEVBQUUsQ0FBQyxDQUFDLE9BQU8sQ0FBQyxTQUFTLEVBQUUsRUFBRSxDQUFDLENBQUMsSUFBSSxFQUFFLENBQUM7SUFDckUsQ0FBQztJQUVELG9IQUFvSDtJQUM1RyxNQUFNLENBQUMsVUFBVSxDQUFDLFVBQWtCLEVBQUUsS0FBYTtRQUN6RCxPQUFPLFVBQVU7YUFDZCxPQUFPLENBQUMsdUJBQXVCLEVBQUUsU0FBUyxLQUFLLEdBQUcsQ0FBQzthQUNuRCxPQUFPLENBQUMseUJBQXlCLEVBQUUsV0FBVyxLQUFLLEdBQUcsQ0FBQyxDQUFDO0lBQzdELENBQUM7K0ZBeENVLGtCQUFrQjsrRkFBbEIsa0JBQWtCLFdBQWxCLGtCQUFrQixtQkFGakIsTUFBTTs7dUZBRVAsa0JBQWtCO2NBSDlCLFVBQVU7ZUFBQztnQkFDVixVQUFVLEVBQUUsTUFBTTthQUNuQiIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7IEluamVjdGFibGUgfSBmcm9tICdAYW5ndWxhci9jb3JlJztcclxuXHJcbmV4cG9ydCB0eXBlIEljb25EaXJlY3Rpb24gPSAncmlnaHQnIHwgJ2Rvd24nIHwgJ2xlZnQnIHwgJ3VwJztcclxuXHJcbmNvbnN0IERJUkVDVElPTl9ERUdSRUVTOiBSZWNvcmQ8SWNvbkRpcmVjdGlvbiwgbnVtYmVyPiA9IHtcclxuICByaWdodDogMCxcclxuICBkb3duOiA5MCxcclxuICBsZWZ0OiAxODAsXHJcbiAgdXA6IDI3MCxcclxufTtcclxuXHJcbmV4cG9ydCBpbnRlcmZhY2UgSWNvbkJ1aWxkQ29uZmlnIHtcclxuICBvdXRlcj86IHN0cmluZztcclxuICBpbm5lcj86IHN0cmluZztcclxuICBjb2xvcj86IHN0cmluZztcclxuICBvdXRlckNvbG9yPzogc3RyaW5nO1xyXG4gIGlubmVyQ29sb3I/OiBzdHJpbmc7XHJcbiAgc2l6ZT86IG51bWJlciB8IHN0cmluZztcclxuICBpbm5lckRpcmVjdGlvbj86IEljb25EaXJlY3Rpb24gfCBudW1iZXI7XHJcbn1cclxuXHJcbi8qKiBCYXV0IGF1cyBTeW1ib2xlbiBpbSA2NHg2NC1SYXN0ZXIgKGFldXNzZXJlciBSYWhtZW4gKyBpbm5lcmVzIFN5bWJvbCkgZWluIFNWRy4gKi9cclxuQEluamVjdGFibGUoe1xyXG4gIHByb3ZpZGVkSW46ICdyb290J1xyXG59KVxyXG5leHBvcnQgY2xhc3MgSWNvbkZhY3RvcnlTZXJ2aWNlIHtcclxuXHJcbiAgcHVibGljIHN0YXRpYyBidWlsZChjb25maWc6IEljb25CdWlsZENvbmZpZyk6IHN0cmluZyB7XHJcbiAgICBjb25zdCByZXNvbHZlZE91dGVyQ29sb3IgPSBjb25maWcub3V0ZXJDb2xvciA/PyBjb25maWcuY29sb3I7XHJcbiAgICBjb25zdCByZXNvbHZlZElubmVyQ29sb3IgPSBjb25maWcuaW5uZXJDb2xvciA/PyBjb25maWcuY29sb3I7XHJcblxyXG4gICAgY29uc3QgcGFydHM6IHN0cmluZ1tdID0gW107XHJcblxyXG4gICAgaWYgKGNvbmZpZy5vdXRlcikge1xyXG4gICAgICBsZXQgY29udGVudCA9IEljb25GYWN0b3J5U2VydmljZS5leHRyYWN0U3ZnQ29udGVudChjb25maWcub3V0ZXIpO1xyXG4gICAgICBpZiAocmVzb2x2ZWRPdXRlckNvbG9yKSBjb250ZW50ID0gSWNvbkZhY3RvcnlTZXJ2aWNlLmFwcGx5Q29sb3IoY29udGVudCwgcmVzb2x2ZWRPdXRlckNvbG9yKTtcclxuICAgICAgcGFydHMucHVzaChgPGc+JHtjb250ZW50fTwvZz5gKTtcclxuICAgIH1cclxuXHJcbiAgICBpZiAoY29uZmlnLmlubmVyKSB7XHJcbiAgICAgIGxldCBjb250ZW50ID0gSWNvbkZhY3RvcnlTZXJ2aWNlLmV4dHJhY3RTdmdDb250ZW50KGNvbmZpZy5pbm5lcik7XHJcbiAgICAgIGlmIChyZXNvbHZlZElubmVyQ29sb3IpIGNvbnRlbnQgPSBJY29uRmFjdG9yeVNlcnZpY2UuYXBwbHlDb2xvcihjb250ZW50LCByZXNvbHZlZElubmVyQ29sb3IpO1xyXG5cclxuICAgICAgY29uc3QgZGVnID0gSWNvbkZhY3RvcnlTZXJ2aWNlLnJlc29sdmVEaXJlY3Rpb24oY29uZmlnLmlubmVyRGlyZWN0aW9uKTtcclxuICAgICAgcGFydHMucHVzaChkZWcgIT09IDAgPyBgPGcgdHJhbnNmb3JtPVwicm90YXRlKCR7ZGVnfSwgMzIsIDMyKVwiPiR7Y29udGVudH08L2c+YCA6IGA8Zz4ke2NvbnRlbnR9PC9nPmApO1xyXG4gICAgfVxyXG5cclxuICAgIGNvbnN0IHMgPSBjb25maWcuc2l6ZSA/PyA2NDtcclxuICAgIHJldHVybiBgPHN2ZyB3aWR0aD1cIiR7c31cIiBoZWlnaHQ9XCIke3N9XCIgdmlld0JveD1cIjAgMCA2NCA2NFwiIGZpbGw9XCJub25lXCIgeG1sbnM9XCJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2Z1wiPlxcbiR7cGFydHMuam9pbignXFxuJyl9XFxuPC9zdmc+YDtcclxuICB9XHJcblxyXG4gIHByaXZhdGUgc3RhdGljIHJlc29sdmVEaXJlY3Rpb24oZGlyZWN0aW9uOiBJY29uRGlyZWN0aW9uIHwgbnVtYmVyIHwgdW5kZWZpbmVkKTogbnVtYmVyIHtcclxuICAgIGlmIChkaXJlY3Rpb24gPT0gbnVsbCkgcmV0dXJuIDA7XHJcbiAgICByZXR1cm4gKHR5cGVvZiBkaXJlY3Rpb24gPT09ICdudW1iZXInID8gZGlyZWN0aW9uIDogRElSRUNUSU9OX0RFR1JFRVNbZGlyZWN0aW9uXSkgPz8gMDtcclxuICB9XHJcblxyXG4gIHByaXZhdGUgc3RhdGljIGV4dHJhY3RTdmdDb250ZW50KHN2Zzogc3RyaW5nKTogc3RyaW5nIHtcclxuICAgIHJldHVybiBzdmcucmVwbGFjZSgvPHN2Z1tePl0qPi8sICcnKS5yZXBsYWNlKC88XFwvc3ZnPi8sICcnKS50cmltKCk7XHJcbiAgfVxyXG5cclxuICAvKiogRXJzZXR6dCB2b3JoYW5kZW5lIGZpbGwtIHVuZCBzdHJva2UtRmFyYmVuOyBgbm9uZWAgYmxlaWJ0IGVyaGFsdGVuLCBkYW1pdCBBdXNzcGFydW5nZW4gbmljaHQgZ2VmdWVsbHQgd2VyZGVuLiAqL1xyXG4gIHByaXZhdGUgc3RhdGljIGFwcGx5Q29sb3Ioc3ZnQ29udGVudDogc3RyaW5nLCBjb2xvcjogc3RyaW5nKTogc3RyaW5nIHtcclxuICAgIHJldHVybiBzdmdDb250ZW50XHJcbiAgICAgIC5yZXBsYWNlKC9maWxsPVwiKD8hbm9uZSlbXlwiXSpcIi9nLCBgZmlsbD1cIiR7Y29sb3J9XCJgKVxyXG4gICAgICAucmVwbGFjZSgvc3Ryb2tlPVwiKD8hbm9uZSlbXlwiXSpcIi9nLCBgc3Ryb2tlPVwiJHtjb2xvcn1cImApO1xyXG4gIH1cclxufVxyXG4iXX0=