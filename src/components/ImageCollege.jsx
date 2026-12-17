import "../styles/imageCollege.css";

const ImageCollege = ({ products, showLabels = true }) => (
  <div className={`gallery gallery--count-${products.length}`}>
    {products.slice(0, 6).map((item, index) => (
      <div className={`product product${index + 1}`} key={item.id}>
        <img src={item.image} alt={`Jute tote bag ${item.name}`} loading="lazy" decoding="async" />
        {showLabels && <p>{item.name}</p>}
      </div>
    ))}
  </div>
);

export default ImageCollege;
