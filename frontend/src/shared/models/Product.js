export default class Product {
  constructor(data = {}) {
    this.id = data.id || ''
    this.name = data.name || ''
    this.clinicId = data.clinicId || ''
    this.category = data.category || ''
    this.price = data.price || 0
    this.stock = data.stock || 0
  }
}
