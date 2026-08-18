const { expect } = require("chai");
const { BASE_URL } = require("../config/config");
const { getToken } = require("../utils/auth");

describe("POST - Add User - Positive", function () {

    it("Should add user successfully", async function () {
    this.timeout(10000);

        const token = await getToken();

        const response = await fetch(`${BASE_URL}/api/add-user`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify({
                username: "Gerry",
                age: 21
            })
        });

        const body = await response.json();

        // Assertion
        expect(response.status).to.equal(201);
        expect(body).to.have.property("userId");

    });

});