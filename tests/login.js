const { expect } = require("chai");
const { BASE_URL } = require("../config/config");

describe("POST - Login", function () {

    it("Should login successfully", async function () {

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

        console.log("Response:", body);

        // Assert 1 - Status Code
        expect(response.status).to.equal(200);

        // Assert 2 - Response Body
        expect(body).to.have.property("token");

    });

});