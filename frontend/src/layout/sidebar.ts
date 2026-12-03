export function initializeSidebar(): void {
    const sidebarToggle = document.querySelector<HTMLButtonElement>("#sidebarToggle");
    const sidebar = document.querySelector<HTMLElement>("#sidebar");
    const appLayout = document.querySelector<HTMLElement>(".AppLayout");

    if (!sidebarToggle || !sidebar || !appLayout) return;

    function setSidebarOpen(isOpen: boolean): void {
        appLayout?.classList.toggle("is-sidebar-open", isOpen);
        sidebarToggle?.setAttribute("aria-expanded", String(isOpen));

        if (sidebar) sidebar.inert = !isOpen;

        localStorage.setItem("preferredSidebarOpen", String(isOpen));
    }

    sidebarToggle.addEventListener("click", () => {
        const isOpen = appLayout.classList.contains("is-sidebar-open");
        setSidebarOpen(!isOpen);
    });

    const savedSidebarOpen = localStorage.getItem("preferredSidebarOpen");
    setSidebarOpen(savedSidebarOpen === "true");

    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            appLayout.classList.add("is-sidebar-ready");
        });
    });
}