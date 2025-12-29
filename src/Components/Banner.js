import React, { useCallback } from 'react'
import { Container, Row, Col } from 'react-bootstrap'
import { useState, useEffect } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowRight } from '@fortawesome/free-solid-svg-icons';

import HeaderImg from '../assets/images/header-img.svg'



export default function Banner() {
    const [loopNum, setLoopNum] = useState(0);
    const [isDeleting, setIsdeleting] = useState(false);
   
    const [text, setText] = useState('');
    const [delta, setDelta] = useState(300 - Math.random() * 100);
    
    // const [index,setIndex] = useState(1);
    const period = 2000;
    
    let tick =useCallback (() => {
        const toRotate = ["Web Developer", "Web Designer", "UI/UX Designer"];
        let i = loopNum % toRotate.length;
        let fullText = toRotate[i];
        let updatedText = isDeleting ? fullText.substring(0, text.length - 1) : fullText.substring(0, text.length + 1);
        setText(updatedText);

        if (isDeleting) {
            setDelta(prevDelta => prevDelta / 2);
        }
        if (!isDeleting && updatedText === fullText) {
            setIsdeleting(true);
            // setIndex(prevIndex=>prevIndex-1);
            setDelta(period);
        } else if (!isDeleting && updatedText === '') {
            setIsdeleting(false);
            setLoopNum((prevLoopNum)=>prevLoopNum + 1);
            // setIndex(1);
            setDelta(500);

        }else{
            // setIndex(prevIndex=>prevIndex-1);
        }
    }, [text, isDeleting, loopNum,  period])

    useEffect(() => {
        let ticker = setInterval(() => {
            tick()
        }, delta);
        return () => { clearInterval(ticker) };
    },[tick,delta]);



    

    return (
        <>
        <section className='Banner' id='home' >
            <Container >
                <Row className='align-items-center'>
                    <Col xs={12} md={6} xl={7}>
                        <span className='tagline'>Welcome to my Portfolio</span>
                        <h1>I'm Adarsh <span className='wrap'>{text}</span></h1>
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Necessitatibus iste repellat delectus alias. A perferendis ipsum molestias temporibus harum, incidunt iste excepturi saepe velit maiores eius cumque. Molestiae, repellat reprehenderit.d</p>
                        <button onClick={() => console.log("Connect")}>let's Connect<span ><FontAwesomeIcon icon={faArrowRight} size="25px" /></span></button>


                    </Col>
                    <Col xs={12} md={6} xl={7}>
                        <img src={HeaderImg} alt='Header-Img' className="img-fluid"></img>
                    </Col>
                </Row>
            </Container>
        </section>
        </>
    )
}


