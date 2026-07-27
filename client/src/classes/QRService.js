export default class QRService {
  constructor(baseURL) {
    this.baseURL = baseURL;
  }

  generateGuestQR(token) {
    return `${this.baseURL}/api/guests/checkin/${token}`;
  }

  getAbsoluteQRUrl() {
    return window.location.href;
  }
}
