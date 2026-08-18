const { expect } = require("chai");
const { BASE_URL } = require("../config/config");
const { getToken } = require("../utils/auth");

describe("GET - List Users", function () {

    it("Should get list users successfully", async function () {
        this.timeout(10000);

        const token = await getToken();

        console.log("Token berhasil didapat");

        const response = await fetch(`${BASE_URL}/api/users`, {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${token}`
            }
        });

        console.log("Status Code:", response.status);

        const body = await response.json();

        console.log("Response Get Users:", body);

        // Assertion
        expect(response.status).to.equal(200);
        expect(body).to.have.property("users");

    });

});