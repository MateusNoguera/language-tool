import { isModuleId } from "../modules/moduleTypes.js";
import { getActiveModule, isModuleAvailable, setActiveModule } from "../modules/moduleManager.js";

export function initializeModuleNavigation(): void {
    const moduleButtons = document.querySelectorAll<HTMLButtonElement>(".SidebarNavigation [data-module]");

    function updateModuleButtons(): void {
        const activeModule = getActiveModule();

        moduleButtons.forEach(button => {
            const moduleId = button.dataset.module;
            const isValid = moduleId !== undefined && isModuleId(moduleId);
            const isAvailable = isValid && isModuleAvailable(moduleId);
            const isActive = isAvailable && moduleId === activeModule;

            button.disabled = !isAvailable;
            button.classList.toggle("is-active", isActive);

            if (isActive) {
                button.setAttribute("aria-current", "true");
            } else {
                button.removeAttribute("aria-current");
            }
        });
    }

    moduleButtons.forEach(button => {
        button.addEventListener("click", () => {
            const moduleId = button.dataset.module;

            if (!moduleId || !isModuleId(moduleId)) return;

            if (setActiveModule(moduleId)) {
                updateModuleButtons();
            }
        });
    });

    updateModuleButtons();
}