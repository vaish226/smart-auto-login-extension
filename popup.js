const website = document.getElementById("website");
const username = document.getElementById("username");
const password = document.getElementById("password");
const status = document.getElementById("status");

document.getElementById("save").addEventListener("click", () => {

    const site = website.value.trim();

    if (!site) {
        status.textContent = "Enter website";
        return;
    }

    chrome.storage.local.get(["accounts"], (data) => {

        const accounts = data.accounts || {};

        accounts[site] = {
            username: username.value,
            password: password.value
        };

        chrome.storage.local.set({ accounts }, () => {
            status.textContent = "Saved ✔";
        });

    });

});