import React, { useState } from "react";
function App() {
  const [photos, setPhotos] = useState([]);
  async function handleClick() {
    const API_KEY = import.meta.env.VITE_API_KEY;
    const url = `https://apis.data.go.kr/B551011/PhokoAwrdService/phokoAwrdSyncList?serviceKey=${API_KEY}&numOfRows=10&pageNo=1&MobileOS=ETC&MobileApp=AppTest&arrange=C&showflag=1&_type=json`;

    const response = await fetch(url);
    const data = await response.json();
    const items = data?.response?.body?.items?.item;
    if (!items) {
      console.error("API 오류 응답:", data);
      alert("사진을 불러오지 못했습니다. 콘솔을 확인하세요.");
      return;
    }
    setPhotos(items);
  }

  return (
    <>
      <div>
        <h1>관광공모전 수상작 정보</h1>
        <button onClick={handleClick}>불러오기</button>
        {photos.map((photo, index) => (
          <div key={index}>
            <h2>{photo.koTitle}</h2>
            <p>{photo.photoDesc}</p>
            <p>{photo.filmDay}</p>
            <p>{photo.koFilmst}</p>
            <img src={photo.orgImage?.replace(/^http:/, "https:")} alt={photo.koTitle} />
          </div>
        ))}
      </div>
    </>
  );
}

export default App;
