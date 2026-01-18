# Turkish Checkers Game (Türk Daması) 🎯

Bu proje, **Patika.dev Redux** eğitiminin *Advanced* bitirme ödevi kapsamında geliştirilmiştir.  
React + Redux Toolkit kullanarak **aynı cihazda 2 kişinin oynayabileceği** bir Türk Daması oyunu yapılmıştır.

---

## 🚀 Özellikler

- ✅ **2 kişi aynı cihazda oynar** (Beyaz / Siyah sıra ile)
- ✅ Taş seçme ve hamle yapma
- ✅ **Gidilebilir kareleri highlight (yeşil nokta)** ile gösterme
- ✅ Normal taş hareketleri:
  - İleri (rakibe doğru) 1 kare
  - Sağ / Sol 1 kare
- ✅ Yeme (capture) mekanizması
- ✅ Terfi sistemi (**son sıraya ulaşınca KING / Kral olur**)
- ✅ Oyun bitince kazananı gösterir
- ✅ **Yeniden Başlat** butonu ile oyun sıfırlanabilir

---

## 🧠 Kullanılan Teknolojiler

- React
- Redux Toolkit
- React-Redux
- Vite
- CSS

---

## 📁 Klasör Yapısı


src/
  components/
    Board.jsx
    Header.jsx
    ResultBox.jsx
  features/
    checkersSlice.js
    constants.js
    selectors.js
  pages/
    Home.jsx
  redux/
    store.js
  style/
    Board.css
    Header.css
    Result.css

# Not: 
- features/ yapısı Redux Toolkit’te daha ölçeklenebilir bir düzen sağlamak için kullanıldı.

- Bu proje eğitim/ödev amaçlıdır ve Türk Daması kuralları temel alınarak geliştirilmiştir.