/**
 * JAVASCRIPT UNTUK LKS CLOUD COMPUTING
 * Nama: Angel Fredericha - SMK Anwarul Maliki
 */

// ========================================
// 1. LOGGING SYSTEM (Poin Plus Monitoring)
// ========================================
function appLog(type, message) {
    const time = new Date().toLocaleTimeString('id-ID');
    console.log(`%c[${time}] [${type}] ${message}`, 
    type === 'SUCCESS' ? 'color: green; font-weight: bold' : 'color: blue');
}

// ========================================
// 2. FETCH API (Quote of the Day)
// ========================================
async function fetchQuote() {
    const quoteText = document.getElementById('quote-text');
    try {
        // Mengambil data dari API publik
        const response = await fetch('https://api.allorigins.win/get?url=' + encodeURIComponent('https://zenquotes.io/api/random'));
        const data = await response.json();
        const finalData = JSON.parse(data.contents);
        
        quoteText.innerText = `"${finalData[0].q}"`;
        appLog('SUCCESS', 'Berhasil mengambil quote dari API');
    } catch (error) {
        quoteText.innerText = "Gagal memuat quote, periksa koneksi internet.";
        appLog('ERROR', 'Gagal Fetch API');
    }
}

// ========================================
// 3. CRUD LOCALSTORAGE (Catatan Sederhana)
// ========================================
function addNote() {
    const input = document.getElementById('note-input');
    const notesList = document.getElementById('notes-list');

    if (input.value.trim() === "") return;

    // Buat elemen list baru
    const li = document.createElement('li');
    li.innerHTML = `${input.value} <button onclick="this.parentElement.remove(); saveNotes();" style="color:red; cursor:pointer;">[Hapus]</button>`;
    notesList.appendChild(li);

    appLog('SUCCESS', `Catatan ditambahkan: ${input.value}`);
    input.value = "";
    saveNotes();
}

function saveNotes() {
    const notes = document.getElementById('notes-list').innerHTML;
    localStorage.setItem('angel_notes', notes);
}

function loadNotes() {
    const savedNotes = localStorage.getItem('angel_notes');
    if (savedNotes) {
        document.getElementById('notes-list').innerHTML = savedNotes;
        appLog('INFO', 'Catatan lama dimuat dari LocalStorage');
    }
}

// ========================================
// 4. INISIALISASI SAAT HALAMAN DIBUKA
// ========================================
document.addEventListener('DOMContentLoaded', () => {
    appLog('INFO', 'Aplikasi Angel Fredericha dimulai');
    
    // Jalankan fitur
    fetchQuote();
    loadNotes();

    // Pasang event klik pada tombol jika ada di index.html
    const btnAdd = document.getElementById('add-note-btn');
    if(btnAdd) btnAdd.onclick = addNote;

    const btnQuote = document.getElementById('new-quote-btn');
    if(btnQuote) btnQuote.onclick = fetchQuote;
});