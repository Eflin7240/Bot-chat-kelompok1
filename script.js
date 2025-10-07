const chatMessages = document.getElementById('chatMessages');
const userInput = document.getElementById('userInput');
const typingIndicator = document.getElementById('typingIndicator');

// Database pengetahuan chatbot
const knowledge = {
    'html': {
        definition: 'HTML (HyperText Markup Language) adalah bahasa markup standar untuk membuat halaman web. HTML mendeskripsikan struktur halaman web menggunakan markup.',
        code: '&lt;!DOCTYPE html&gt;\n&lt;html&gt;\n  &lt;head&gt;\n    &lt;title&gt;Judul Halaman&lt;/title&gt;\n  &lt;/head&gt;\n  &lt;body&gt;\n    &lt;h1&gt;Ini heading&lt;/h1&gt;\n    &lt;p&gt;Ini paragraf&lt;/p&gt;\n  &lt;/body&gt;\n&lt;/html&gt;'
    },
    'css': {
        definition: 'CSS (Cascading Style Sheets) adalah bahasa stylesheet untuk mendesain tampilan halaman web. CSS mengatur warna, font, layout, dan aspek visual lainnya.',
        code: '/* Selector CSS */\nh1 {\n  color: blue;\n  font-size: 24px;\n}\n\n.class-name {\n  background: white;\n  padding: 10px;\n}'
    },
    'tag': {
        heading: '&lt;h1&gt; sampai &lt;h6&gt; - Heading/Judul',
        paragraph: '&lt;p&gt; - Paragraf',
        link: '&lt;a href="url"&gt; - Link/Tautan',
        image: '&lt;img src="gambar.jpg"&gt; - Gambar',
        div: '&lt;div&gt; - Container/Pembungkus',
        span: '&lt;span&gt; - Inline container',
        ul: '&lt;ul&gt; dan &lt;li&gt; - List tidak berurut',
        ol: '&lt;ol&gt; dan &lt;li&gt; - List berurut',
        table: '&lt;table&gt;, &lt;tr&gt;, &lt;td&gt; - Tabel',
        form: '&lt;form&gt;, &lt;input&gt;, &lt;button&gt; - Form'
    },
    'selector': {
        element: 'h1 { } - Selector elemen',
        class: '.nama-class { } - Selector class',
        id: '#nama-id { } - Selector ID',
        universal: '* { } - Selector universal',
        descendant: 'div p { } - Selector descendant',
        child: 'div > p { } - Selector child',
        pseudo: 'a:hover { } - Pseudo-class'
    },
    'tutorial': {
        paragraph: {
            title: 'Cara Membuat Paragraf',
            content: 'Gunakan tag &lt;p&gt; untuk membuat paragraf. Tag ini otomatis memberi jarak atas dan bawah.',
            code: '&lt;p&gt;Ini adalah paragraf pertama.&lt;/p&gt;\n&lt;p&gt;Ini adalah paragraf kedua.&lt;/p&gt;'
        },
        heading: {
            title: 'Cara Membuat Judul/Heading',
            content: 'Ada 6 level heading dari h1 (terbesar) sampai h6 (terkecil). h1 untuk judul utama, h2 untuk sub judul, dst.',
            code: '&lt;h1&gt;Judul Utama&lt;/h1&gt;\n&lt;h2&gt;Sub Judul&lt;/h2&gt;\n&lt;h3&gt;Sub Sub Judul&lt;/h3&gt;'
        },
        link: {
            title: 'Cara Membuat Link/Tautan',
            content: 'Gunakan tag &lt;a&gt; dengan atribut href untuk membuat link.',
            code: '&lt;a href="https://google.com"&gt;Klik di sini&lt;/a&gt;\n&lt;a href="halaman.html"&gt;Halaman Lain&lt;/a&gt;\n&lt;a href="#bagian"&gt;Ke Bagian&lt;/a&gt;'
        },
        image: {
            title: 'Cara Menambahkan Gambar',
            content: 'Gunakan tag &lt;img&gt; dengan atribut src (sumber gambar) dan alt (teks alternatif).',
            code: '&lt;img src="foto.jpg" alt="Deskripsi foto"&gt;\n&lt;img src="images/logo.png" width="200"&gt;'
        },
        list: {
            title: 'Cara Membuat List/Daftar',
            content: 'Gunakan &lt;ul&gt; untuk list tidak berurut (bullet) atau &lt;ol&gt; untuk list berurut (angka). Item list gunakan &lt;li&gt;.',
            code: '&lt;ul&gt;\n  &lt;li&gt;Item 1&lt;/li&gt;\n  &lt;li&gt;Item 2&lt;/li&gt;\n&lt;/ul&gt;\n\n&lt;ol&gt;\n  &lt;li&gt;Pertama&lt;/li&gt;\n  &lt;li&gt;Kedua&lt;/li&gt;\n&lt;/ol&gt;'
        },
        table: {
            title: 'Cara Membuat Tabel',
            content: 'Gunakan &lt;table&gt; untuk tabel, &lt;tr&gt; untuk baris, &lt;th&gt; untuk header, dan &lt;td&gt; untuk data.',
            code: '&lt;table&gt;\n  &lt;tr&gt;\n    &lt;th&gt;Nama&lt;/th&gt;\n    &lt;th&gt;Umur&lt;/th&gt;\n  &lt;/tr&gt;\n  &lt;tr&gt;\n    &lt;td&gt;Budi&lt;/td&gt;\n    &lt;td&gt;25&lt;/td&gt;\n  &lt;/tr&gt;\n&lt;/table&gt;'
        },
        form: {
            title: 'Cara Membuat Form',
            content: 'Gunakan &lt;form&gt; sebagai pembungkus, &lt;input&gt; untuk input field, &lt;button&gt; untuk tombol.',
            code: '&lt;form&gt;\n  &lt;input type="text" placeholder="Nama"&gt;\n  &lt;input type="email" placeholder="Email"&gt;\n  &lt;button type="submit"&gt;Kirim&lt;/button&gt;\n&lt;/form&gt;'
        },
        styling: {
            title: 'Cara Memberi Style CSS',
            content: 'Ada 3 cara: Inline (di tag), Internal (di &lt;style&gt;), External (file .css terpisah).',
            code: '&lt;!-- Inline --&gt;\n&lt;p style="color: red;"&gt;Teks merah&lt;/p&gt;\n\n&lt;!-- Internal --&gt;\n&lt;style&gt;\n  p { color: blue; }\n&lt;/style&gt;\n\n&lt;!-- External --&gt;\n&lt;link rel="stylesheet" href="style.css"&gt;'
        },
        layout: {
            title: 'Cara Membuat Layout',
            content: 'Gunakan &lt;div&gt; untuk membagi bagian, tambahkan class/id, lalu style dengan CSS.',
            code: '&lt;div class="header"&gt;Header&lt;/div&gt;\n&lt;div class="content"&gt;Konten&lt;/div&gt;\n&lt;div class="footer"&gt;Footer&lt;/div&gt;\n\nCSS:\n.header { background: blue; }\n.content { padding: 20px; }\n.footer { background: gray; }'
        },
        color: {
            title: 'Cara Mengatur Warna',
            content: 'Gunakan property color untuk warna teks, background-color untuk warna latar. Bisa pakai nama, hex, rgb, atau rgba.',
            code: 'p { color: red; }\n\nh1 {\n  color: #3498db;\n  background-color: #f0f0f0;\n}\n\ndiv {\n  background-color: rgb(52, 152, 219);\n}'
        },
        font: {
            title: 'Cara Mengatur Font/Huruf',
            content: 'Gunakan font-family untuk jenis font, font-size untuk ukuran, font-weight untuk ketebalan.',
            code: 'p {\n  font-family: Arial, sans-serif;\n  font-size: 16px;\n  font-weight: bold;\n}\n\nh1 {\n  font-size: 32px;\n  font-style: italic;\n}'
        },
        spacing: {
            title: 'Cara Mengatur Jarak (Margin & Padding)',
            content: 'Margin untuk jarak luar elemen, padding untuk jarak dalam elemen.',
            code: 'div {\n  margin: 20px;\n  padding: 15px;\n}\n\np {\n  margin-top: 10px;\n  margin-bottom: 10px;\n  padding-left: 20px;\n}'
        }
    }
};

function sendMessage() {
    const message = userInput.value.trim();
    if (message === '') return;

    addMessage(message, 'user');
    userInput.value = '';

    showTyping();
    setTimeout(() => {
        const response = generateResponse(message);
        hideTyping();
        addMessage(response, 'bot');
    }, 1000);
}

function sendSuggestion(text) {
    userInput.value = text;
    sendMessage();
}

function addMessage(text, sender) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}`;
    
    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    contentDiv.innerHTML = text;
    
    messageDiv.appendChild(contentDiv);
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function showTyping() {
    typingIndicator.classList.add('active');
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function hideTyping() {
    typingIndicator.classList.remove('active');
}

function generateResponse(message) {
    const msg = message.toLowerCase();
    
    if (msg.includes('html') && msg.includes('apa')) {
        return knowledge.html.definition + 
               '<div class="code-example">Contoh:<br>' + knowledge.html.code + '</div>';
    }
    
    if (msg.includes('css') && msg.includes('apa')) {
        return knowledge.css.definition + 
               '<div class="code-example">Contoh:<br>' + knowledge.css.code + '</div>';
    }
    
    if (msg.includes('tag')) {
        let response = '<strong>Tag HTML Dasar:</strong><br><br>';
        for (let key in knowledge.tag) {
            response += `• ${knowledge.tag[key]}<br>`;
        }
        return response;
    }
    
    if (msg.includes('selector')) {
        let response = '<strong>Selector CSS:</strong><br><br>';
        for (let key in knowledge.selector) {
            response += `• ${knowledge.selector[key]}<br>`;
        }
        return response;
    }
    
    if (msg.includes('h1') || msg.includes('heading')) {
        return 'Tag <strong>&lt;h1&gt;</strong> digunakan untuk heading/judul utama. Ada 6 level heading dari h1 (terbesar) hingga h6 (terkecil).' +
               '<div class="code-example">&lt;h1&gt;Judul Utama&lt;/h1&gt;<br>&lt;h2&gt;Sub Judul&lt;/h2&gt;</div>';
    }
    
    if (msg.includes('div')) {
        return 'Tag <strong>&lt;div&gt;</strong> adalah container block-level untuk mengelompokkan elemen HTML lainnya. Sangat berguna untuk layout.' +
               '<div class="code-example">&lt;div class="container"&gt;<br>  &lt;h1&gt;Judul&lt;/h1&gt;<br>  &lt;p&gt;Konten&lt;/p&gt;<br>&lt;/div&gt;</div>';
    }
    
    if (msg.includes('class')) {
        return 'Class adalah atribut untuk memberikan nama pada elemen HTML. Bisa digunakan berkali-kali pada banyak elemen. Dalam CSS, gunakan titik (.) untuk selector class.' +
               '<div class="code-example">HTML: &lt;div class="box"&gt;&lt;/div&gt;<br>CSS: .box { color: red; }</div>';
    }
    
    if (msg.includes('id')) {
        return 'ID adalah atribut unik untuk satu elemen HTML. Dalam CSS, gunakan tanda pagar (#) untuk selector ID.' +
               '<div class="code-example">HTML: &lt;div id="header"&gt;&lt;/div&gt;<br>CSS: #header { background: blue; }</div>';
    }
    
    if (msg.includes('terima kasih') || msg.includes('thanks')) {
        return 'Sama-sama! Senang bisa membantu. Ada yang ingin ditanyakan lagi? 😊';
    }
    
    return 'Maaf, saya belum mengerti pertanyaan Anda. Coba tanya tentang:<br>' +
           '• Apa itu HTML?<br>' +
           '• Apa itu CSS?<br>' +
           '• Tag HTML (h1, div, p, dll)<br>' +
           '• Selector CSS<br>' +
           '• Class dan ID';
}

// Event listener untuk Enter key
userInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        sendMessage();
    }
});