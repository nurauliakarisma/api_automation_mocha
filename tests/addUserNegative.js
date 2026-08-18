const { expect } = require("chai");
const { BASE_URL } = require("../config/config");
const { getToken } = require("../utils/auth");

describe("POST - Add User - Negative", function () {

    it("Should not add user with invalid data", async function () {
        this.timeout(10000);

        const token = await getToken();

        console.log("Token berhasil didapat");

        const response = await fetch(`${BASE_URL}/api/add-user`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify({
                username: "",
                age: 23
            })
        });

        const body = await response.json();

        console.log("Response Add User Negative:", body);

        // Assertion
        expect(body).to.have.property("error");
        expect(body.error).to.equal("Missing username or age");

    });

});