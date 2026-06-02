export default class Notification {
  constructor(data = {}) {
    this.id = data.id || ''
    this.clientId = data.clientId || ''
    this.message = data.message || ''
    this.type = data.type || 'info'
    this.read = data.read || false
  }
}
