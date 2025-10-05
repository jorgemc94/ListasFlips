const addBtn = document.getElementById('addBtn');
const deleteBtn = document.getElementById('deleteBtn');
const popup = document.getElementById('popup');
const saveBtn = document.getElementById('saveBtn');
const cancelBtn = document.getElementById('cancelBtn');

const tableBody = document.querySelector('#flipsTable tbody');

let editingRow = null;

// Mostrar popup
addBtn.addEventListener('click', () => {
    popup.style.display = 'flex';
    document.getElementById('player').value = '';
    document.getElementById('buyPrice').value = '';
    document.getElementById('sellPrice').value = '';
    editingRow = null;
});

// Cancelar popup
cancelBtn.addEventListener('click', () => {
    popup.style.display = 'none';
});

// Guardar datos
saveBtn.addEventListener('click', () => {
    const player = document.getElementById('player').value.trim();
    let buyInput = parseFloat(document.getElementById('buyPrice').value);
    let sellInput = parseFloat(document.getElementById('sellPrice').value);

    if (!player || isNaN(buyInput) || isNaN(sellInput)) {
        alert('Por favor completa todos los campos.');
        return;
    }

    // Multiplicar por 1000 para reflejar el valor real
    let buy = buyInput * 1000;
    let sell = sellInput * 1000;

    // Calcular beneficio real con 5% de comisión
    const pat = (sell * 0.95) - buy;
    const profit = (((sell * 0.95) - buy) / buy) * 100;

    // Formatear PAT con separador de miles y paréntesis si negativo
    const formattedPAT = pat < 0 ? `(-${Math.abs(pat).toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})})` 
                                  : pat.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2});

    function getColorByProfit(profit) {
        if (profit < -5) return 'rgba(183, 28, 28, 0.5)';
        if (profit >= -5 && profit < 0) return 'rgba(237, 159, 55, 0.5)';
        if (profit >= 0 && profit < 5) return 'rgba(129, 199, 132, 0.5)';
        if (profit >= 5) return 'rgba(46, 125, 50, 0.5)';
    }

    function styleResultCell(cell, color) {
        cell.style.backgroundColor = color;
        cell.style.color = '#fff';
        cell.style.fontWeight = 'bold';
        cell.style.textShadow = '0 0 3px rgba(0,0,0,0.5)';
        cell.style.transition = 'background-color 0.3s ease';
    }

    if (editingRow) {
        // Editar fila existente
        editingRow.cells[0].innerText = player;
        editingRow.cells[1].innerText = buy.toLocaleString('en-US');
        editingRow.cells[2].innerText = sell.toLocaleString('en-US');
        editingRow.cells[3].innerText = formattedPAT;
        editingRow.cells[4].innerText = profit.toFixed(2) + '%';

        const color = getColorByProfit(profit);
        styleResultCell(editingRow.cells[3], color);
        styleResultCell(editingRow.cells[4], color);
    } else {
        // Crear nueva fila
        const row = tableBody.insertRow();

        const playerCell = row.insertCell(0);
        playerCell.innerText = player;
        playerCell.style.backgroundColor = '#2e50b7';
        playerCell.style.color = '#f9f8fa';
        playerCell.style.fontWeight = 'bold';

        const buyCell = row.insertCell(1);
        buyCell.innerText = buy.toLocaleString('en-US');
        buyCell.style.color = '#2e50b7';
        buyCell.style.fontWeight = 'bold';

        const sellCell = row.insertCell(2);
        sellCell.innerText = sell.toLocaleString('en-US');
        sellCell.style.color = '#2e50b7';
        sellCell.style.fontWeight = 'bold';

        const patCell = row.insertCell(3);
        patCell.innerText = formattedPAT;

        const profitCell = row.insertCell(4);
        profitCell.innerText = profit.toFixed(2) + '%';

        const color = getColorByProfit(profit);
        styleResultCell(patCell, color);
        styleResultCell(profitCell, color);

        const actionsCell = row.insertCell(5);
        const editBtn = document.createElement('button');
        editBtn.innerText = 'Edit';
        editBtn.style.fontWeight = 'bold';
        editBtn.addEventListener('click', () => {
            editingRow = row;
            document.getElementById('player').value = row.cells[0].innerText;
            // Convertir de nuevo a miles para el popup al editar
            document.getElementById('buyPrice').value = parseFloat(row.cells[1].innerText.replace(/,/g, '')) / 1000;
            document.getElementById('sellPrice').value = parseFloat(row.cells[2].innerText.replace(/,/g, '')) / 1000;
            popup.style.display = 'flex';
        });
        actionsCell.appendChild(editBtn);
    }

    popup.style.display = 'none';
});

// Borrar toda la tabla
deleteBtn.addEventListener('click', () => {
    tableBody.innerHTML = '';
});
