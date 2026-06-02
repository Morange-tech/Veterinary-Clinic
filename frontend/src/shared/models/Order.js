export default class Order {
  constructor(data = {}) {
    this.id = data.id || ''
    this.clientId = data.clientId || ''
    this.clinicId = data.clinicId || ''
    this.items = data.items || []
    this.status = data.status || 'pending'
    this.total = data.total || 0
  }
}
