import React from 'react'
import "./Footer.css"
import { Link } from "react-router-dom";


export default function Footer() {
return (
<>

    <footer class="footer">
        <div class="footer-container">
            <div class="footer-content">

                <div class="footer-col about-col">
                    <h3>About HanSam wellness</h3>
                    <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s,</p>
                </div>

                <div class="footer-col quick-links-col">
                    <h3>Quick Links</h3>
                    <ul>
                    <li><a href="#">Home</a></li>
                    <Link to="/about" className='About'>About Us</Link>
                    <Link to="/contact" className='contact'>Contact Us</Link>

                    </ul>
                </div>

                <div class="footer-col contact-info-col">
                    <h3>Contact Info</h3>
                    <p><i class="fas fa-map-marker-alt"></i> 5th floor, joy building 28-11 Teheran-ro 1-gil, Gangnam District, Seoul</p>
                    <p><i class="fas fa-phone"></i> +92 310 5608442</p>
                    <p><i class="fas fa-envelope"></i>koreanzaa@gmail.com</p>
                </div>

                <div class="footer-col service-follow-col">
                    <div class="customer-service">
                        <h3>costumer service</h3>
                        <p>Monday-Friday :9AM to 5PM</p>
                    </div>

                    <div class="follow-us">
                        <h3>Follow Us</h3>
                        <div class="social-links">
                            <a href="https://www.facebook.com/CodeXDevs/" target='_blank'><i class="fab fa-facebook-f"></i></a>
                            <a href="#"><i class="fab fa-instagram"></i></a>
                            <a href="https://www.youtube.com/@codexdev" target="_blank"><i class="fab fa-youtube"></i></a>
                        </div>
                    </div>
                </div>

            </div>

            <div class="footer-bottom-text">
                <p>2025 HanSam wellness</p>
            </div>
        </div>
    </footer>
        </>

)
}
