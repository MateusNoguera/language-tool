import { isModuleId, type ModuleId, type ModuleLifecycle } from "./moduleTypes.js";

const moduleContents = new Map<ModuleId, HTMLElement>();
const moduleLifecycles = new Map<ModuleId, ModuleLifecycle>();

let activeModule: ModuleId | null = null;

export function initializeModules(): void {
    moduleContents.clear();

    document.querySelectorAll<HTMLElement>(".MainContent [data-module-content]").forEach(element => {
        const moduleId = element.dataset.moduleContent;

        if (!moduleId || !isModuleId(moduleId)) return;

        moduleContents.set(moduleId, element);
    });

    setActiveModule("kanji-writing");
}

export function isModuleAvailable(moduleId: ModuleId): boolean {
    return moduleContents.has(moduleId);
}

export function registerModuleLifecycle(moduleId: ModuleId, lifecycle: ModuleLifecycle): void {
    moduleLifecycles.set(moduleId, lifecycle);

    if (activeModule === moduleId) {
        lifecycle.onActivate?.();
    }
}

export function setActiveModule(moduleId: ModuleId): boolean {
    if (!isModuleAvailable(moduleId)) return false;
    if (activeModule === moduleId) return true;

    if (activeModule !== null) {
        moduleLifecycles.get(activeModule)?.onDeactivate?.();
    }

    moduleContents.forEach((element, id) => {
        element.hidden = id !== moduleId;
    });

    activeModule = moduleId;

    moduleLifecycles.get(moduleId)?.onActivate?.();

    return true;
}

export function getActiveModule(): ModuleId | null {
    return activeModule;
}