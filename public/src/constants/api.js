export const API_URL = "https://ajax.test-danit.com/api/v2/cards";

export default class Api {
  constructor() {
    this.token = localStorage.getItem("token") || null;
  }

  setToken(token) {
    this.token = token;
    localStorage.setItem("token", token);
  }

  async login(data) {
    const response = await fetch(`${API_URL}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(
        `Login failed: ${response.status} ${response.statusText} - ${errorText}`
      );
    }

    const token = await response.text();
    this.setToken(token);
    return token;
  }

  async getCards() {
    const response = await fetch(API_URL, {
      headers: { Authorization: `Bearer ${this.token}` },
    });
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(
        `Get cards failed: ${response.status} ${response.statusText} - ${errorText}`
      );
    }

    return response.json();
  }

  async getCard(id) {
    const response = await fetch(`${API_URL}/${id}`, {
      headers: { Authorization: `Bearer ${this.token}` },
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(
        `Get card failed: ${response.status} ${response.statusText} - ${errorText}`
      );
    }

    return response.json();
  }

  async createCard(data) {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${this.token}`,
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(
        `Create card failed: ${response.status} ${response.statusText} - ${errorText}`
      );
    }

    return response.json();
  }

  async updateCard(id, data) {
    const response = await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${this.token}`,
      },
      body: JSON.stringify({ id, ...data }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(
        `Update card failed: ${response.status} ${response.statusText} - ${errorText}`
      );
    }

    return response.json();
  }

  async deleteCard(id) {
    const response = await fetch(`${API_URL}/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${this.token}` },
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(
        `Delete card failed: ${response.status} ${response.statusText} - ${errorText}`
      );
    }

    return true;
  }
}
