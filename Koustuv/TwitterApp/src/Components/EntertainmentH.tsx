import React, { useState, useEffect } from 'react';
import '../../node_modules/bootstrap/dist/css/bootstrap.min.css';
import CardComponent from './CardComponent';
import './cardcomp.css';

interface NewsArticle {
  title: string;
  urlToImage: string;
  url: string;
}

const EntertainmentH = () => {
  const [news, setNews] = useState<NewsArticle[]>([]);
  const [searchQuery, setSearchQuery] = useState<string>('us');

  useEffect(() => {
    if (searchQuery) {
      fetchNews('Entertainment');
    }
  }, [searchQuery]);

  const fetchNews = (category:any) => {
    fetch(`https://newsapi.org/v2/top-headlines?country=${searchQuery}&category=${category}&apiKey=3ffbca09c78c4a1593263d79ee19088b`)
      .then(response => response.json())
      .then(data => {
        setNews(data.articles);
      })
      .catch(error => {
        console.error('Error fetching news:', error);
      });
  };

  const handleSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(event.target.value);
  };

  const cards = [
    { buttonproperty: "btn btn-success" },
    { buttonproperty: "btn btn-primary" },
    { buttonproperty: "btn btn-info" },
    { buttonproperty: "btn btn-warning" },
    { buttonproperty: "btn btn-danger" }
  ];

  const evenNewsLength = Math.floor(news.length / 2) * 2;

  const handleCardClick = () => {
    // Default no-op function
    console.log("Card clicked");
  };

  return (
    <div style={{ width: "75%", backgroundColor: "black", position: "absolute", right: "0" }}>
      <div className="feed__header">
        <h2>News</h2>
        <div className="top-bar" style={{ backgroundColor: "#fff" }}>
          <div className="logo">
            <img src="https://images-platform.99static.com//zZYIVlZ4GdMO8V2sC6ZVU9QUPuA=/254x237:1781x1764/fit-in/500x500/99designs-contests-attachments/130/130752/attachment_130752608" alt="logo" />
          </div>
          <div className="search-bar">
            <input
              type="text"
              value={searchQuery}
              onChange={handleSearch}
              placeholder="Enter country name..."
            />
          </div>
        </div>
        <div className="container" style={{ backgroundColor: "#fff" }}>
          {[...Array(evenNewsLength / 2)].map((_, index) => (
            <div key={index} className="row mb-3" style={{ backgroundColor: "#fff" }}>
              {[0, 1].map((cardIndex) => (
                <div key={cardIndex} className="col-md-6" style={{ backgroundColor: "#fff", marginRight: "-130px" }}>
                  <CardComponent
                    title="News"
                    captiontext="BREAKING NEWS"
                    text={news.length > index * 2 + cardIndex ? news[index * 2 + cardIndex].title : "Loading.."}
                    buttonproperty={cards[index * 2 + cardIndex]?.buttonproperty}
                    image={news.length > index * 2 + cardIndex ? news[index * 2 + cardIndex].urlToImage : ""}
                    onClick={handleCardClick} // Pass handleCardClick as onClick handler
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default EntertainmentH;
