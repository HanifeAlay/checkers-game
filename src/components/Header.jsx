import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { restartGame } from "../features/checkersSlice";
import "../style/Header.css"; // header stil dosyası

function Header() {
  // Redux'tan verileri okuyoruz 
  const { turn, winner } = useSelector((state) => state.checkers);

  // Restart butonuna basınca action göndermek için
  const dispatch = useDispatch();

  // Buton tıklanınca oyunu sıfırla
  const handleRestart = () => {
    dispatch(restartGame());
  };

  return (
    <header className="header">
      {/* Sol kısım: Başlık + durum */}
      <div className="header__left">
        <h1 className="header__title">Turkish Checkers</h1>

        {/* winner varsa kazanan yaz, yoksa sırayı yaz */}
        {!winner ? (
          <p className="header__status">
            Sıra: <b>{turn === "white" ? "Beyaz" : "Siyah"}</b>
          </p>
        ) : (
          <p className="header__status header__status--win">
            Kazanan: <b>{winner === "white" ? "Beyaz" : "Siyah"}</b> 🎉
          </p>
        )}
      </div>

      {/* Sağ kısım: restart butonu */}
      <div className="header__right">
        <button className="header__btn" onClick={handleRestart}>
          Yeniden Başlat
        </button>
      </div>
    </header>
  );
}

export default Header;
