type GridMode = "none" | "four" | "sixteen" | "diagonal";

export function initializeKanjiGrid(): void {
    const gridOptions = document.querySelectorAll<HTMLInputElement>('input[name="gridMode"]');
    const canvasContainer = document.querySelector<HTMLElement>(".CanvasContainer");

    function isGridMode(value: string): value is GridMode {
        return value === "none" || value === "four" || value === "sixteen" || value === "diagonal";
    }

    function setGridMode(mode: GridMode): void {
        localStorage.setItem("preferredGridMode", mode);

        if (canvasContainer) canvasContainer.dataset.gridMode = mode;

        gridOptions.forEach(option => {
            option.checked = option.value === mode;
        });
    }

    const savedGridMode = localStorage.getItem("preferredGridMode");
    const initialGridMode: GridMode = savedGridMode && isGridMode(savedGridMode) ? savedGridMode : "four";

    setGridMode(initialGridMode);

    gridOptions.forEach(option => {
        option.addEventListener("change", () => {
            if (option.checked && isGridMode(option.value)) {
                setGridMode(option.value);
            }
        });
    });
}