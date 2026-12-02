import React from 'react'
import { Card, Container, Navbar } from 'react-bootstrap'
import fantasy from '../data/fantasy.json' 

const BookCard = (props) => {
  return (
    <Card className="h-100">
      <Card.Img variant="top" src={props.book.img} alt={props.book.title} />
      <Card.Body>
        <Card.Title>{props.book.title}</Card.Title>
        <Card.Text>{props.book.price} €</Card.Text>
      </Card.Body>
    </Card>
  )
}

export default BookCard;