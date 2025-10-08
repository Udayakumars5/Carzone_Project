import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Container, Row, Col } from 'react-bootstrap';


const Temp = () => {
  const [cars, setCars] = useState([]);

  useEffect(() => {
    axios
      .get('http://localhost:3000/car/getall')
      .then((response) => {
        setCars(response.data.Doc); // Extracting the "Doc" array
      })
      .catch((error) => {
        console.error('Error fetching car data:', error);
      });
  }, []);

  return (
    <>
      <Container>
        <Row>
          <Col> <hr className='hrtag' ></hr></Col>

          <div className='expara' >
            <p>"Experience the thrill of driving the world’s most coveted luxury cars with Carzone. Designed for those who demand excellence, our fleet features top-tier models that blend performance and elegance. Book the second you’re impressed and seamlessly reserve your next adventure to enjoy a premium experience tailored just for you. At Carzone, luxury is just the beginning."</p>
          </div>


          <div style={{ padding: '20px' }}>
            <h2 style={{ color: "white" }} >Car List</h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
              {cars.map((car) => (
                <div
                  key={car._id}
                  style={{
                    background: "white",
                    border: '2px solid black',
                    borderRadius: '20px',
                    padding: '18px',
                    width: '350px',
                    boxShadow: '0 2px 8px rgba(57, 51, 51, 0.1)'
                  }}
                >
                  <img
                    src={`http://localhost:3000${car.CarImage}`}
                    alt={car.Brand}
                    style={{ width: '100%', height: '200px', objectFit: 'cover', marginTop: '05px', borderRadius: "15px" }}
                  />
                  <h3>{car.Brand}</h3>
                  <p><strong>Model:</strong> {car.Modelname}</p>
                  <p><strong>DailyRate:</strong> {car.DailyRate}</p>
                  <p><strong>Fuel:</strong> {car.FuelType}</p>
                  <p><strong>Capacity:</strong> {car.SeatingCapacity}</p>
                  <p><strong>Gear Type:</strong> {car.GearType}</p>
                  <p><strong>MilegeType:</strong> {car.MilegeType}</p>
                  <a href='/Booking' ><button>Book Now</button></a>

                  {/* You can display carImage as an <img> if it's a valid URL */}
                  {/* <img src={car.carImage} alt={car.carName} style={{ width: '100%' }} /> */}
                </div>
              ))}

            </div>
          </div>
        </Row>
      </Container>
    </>
  );
};

export default Temp;
