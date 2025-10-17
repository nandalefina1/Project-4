// Memastikan script berjalan setelah seluruh halaman dimuat
window.addEventListener('DOMContentLoaded', () => {

    // 1. MENDAPATKAN REFERENSI ELEMEN DARI HTML
    const startButton = document.getElementById('startButton');
    const statusText = document.getElementById('status');
    const textOutput = document.getElementById('text-output');
    const signOutput = document.getElementById('sign-output');

    // 2. MENYIAPKAN API PENGENALAN UCAPAN (SPEECH RECOGNITION)
    // Cek apakah browser mendukung API ini (webkit untuk Chrome/Safari)
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    
    // Jika browser tidak mendukung, tampilkan pesan error dan hentikan script
    if (!SpeechRecognition) {
        statusText.textContent = 'Maaf, browser Anda tidak mendukung fitur pengenalan suara.';
        startButton.disabled = true;
        return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = 'id-ID'; // Set bahasa ke Bahasa Indonesia
    recognition.interimResults = false; // Hanya ambil hasil akhir yang sudah pasti
    recognition.continuous = false; // Berhenti setelah satu kalimat selesai

    let isListening = false;

    // 3. DATABASE VISUAL BAHASA ISYARAT (BISINDO/SIBI)
    // **PENTING**: Anda harus menyediakan file gambar ini di folder /images
    // Nama file harus sama persis dengan kunci di bawah ini (contoh: 'halo.png', 'a.png').
    // Gunakan format .png atau .gif
    const signMap = {
        'halo': 'images/halo.png',
        'selamat': 'images/selamat.png',
        'pagi': 'images/pagi.png',
        'siang': 'images/siang.png',
        'sore': 'images/sore.png',
        'malam': 'images/malam.png',
        'terima': 'images/terima.png',
        'kasih': 'images/kasih.png',
        'terima kasih': 'images/terima_kasih.png',
        'apa': 'images/apa.png',
        'kabar': 'images/kabar.png',
        'saya': 'images/saya.png',
        'kamu': 'images/kamu.png',
        // Alfabet untuk mengeja kata yang tidak dikenal
        'a': 'images/a.png', 'b': 'images/b.png', 'c': 'images/c.png',
        'd': 'images/d.png', 'e': 'images/e.png', 'f': 'images/f.png',
        'g': 'images/g.png', 'h': 'images/h.png', 'i': 'images/i.png',
        'j': 'images/j.png', 'k': 'images/k.png', 'l': 'images/l.png',
        'm': 'images/m.png', 'n': 'images/n.png', 'o': 'images/o.png',
        'p': 'images/p.png', 'q': 'images/q.png', 'r': 'images/r.png',
        's': 'images/s.png', 't': 'images/t.png', 'u': 'images/u.png',
        'v': 'images/v.png', 'w': 'images/w.png', 'x': 'images/x.png',
        'y': 'images/y.png', 'z': 'images/z.png'
    };

    // 4. FUNGSI UNTUK MENAMPILKAN VISUAL ISYARAT
    const displaySigns = (text) => {
        signOutput.innerHTML = ''; // Kosongkan area output sebelumnya
        const words = text.toLowerCase().split(' ');

        words.forEach(word => {
            // Cek jika ada isyarat untuk satu kata penuh
            if (signMap[word]) {
                const img = document.createElement('img');
                img.src = signMap[word];
                img.alt = word;
                img.className = 'sign-image';
                signOutput.appendChild(img);
            } else {
                // Jika tidak ada, eja kata per huruf (finger-spelling)
                const wordContainer = document.createElement('div');
                wordContainer.className = 'word-container';
                
                for (const char of word) {
                    if (signMap[char]) {
                        const img = document.createElement('img');
                        img.src = signMap[char];
                        img.alt = char;
                        img.className = 'sign-image';
                        wordContainer.appendChild(img);
                    }
                }
                signOutput.appendChild(wordContainer);
            }
        });
    };

    // 5. EVENT LISTENER UNTUK TOMBOL
    startButton.addEventListener('click', () => {
        if (!isListening) {
            recognition.start();
        } else {
            recognition.stop();
        }
    });

    // 6. EVENT HANDLER UNTUK PROSES PENGENALAN UCAPAN
    recognition.onstart = () => {
        isListening = true;
        statusText.textContent = 'Mendengarkan...';
        startButton.classList.add('listening');
        textOutput.textContent = '...';
        signOutput.innerHTML = '';
    };

    recognition.onend = () => {
        isListening = false;
        statusText.textContent = 'Ketuk mikrofon untuk mulai berbicara';
        startButton.classList.remove('listening');
    };

    recognition.onerror = (event) => {
        statusText.textContent = 'Error: ' + event.error;
    };

    recognition.onresult = (event) => {
        // Ambil hasil transkrip dari ucapan
        const transcript = event.results[0][0].transcript;
        
        // Tampilkan teks yang diperbesar
        textOutput.textContent = transcript;

        // Tampilkan visual isyarat
        displaySigns(transcript);
    };
});
