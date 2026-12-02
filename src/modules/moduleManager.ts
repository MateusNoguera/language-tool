import { isModuleId, type ModuleId, type ModuleLifecycle } from "./moduleTypes.js";

const DEFAULT_MODULE: ModuleId = "flashcards";
const MODULE_STORAGE_KEY = "preferredActiveModule";

const moduleContents = new Map<ModuleId, HTMLElement>();
const moduleLifecycles = new Map<ModuleId, ModuleLifecycle>();

let activeModule: ModuleId | null = null;

function getPreferredModule(): ModuleId {
    const savedModule = localStorage.getItem(MODULE_STORAGE_KEY);

    if (savedModule && isModuleId(savedModule) && isModuleAvailable(savedModule)) {
        return savedModule;
    }

    return DEFAULT_MODULE;
}

export function initializeModules(): void {
    moduleContents.clear();

    document.querySelectorAll<HTMLElement>(".MainContent [data-module-content]").forEach(element => {
        const moduleId = element.dataset.moduleContent;

        if (!moduleId || !isModuleId(moduleId)) return;

        moduleContents.set(moduleId, element);
    });

    setActiveModule(getPreferredModule());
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
    localStorage.setItem(MODULE_STORAGE_KEY, moduleId);

    moduleLifecycles.get(moduleId)?.onActivate?.();

    return true;
}

export function getActiveModule(): ModuleId | null {
    return activeModule;
}