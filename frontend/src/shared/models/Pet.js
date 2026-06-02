export default class Pet {
  constructor(data = {}) {
    this.id = data.id || ''
    this.name = data.name || ''
    this.breed = data.breed || ''
    this.ownerId = data.ownerId || ''
    this.metadata = data.metadata || {}
  }
}
