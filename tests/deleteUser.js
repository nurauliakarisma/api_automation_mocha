const { expect } = require("chai");
const { BASE_URL } = require("../config/config");
const { getToken } = require("../utils/auth");

describe("DELETE - User", function () {

    it("Should delete user by username", async function () {
        this.timeout(10000);

        const token = await getToken();

        const getResponse = await fetch(`${BASE_URL}/api/users`, {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${token}`
            }
        });

        const users = await getResponse.json();
        
        const user = users.users.find(
            user => user.username === "Gerry"
        );

        expect(user).to.not.be.undefined;

        const userId = user.userId;

        console.log("User ditemukan:", user.username);
        console.log("User ID:", userId);

        const deleteResponse = await fetch(
            `${BASE_URL}/api/delete-user/${userId}`,
            {
                method: "DELETE",
                headers: {
                    "Authorization": `Bearer ${token}`
                }
            }
        );

        const body = await deleteResponse.json();

        console.log("Delete Response:", body);

        // Assertion
        expect(deleteResponse.status).to.equal(200);
        expect(body).to.have.property("message");
    });

});