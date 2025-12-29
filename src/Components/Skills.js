import React from 'react'

import { Container, Row,Col } from 'react-bootstrap';
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import meter1 from '../assets/images/meter1.svg';
import meter2 from '../assets/images/meter2.svg';
import meter3 from '../assets/images/meter3.svg';
import colorSharp from '../assets/images/color-sharp.png';

export default function Skills() {
    const responsive = {
        superLargeDesktop: {
          
          breakpoint: { max: 4000, min: 3000 },
          items: 5
        },
        desktop: {
          breakpoint: { max: 3000, min: 1024 },
          items: 3
        },
        tablet: {
          breakpoint: { max: 1024, min: 464 },
          items: 2
        },
        mobile: {
          breakpoint: { max: 464, min: 0 },
          items: 1
        }
      };
      
    return (
        <>
           
        <section className='skill' id='skills'>
            <Container>
                <Row>
                    <Col>
                    <div className='skill-bx'>
                        <h2>
                            Skills
                        </h2>
                        <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Debitis est voluptate cumque minima consequatur quia vero magnam harum non officia dicta excepturi nostrum asperiores repudiandae, adipisci labore perferendis! Modi, quisquam.</p>
                        <Carousel responsive={responsive} infinite={true} className='skill-slider'>
                            <div className='item'>
                                <img src={meter1} alt='course'/>
                                <h5>Web Development</h5>
                            </div>
                            <div className='item'>
                                <img src={meter2} alt='course'/>
                                <h5>Brand Idemtity</h5>
                            </div>
                            <div className='item'>
                                <img src={meter3} alt='course'/>
                                <h5>Logo Design</h5>
                            </div>
                            <div className='item'>
                                <img src={meter1} alt='course'/>
                                <h5>Web Development</h5>
                            </div>
                        </Carousel>
                    </div>
                    </Col>
                </Row>
            </Container>
            <img className='background-image-left' src={colorSharp} alt='background'/>
        </section>
        </>
    )
}

