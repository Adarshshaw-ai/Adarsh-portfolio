import React from 'react'
import { Container, Row, Col,Nav,Tab } from 'react-bootstrap';
import ProjectCard from './ProjectCard.js';
import ColorSharp2 from '../assets/images/color-sharp2.png';
import projimg1 from '../assets/images/project-img1.png';
import projimg2 from '../assets/images/project-img2.png';
import projimg3 from '../assets/images/project-img3.png';


export default function Projects() {
    const projects = [
        {
            title: "Startup",
            description: "Design & Development",
            imgUrl: projimg1
        },
        {
            title: "Startup",
            description: "Design & Development",
            imgUrl: projimg2,
        },
        {
            title: "Startup",
            description: "Design & Development",
            imgUrl: projimg3,
        },
        {
            title: "Startup",
            description: "Design & Development",
            imgUrl: projimg1,
        },
        {
            title: "Startup",
            description: "Design & Development",
            imgUrl: projimg2,
        },
        {
            title: "Startup",
            description: "Design & Development",
            imgUrl: projimg3,
        }
    ];

    return (
        <>
            <section className='project' id='project'>
                <Container>
                    <Row>
                        <Col>
                            <h2>Project</h2>
                            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ad molestias ipsa iure eos, aut ducimus recusandae nam quae veniam. Repellendus sequi distinctio delectus eius aperiam. Ut, unde! Delectus, facere soluta.</p>
                        <Tab.Container id='projects-tabs' defaultActiveKey="first">
                            <Nav variant="pills" className="nav-pills mb-5 justify-content-center align-items-center" id="pills-tab">
                                
                                    <Nav.Item>
                                        <Nav.Link eventKey="first">tab 1</Nav.Link>
                                    </Nav.Item>
                                    <Nav.Item>
                                        <Nav.Link eventKey="second">tab 2</Nav.Link>
                                    </Nav.Item>
                                    <Nav.Item>
                                        <Nav.Link eventKey="third" >
                                            tab 3
                                        </Nav.Link>
                                    </Nav.Item>
                            </Nav>
                            <Tab.Content  >
                                <Tab.Pane eventKey="first">
                                    <Row>
                                        {
                                            projects.map((project,index)=>{
                                                return(
                                                    <ProjectCard
                                                    key={index}
                                                    {...project}
                                                    />
                                                )
                                            })
                                        }
                                    </Row>
                                </Tab.Pane>
                                <Tab.Pane eventKey="second">dfjf jn</Tab.Pane>
                                <Tab.Pane eventKey="third">eiejrk idk</Tab.Pane>
                            </Tab.Content>
                        </Tab.Container>
                    </Col>
                </Row>
            </Container>
            <img className='background-image-right' src={ColorSharp2} alt=''></img>
        </section >
        </>
    )
}
