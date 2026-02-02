import React from 'react'
import "./AboutUs.css"
import AboutUsImage from '../assets/Images/AboutUS.png';



export default function AboutUs() {
return (
    <>

<body>

    <section class="about-section">
        <div class="about-container">

            <header class="section-header">
                <h2>About HanSam wellness</h2>
                <p class="tagline">Bringing you the purity of Natural --Naturally</p>
            </header>

            <div class="content-row">

                <div class="image-column">
            <img src={AboutUsImage} alt="A wooden mortar and pestle filled with fresh herbs and spices, symbolizing natural ingredients." className="hero-image" />  </div>

                <div class="text-column">

                    <div class="who-we-are">
                        <h3>Who we are</h3>
                        <p>HanSam wellness is a trusted herbal brand dedicated to promoting health and balance through nature</p>
                        
                    </div>

                    <div class="our-mission">
                        <h3>Our Mission</h3>
                        <p>Our massion is to provide safe,effective and natural product that enhance wellness in everyday life</p>
                        <p>We believe in hamsing the power of plants to create products that support your body 's natural, healing process -- with care, purity and suustainbility</p>
                    </div>

                </div>
            </div>

            <div class="values-row">
                
                <div class="value-item light-background">
                    <i class="fas fa-leaf icon-leaf"></i>
                    <p>100% Organic <br /> Ingredients</p>
                </div>

                <div class="value-item green-background">
                    <i class="fas fa-flask-vial icon-green"></i>
                    <p>No chemicals  <br />or addetives</p>
                </div>

                <div class="value-item light-background">
                    <i class="fas fa-cubes icon-green"></i>
                    <p>Eco-friendly <br /> packaging</p>
                </div>

                <div class="value-item green-background">
                    <i class="fas fa-heart icon-heart"></i>
                    <p>Trusted by  <br />thousthousands</p>
                </div>

            </div>

        </div>
    </section>

</body>

    </>
)
}
