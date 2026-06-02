export default class Appointment {
  constructor(data = {}) {
    this.id = data.id || ''
    this.petId = data.petId || ''
    this.clinicId = data.clinicId || ''
    this.clientId = data.clientId || ''
    this.status = data.status || 'pending'
    this.date = data.date || ''
  }
}
