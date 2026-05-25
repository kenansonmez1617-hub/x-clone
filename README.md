<h1 align="center">𝕏 X Clone</h1>

<p align="center">
React ve Firebase kullanılarak geliştirilmiş modern bir Twitter/X klonu uygulamasıdır.
Gerçek zamanlı gönderi paylaşımı, medya yükleme ve kullanıcı kimlik doğrulama özellikleri sunar.
</p>

<hr>

<h2>📌 Proje Amacı</h2>

<p>
Bu proje, Firebase servisleri, gerçek zamanlı veri yönetimi ve modern React mimarisi ile
sosyal medya uygulaması geliştirme pratiği yapmak amacıyla hazırlanmıştır.
</p>

<ul>
<li>Gerçek zamanlı gönderi sistemi geliştirme</li>
<li>Firebase Authentication kullanımı</li>
<li>Firebase Storage ile medya yükleme</li>
<li>Cloud Firestore ile veri yönetimi</li>
<li>Modern kullanıcı arayüzü geliştirme</li>
<li>Responsive tasarım pratiği</li>
<li>Frontend proje mimarisi oluşturma</li>
</ul>

<hr>

<h2>🛠️ Kullanılan Teknolojiler</h2>

<ul>
<li>React</li>
<li>Firebase</li>
<li>Firebase Authentication</li>
<li>Cloud Firestore</li>
<li>Firebase Storage</li>
<li>React Router DOM</li>
<li>TailwindCSS v4</li>
<li>Vite</li>
<li>JavaScript (ES6+)</li>
<li>React Toastify</li>
<li>Day.js</li>
</ul>

<hr>

<h2>✨ Öne Çıkan Özellikler</h2>

<ul>
<li>Google ile giriş sistemi</li>
<li>Email ve şifre ile kayıt / giriş sistemi</li>
<li>Email doğrulama sistemi</li>
<li>Şifre sıfırlama özelliği</li>
<li>Gerçek zamanlı gönderi akışı</li>
<li>Resim, video ve ses dosyası yükleme</li>
<li>Gönderi beğenme sistemi</li>
<li>Gönderi düzenleme ve silme</li>
<li>Protected route yapısı</li>
<li>Responsive tasarım</li>
<li>Modern ve minimal kullanıcı arayüzü</li>
<li>Firebase tabanlı veri yönetimi</li>
<li>Component bazlı proje mimarisi</li>
</ul>

<hr>

<h2>📂 Proje Yapısı</h2>

<pre>
x-clone/
│
├── public/
│   ├── default-avatar.png
│   ├── google-logo.png
│   └── x-logo.webp
│
├── src/
│   ├── components/
│   │   ├── auth/
│   │   │   ├── auth-form.jsx
│   │   │   ├── auth-toggle.jsx
│   │   │   ├── email-input.jsx
│   │   │   ├── forgot-password.jsx
│   │   │   ├── google-button.jsx
│   │   │   ├── password-input.jsx
│   │   │   ├── protected.jsx
│   │   │   └── submit-button.jsx
│   │   │
│   │   ├── home/
│   │   │   ├── aside.jsx
│   │   │   ├── main.jsx
│   │   │   └── nav.jsx
│   │   │
│   │   ├── loader/
│   │   │   ├── index.jsx
│   │   │   └── page-loader.jsx
│   │   │
│   │   ├── modal/
│   │   │   ├── edit-modal.jsx
│   │   │   ├── index.jsx
│   │   │   └── reset-modal.jsx
│   │   │
│   │   ├── post-form/
│   │   │   ├── form-actions.jsx
│   │   │   ├── post-form.jsx
│   │   │   ├── preview.jsx
│   │   │   └── text-area.jsx
│   │   │
│   │   ├── post-list/
│   │   │   ├── buttons.jsx
│   │   │   ├── content.jsx
│   │   │   ├── dropdown.jsx
│   │   │   ├── post.jsx
│   │   │   ├── post-list.jsx
│   │   │   └── user-info.jsx
│   │   │
│   │   └── shared/
│   │       └── user-avatar.jsx
│   │
│   ├── firebase/
│   │   ├── deleteFile.js
│   │   ├── index.js
│   │   └── uploadFile.js
│   │
│   ├── pages/
│   │   ├── auth/
│   │   │   └── index.jsx
│   │   └── home/
│   │       └── index.jsx
│   │
│   ├── utils/
│   │   ├── constants.jsx
│   │   └── helpers.js
│   │
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
│
├── .env
├── .gitignore
├── index.html
├── package.json
├── image.png
├── image.gif
└── README.md
</pre>

<hr>

<h2>📸 Proje Önizleme</h2>

<p align="center">
<img src="image.png" width="90%">
</p>

<hr>

<h2>🎥 Demo (GIF)</h2>

<p align="center">
<img src="image.gif" width="90%">
</p>

<hr>

<h2>🚀 Kurulum</h2>

<p>Projeyi klonlayın:</p>

<pre>
git clone https://github.com/kenansonmez1617-hub/x-clone.git
</pre>

<p>Proje klasörüne girin:</p>

<pre>
cd x-clone
</pre>

<p>Bağımlılıkları yükleyin:</p>

<pre>
npm install
</pre>

<p>Projeyi çalıştırın:</p>

<pre>
npm run dev
</pre>

<hr>

<h2>⚙️ Firebase Yapılandırması</h2>

<p>
Projede Firebase Authentication, Cloud Firestore ve Firebase Storage kullanılmaktadır.
</p>

<p><strong>.env</strong> dosyası oluşturun:</p>

<pre>
VITE_API_KEY=your_api_key
VITE_AUTH_DOMAIN=your_auth_domain
VITE_PROJECT_ID=your_project_id
VITE_STORAGE_BUCKET=your_storage_bucket
VITE_MESSAGING_SENDER_ID=your_sender_id
VITE_APP_ID=your_app_id
</pre>

<hr>

<h2>🔮 Geliştirilebilir Özellikler</h2>

<ul>
<li>Profil sayfası ve profil fotoğrafı yükleme</li>
<li>Yorum / yanıt sistemi</li>
<li>Retweet özelliği</li>
<li>Bildirim sistemi</li>
<li>Kullanıcı takip sistemi</li>
<li>Mesajlaşma özelliği</li>
<li>Dark / Light Mode</li>
<li>Arama özelliği</li>
<li>Mobil uygulama versiyonu</li>
</ul>

<hr>

<h2>🌐 GitHub Repository</h2>

<p>
Repository Linki:<br>
<a href="https://github.com/kenansonmez1617-hub/x-clone" target="_blank">
https://github.com/kenansonmez1617-hub/x-clone
</a>
</p>

<hr>

<h2>👨‍💻 Geliştirici</h2>

<p>
<strong>Kenan Sönmez</strong><br>
Frontend Developer
</p>

<p>
GitHub:<br>
<a href="https://github.com/kenansonmez1617-hub" target="_blank">
https://github.com/kenansonmez1617-hub
</a>
</p>

<p>
LinkedIn:<br>
<a href="https://www.linkedin.com/in/kenan-sonmez" target="_blank">
https://www.linkedin.com/in/kenan-sonmez
</a>
</p>

<hr>

<h2>📄 Lisans</h2>

<p>
Bu proje eğitim ve portfolyo amaçlı geliştirilmiştir.
İncelenebilir ve geliştirilebilir.
</p>

<hr>

<p align="center">
⭐ Projeyi beğendiyseniz GitHub üzerinden yıldız bırakabilirsiniz.
</p>
