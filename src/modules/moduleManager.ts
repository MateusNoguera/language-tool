import { isModuleId, type ModuleId } from "./moduleTypes.js";

const moduleContents = new Map<ModuleId, HTMLElement>();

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

export function setActiveModule(moduleId: ModuleId): boolean {
    if (!isModuleAvailable(moduleId)) return false;

    moduleContents.forEach((element, id) => {
        element.hidden = id !== moduleId;
    });

    activeModule = moduleId;

    return true;
}

export function getActiveModule(): ModuleId | null {
    return activeModule;
}