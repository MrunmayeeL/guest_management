export default class Guest {
  constructor(data) {
    this.id = data._id;
    this.name = data.name;
    this.email = data.email;
    this.checkedIn = data.checkedIn;
    this.checkInAt = data.checkInAt;
    this.checkOutAt = data.checkOutAt;
  }

  fullName() {
    return this.name;
  }

  isCheckedIn() {
    return this.checkedIn === true;
  }

  getStatus() {
    return this.checkedIn ? "🟢 Checked In" : "⚪ Not Checked In";
  }
}
