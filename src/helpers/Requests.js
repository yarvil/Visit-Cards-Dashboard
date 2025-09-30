export default class Requests {
  constructor(baseURL, endpoint) {
    this.baseURL = baseURL;
    this.endpoint = endpoint;
  }

  async loginRequest() {
    await fetch(`${this.baseURL}/${this.endpoint}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email: "y1our@email.com", password: "password" }),
    })
      .then((response) => response.text())
      .then((token) => console.log(token));
  }
}
