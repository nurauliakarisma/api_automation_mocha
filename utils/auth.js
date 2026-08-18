const { BASE_URL } = require("../config/config");

async function getToken() {

    const response = await fetch(`${BASE_URL}/api/login`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            username: "admin",
            password: "admin"
        })
    });

    const body = await response.json();

    return body.token;
}

module.exports = {
    getToken
};