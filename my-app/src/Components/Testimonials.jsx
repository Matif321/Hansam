import React, { useState } from 'react';
import './Testimonials.css';

const testimonialsData = [
  {
    id: 1,
    name: 'Sarah J.',
    quote: 'The herbal products completely changed my daily routine. Highly recommend to anyone looking for natural wellness solutions!',
    img: 'https://randomuser.me/api/portraits/women/68.jpg',
    rating: 5,
  },
  {
    id: 2,
    name: 'Michael K.',
    quote: 'Excellent customer service and fast delivery. The products are top-notch quality.',
    img: 'https://randomuser.me/api/portraits/men/32.jpg',
    rating: 5,
  },
  {
    id: 3,
    name: 'Emily R.',
    quote: 'I was skeptical at first, but these herbal supplements really work. Feeling more energetic every day!',
    img: 'https://randomuser.me/api/portraits/women/45.jpg',
    rating: 5,
  },
  {
    id: 4,
    name: 'David L.',
    quote: 'Fantastic experience! The products are natural, effective, and I feel healthier than ever.',
    img: 'https://randomuser.me/api/portraits/men/44.jpg',
    rating: 5,
  },
  {
    id: 5,
    name: 'Linda P.',
    quote: 'Love these herbal supplements! My family has been using them daily and we feel amazing.',
    img: 'https://randomuser.me/api/portraits/women/22.jpg',
    rating: 5,
  },
  {
    id: 6,
    name: 'James W.',
    quote: 'Quick delivery and excellent customer support. I am impressed by the quality and packaging.',
    img: 'https://randomuser.me/api/portraits/men/55.jpg',
    rating: 5,
  },
  {
    id: 7,
    name: 'Jessica H.',
    quote: 'I have tried many herbal products before, but these are by far the best. Highly effective and natural!',
    img: 'https://randomuser.me/api/portraits/women/12.jpg',
    rating: 5,
  },
  {
    id: 8,
    name: 'Robert M.',
    quote: 'Affordable, effective, and safe. I will definitely order again and recommend to my friends.',
    img: 'https://randomuser.me/api/portraits/men/28.jpg',
    rating: 5,
  },
];

const Testimonials = () => {
  const [current, setCurrent] = useState(0);
  const length = testimonialsData.length;

  const nextSlide = () => setCurrent(current === length - 1 ? 0 : current + 1);
  const prevSlide = () => setCurrent(current === 0 ? length - 1 : current - 1);

  return (
    <section className="testimonials-section">
      <div className="testimonials-container">
        <h2 className="testimonials-title">What Our Customers Say</h2>

        <div className="testimonials-slider">
          {testimonialsData.map((testimonial, index) => (
            <div
              key={testimonial.id}
              className={index === current ? 'testimonial active' : 'testimonial'}
            >
              <img
                src={testimonial.img}
                alt={testimonial.name}
                className="testimonial-img"
              />
              <p className="testimonial-quote">{testimonial.quote}</p>
              <h4 className="testimonial-name">{testimonial.name}</h4>
              <div className="testimonial-stars">
              {'★'.repeat(testimonial.rating)}
              </div>
            </div>
          ))}
        </div>

        <div className="slider-controls">
          <button onClick={prevSlide} className="prev">&#10094;</button>
          <button onClick={nextSlide} className="next">&#10095;</button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
