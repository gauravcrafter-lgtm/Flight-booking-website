import React from "react";
import "../Hotel/CSS/Hotel.css";
import "../App.css";

function HotelOffers() {

  const offers = [
    "https://www.tripcaliber.com/Content/images/flight-offer-1.jpg",
    "https://www.tripcaliber.com/Content/images/flight-offer-2.jpg",
    "https://www.tripcaliber.com/Content/images/flight-offer-3.jpg",
  ];

  return (
    <section className="secdeals">

      <div className="container">

        <h3 className="sectitle">
          <b>Hotel</b> Offers
        </h3>

        <div className="offers-row">

          {offers.map((item, index) => (
            <div className="offer-col" key={index}>

              <div className="offer-card">

                <img
                  src={item}
                  alt={`offer-${index}`}
                  className="offer-img"
                />

              </div>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}

export default HotelOffers;