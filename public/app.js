const API = '/api/cards';

// ===== TOAST =====
function showToast(msg, type = 'success') {
    const toast = document.getElementById('toast');
    toast.textContent = msg;
    toast.className = `toast ${type}`;
    toast.classList.remove('hidden');
    setTimeout(() => toast.classList.add('hidden'), 3000);
}

// ===== RENDER CARDS =====
function renderCards(cards) {
    const grid = document.getElementById('cards-grid');
    document.getElementById('stat-count').textContent = cards.length;

    if (cards.length === 0) {
        grid.innerHTML = `<p style="color:var(--text-muted); grid-column:1/-1;">Heç bir kart tapılmadı.</p>`;
        return;
    }

    grid.innerHTML = cards.map((card, i) => `
        <div class="card-item" style="animation-delay:${i * 0.07}s">
            <div class="card-item__top">
                <span class="card-item__id">#${card.id}</span>
                <span class="card-badge card-badge--${card.type === 'Visa' ? 'visa' : 'mc'}">${card.type}</span>
            </div>
            <div class="card-item__number">${card.number}</div>
            <div class="card-item__holder">Kart sahibi: <strong>${card.holder}</strong></div>
            <div class="card-item__balance">
                ${Number(card.balance).toFixed(2)} <span>AZN</span>
            </div>
            <div class="card-item__actions">
                <button class="btn btn--danger btn--sm" onclick="deleteCard(${card.id})">🗑 Sil</button>
            </div>
        </div>
    `).join('');
}

// ===== FETCH ALL CARDS =====
async function fetchCards() {
    try {
        const res = await fetch(API);
        const json = await res.json();
        renderCards(json.data);
    } catch (err) {
        showToast('Kartlar yüklənə bilmədi', 'error');
    }
}

// ===== DELETE CARD =====
async function deleteCard(id) {
    if (!confirm(`ID ${id} olan kartı silmək istəyirsiniz?`)) return;
    try {
        const res = await fetch(`${API}/${id}`, { method: 'DELETE' });
        const json = await res.json();
        if (json.success) {
            showToast('Kart silindi ✓');
            fetchCards();
        } else {
            showToast(json.message, 'error');
        }
    } catch (err) {
        showToast('Xəta baş verdi', 'error');
    }
}

// ===== ADD CARD FORM =====
document.getElementById('btn-add').addEventListener('click', () => {
    document.getElementById('add-form').classList.toggle('hidden');
});

document.getElementById('btn-cancel').addEventListener('click', () => {
    document.getElementById('add-form').classList.add('hidden');
    clearForm();
});

document.getElementById('btn-submit').addEventListener('click', async () => {
    const holder  = document.getElementById('f-holder').value.trim();
    const number  = document.getElementById('f-number').value.trim();
    const type    = document.getElementById('f-type').value;
    const balance = parseFloat(document.getElementById('f-balance').value) || 0;

    if (!holder || !number) {
        showToast('Ad və kart nömrəsi mütləqdir', 'error');
        return;
    }

    try {
        const res = await fetch(API, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ holder, number, type, balance })
        });
        const json = await res.json();
        if (json.success) {
            showToast('Kart əlavə edildi ✓');
            document.getElementById('add-form').classList.add('hidden');
            clearForm();
            fetchCards();
        } else {
            showToast(json.message, 'error');
        }
    } catch (err) {
        showToast('Xəta baş verdi', 'error');
    }
});

// Kart nömrəsi avtomatik formatlama
document.getElementById('f-number').addEventListener('input', (e) => {
    let val = e.target.value.replace(/\D/g, '').substring(0, 16);
    e.target.value = val.match(/.{1,4}/g)?.join('-') || val;
});

function clearForm() {
    document.getElementById('f-holder').value = '';
    document.getElementById('f-number').value = '';
    document.getElementById('f-balance').value = '';
    document.getElementById('f-type').value = 'Visa';
}

// ===== COPY CODE =====
function copyCode() {
    const code = document.getElementById('code-example').textContent;
    navigator.clipboard.writeText(code).then(() => showToast('Kopyalandı ✓'));
}

// ===== INIT =====
fetchCards();
