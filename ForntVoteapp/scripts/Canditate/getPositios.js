async function getAllPositions() {
    const response = await fetch('/api/position/all');
    return await response.json();
}

// Populate dropdown (single or multiple)
async function populatePositionDropdown(selectElementId, multiple = false) {
    const positions = await getAllPositions();
    const select = document.getElementById(selectElementId);
    select.innerHTML = '';
    if (multiple) select.multiple = true;
    positions.forEach(pos => {
        const option = document.createElement('option');
        option.value = pos.id;
        option.textContent = pos.name;
        select.appendChild(option);
    });
}