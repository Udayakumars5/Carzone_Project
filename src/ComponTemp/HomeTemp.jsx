import React, { useEffect, useState } from "react";
import Carousel from "react-bootstrap/Carousel";
import { FiZap } from "react-icons/fi";
import { FaUserAlt, FaUsers } from "react-icons/fa";
import { BsFillFuelPumpFill } from "react-icons/bs";
import { IoSpeedometer } from "react-icons/io5";
import { SiNissan } from "react-icons/si";

const HomeTemp = () => {
  const [Cars, setCars] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3001/car/GetAllCarDetails")
      .then((res) => res.json())
      .then((data) => {
        // handle both {cars: [...]} or [...] response
        const carData = Array.isArray(data) ? data : data.cars || [];
        setCars(carData);
        console.log("Fetched cars:", carData);
      })
      .catch((err) => console.error("Error Fetching Cars:", err));
  }, []);

  return (
    <div>
      {/* 🔹 Top Carousel */}
      <Carousel>
        <Carousel.Item interval={2000}>
          <div
            style={{
              backgroundImage: `url("/defaultbanner.jpg")`, // ✅ fixed (backticks + url)
              height: "662px",
              backgroundPosition: "center",
              backgroundSize: "cover",
              backgroundRepeat: "no-repeat",
              borderRadius: "60px",
            }}
          ></div>
        </Carousel.Item>

        <Carousel.Item interval={2000}>
          <div
            style={{
              backgroundImage: `url("/defaultbanner2.jpg")`, // ✅ fixed
              height: "662px",
              backgroundPosition: "center",
              backgroundSize: "cover",
              backgroundRepeat: "no-repeat",
              borderRadius: "60px",
            }}
          ></div>
        </Carousel.Item>
      </Carousel>

      <br />

      <div className="fleetdot">
        <label>
          <span className="thundred">
            <FiZap size={20} />
          </span>
          Premium Fleet Selection
        </label>
      </div>

      <div className="luxcar">
        <h1>Luxury Car's Collection.</h1>
      </div>

      <div className="para">
        <p>
          Discover premium vehicles with exceptional performance and comfort
          for your next journey.
        </p>
      </div>

      <hr className="hrtag" />

      <div className="expara">
        <p>
          Experience the thrill of driving the world’s most coveted luxury cars
          with Carzone. Designed for those who demand excellence, our fleet
          features top-tier models that blend performance and elegance.
        </p>
      </div>

      {/* 🔹 Car list from backend */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "30px",
          justifyContent: "center",
        }}
      >
        {Cars.length > 0 ? (
          Cars.map((car, index) => (
            <div key={index} className="infincar">
              <img
                src={`http://localhost:3001${car.ImageUrl}`} // ✅ fixed (template literal)
                alt={car.Brand}
                style={{
                  height: "280px",
                  borderRadius: "25px",
                  cursor: "pointer",
                  width: "380px",
                  objectFit: "cover",
                }}
              />
              <div>
                <button className="carent">₹ {car.DailyRate}/day</button>
              </div>

              <label className="carmodel">
                {car.Brand} {car.Model}
              </label>
              <label className="carman">{car.TransmissionType}</label>
              <label className="carbrand">({car.FuelType})</label>

              <label className="usericon">
                <FaUserAlt style={{ marginTop: "-76px" }} />
              </label>

              <label className="seat">
                <span>
                  <FaUsers className="threeuser" />
                </span>{" "}
                {car.SeatingCapaCity} Seat's
              </label>
              <label className="fuel">
                <span>
                  <BsFillFuelPumpFill className="fuelicon" />
                </span>
                {car.FuelType}
              </label>
              <label className="milege">
                <span>
                  <IoSpeedometer className="milegeicon" />
                </span>
                {car.MilegeType}
              </label>
              <label className="premium">
                <span>
                  <SiNissan className="nissan" />
                </span>{" "}
                {car.PremiumSymbol}
              </label>

              <div className="marginbutton">
                <button className="paddingbutton">Book Now</button>
              </div>
            </div>
          ))
        ) : (
          <p>Loading Cars...</p>
        )}
      </div>
    </div>
  );
};

export default HomeTemp;