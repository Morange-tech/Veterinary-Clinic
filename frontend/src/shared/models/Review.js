export default class Review {
  constructor(data = {}) {
    this.id = data.id || ''
    this.clinicId = data.clinicId || ''
    this.clientId = data.clientId || ''
    this.rating = data.rating || 0
    this.comment = data.comment || ''
  }
}
