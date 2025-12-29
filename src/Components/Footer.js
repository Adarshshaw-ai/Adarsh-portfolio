import React from 'react'
import { Col, Container, Row } from 'react-bootstrap'

import logo from '../assets/images/logo.svg';
import navIcon1 from '../assets/images/nav-icon1.svg';
import navIcon2 from '../assets/images/nav-icon2.svg';
import navIcon3 from '../assets/images/nav-icon3.svg';
import copyrightCircle from '../assets/images/copyright-circle.svg';


export default function Footer() {
  return (
    <>
        <footer className='footer'>
            <Container>
                <Row className='align-item-center'>
                    <Col sm={6}>
                        <img src={logo} alt=''/>
                    </Col>
                    <Col sm={6} className='text-center text-sm-end'>
                    <div className="social-icon">
                        <a href="/"><img src={navIcon1} alt=""/></a>
                        <a href="/"><img src={navIcon2} alt=""/></a>
                        <a href="/"><img src={navIcon3} alt=""/></a>
                    </div>
                    <p>Copyright 2024.</p>
                    <div className='copyright-circle'>
                    <img src={copyrightCircle} alt=""/>
                    </div>
                    
                    </Col>
                </Row>
            </Container>
        </footer>
    </>
  )
}
