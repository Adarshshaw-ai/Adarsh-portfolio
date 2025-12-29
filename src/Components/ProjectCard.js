import React from 'react'
import {Col} from 'react-bootstrap'

export default function ProjectCard({title,description,imgUrl}) {
  return (
    <>
        <Col sm={6} md={4}>
            <div className='proj-imgbx'>
                <img src={imgUrl} alt=''/>
                <div className='proj-txtbx'>
                    <h4>{title}title</h4>
                    <span>{description}description</span>
                </div>
            </div>
        </Col>
    </>
  )
}
