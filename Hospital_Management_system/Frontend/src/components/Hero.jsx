import hero from "../assets/hero.jpg"
const Hero = ({ title, imageUrl }) => {
  return (
    <>
      <div className="hero container">
        <div className="banner">
          <h1>{title}</h1>
          <p>
            THIS IS OUR GRADUATION PROJECT  . Providing high- quality patient 
            care require more than just medical expertise ;
            it demand seamless and organized management system 
            our projects focus on revolutionizing te patient 
            journey through an integrated digital platform. from
            appointment scheduling to record managementnt.
          
          </p>
        </div>
        <div className="banner">
          <img src={hero} alt="hero" className="animated-image" />
          <span>
            <img src={hero} alt="hero" />
          </span>
        </div>
      </div>
    </>
  );
};

export default Hero;