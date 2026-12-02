import { Component } from 'react'
import { Button, ButtonGroup, Col, Form, Row } from 'react-bootstrap'
import fantasy from '../data/fantasy.json'
import BookCard from './BookCard'

const ORDINAMENTI = [
  { id: 'titolo', etichetta: 'Titolo' },
  { id: 'prezzo-asc', etichetta: 'Prezzo ↑' },
  { id: 'prezzo-desc', etichetta: 'Prezzo ↓' },
]

const confronti = {
  titolo: (a, b) => a.title.localeCompare(b.title),
  'prezzo-asc': (a, b) => a.price - b.price,
  'prezzo-desc': (a, b) => b.price - a.price,
}

class AllTheBooks extends Component {
  state = {
    ordine: 'titolo',
    ricerca: '',
    prezzoMax: '',
  }

  render() {
    const libri = fantasy
      .filter((book) =>
        book.title.toLowerCase().includes(this.state.ricerca.toLowerCase())
      //toLowerCaseaiuta con le maiuscole e minuscole
      )
      .filter((book) =>
        this.state.prezzoMax === '' || book.price <= Number(this.state.prezzoMax)
      )
      .toSorted(confronti[this.state.ordine])

    return (
      <>
        <Row className="mb-3 g-2">
          <Col md={8}>
            <Form.Control
              type="text"
              placeholder="Cerca per titolo..."
              value={this.state.ricerca}
              onChange={(e) => this.setState({ ricerca: e.target.value })}
            />
          </Col>
          <Col md={4}>
            <Form.Control
              type="number"
              placeholder="Prezzo massimo (€)"
              value={this.state.prezzoMax}
              onChange={(e) => this.setState({ prezzoMax: e.target.value })}
            />
          </Col>
        </Row>

        <ButtonGroup className="mb-3" aria-label="Ordina i libri">
          {ORDINAMENTI.map((o) => (
            <Button
              key={o.id}
              variant={o.id === this.state.ordine ? 'dark' : 'outline-dark'}
              onClick={() => this.setState({ ordine: o.id })}
            >
              {o.etichetta}
            </Button>
          ))}
        </ButtonGroup>

        <p className="text-muted">{libri.length} libri trovati</p>

        <Row className="g-3">
          {libri.map((book) => (
            <Col xs={12} sm={6} md={4} lg={3} key={book.asin}>
              <BookCard book={book} />
            </Col>
          ))}
        </Row>
      </>
    )
  }
}

export default AllTheBooks