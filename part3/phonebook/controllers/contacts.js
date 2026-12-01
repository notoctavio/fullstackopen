const contactsRouter = require('express').Router()
const Contact = require('../models/contact')

contactsRouter.get('/', (request, response, next) => {
  Contact.find({})
    .then(contacts => {
      response.json(contacts)
    })
    .catch(error => next(error))
})

contactsRouter.get('/:id', (request, response, next) => {
  Contact.findById(request.params.id)
    .then(contact => {
      if (!contact) {
        return response.status(404).json({ error: 'contact not found' })
      }

      response.json(contact)
    })
    .catch(error => next(error))
})

contactsRouter.post('/', (request, response, next) => {
  const body = request.body

  if (!body.name) {
    return response.status(400).json({ error: 'name missing' })
  } else if (!body.number) {
    return response.status(400).json({ error: 'number missing' })
  }

  const contact = new Contact({
    name: body.name,
    number: body.number,
  })

  contact.save()
    .then(savedContact => {
      response.json(savedContact)
    })
    .catch(error => next(error))
})

contactsRouter.put('/:id', (request, response, next) => {
  const body = request.body

  if (!body.name) {
    return response.status(400).json({ error: 'name missing' })
  }

  if (!body.number) {
    return response.status(400).json({ error: 'number missing' })
  }

  const contact = {
    name: body.name,
    number: body.number,
  }

  Contact.findByIdAndUpdate(request.params.id, contact, {
    returnDocument: 'after',
    runValidators: true,
  })
    .then(updatedContact => {
      if (!updatedContact) {
        return response.status(404).json({ error: 'contact not found' })
      }

      response.json(updatedContact)
    })
    .catch(error => next(error))
})

contactsRouter.delete('/:id', (request, response, next) => {
  Contact.findByIdAndDelete(request.params.id)
    .then(deletedContact => {
      if (!deletedContact) {
        return response.status(404).json({ error: 'contact not found' })
      }

      response.status(204).end()
    })
    .catch(next)
})

module.exports = contactsRouter
