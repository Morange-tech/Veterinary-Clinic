export default class Payment {
  constructor(data = {}) {
    this.id = data.id || ''
    this.orderId = data.orderId || ''
    this.amount = data.amount || 0
    this.method = data.method || ''
    this.status = data.status || 'pending'
  }
}
