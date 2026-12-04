function showScreen(id) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    document.getElementById(id).classList.add('active');
}

// Si luego quieres tabs dentro de la pantalla principal
function showMainTab(tabId) {
    alert(`Cargando sección: ${tabId}`);
}