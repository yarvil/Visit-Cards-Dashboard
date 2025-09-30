export default class Requests {
  constructor(baseURL) {
    this.baseURL = baseURL;
  }

  async login(data) {
    const response = await fetch(`${this.baseURL}/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
    if (!response.ok) {
      throw new Error("Incorrect username or password");
    }
    const token = await response.text();
    localStorage.setItem("token", token);
    return token;
  }
}
