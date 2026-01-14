interface listData {
    title: string;
    text: string;
    captiontext: string;
    buttonproperty: string;
    image: string;
    onClick: () => void; // Add onClick prop
  }
  
  const CardComponent2 = ({ title, text, captiontext, buttonproperty, image, onClick }: listData) => {
    return (
      <div className="card" style={{ width: "10rem" ,padding:"35px"}}>
        {image && <img src={image} className="card-img-top" alt="Card image" />} {/* Check if image exists */}
        <div className="card-body" style={{width:"25rem"}}>
          <h5 className="card-title">{title}</h5>
          <p className="card-text">{text}</p>
          <button className={buttonproperty} onClick={onClick}> {/* Use button instead of anchor tag */}
            {captiontext}
          </button>
        </div>
      </div>
    );
  };
  
  export default CardComponent2;
  