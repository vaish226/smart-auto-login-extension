console.log("Smart Auto Login Loaded");

const host = window.location.hostname.replace("www.", "");

function autoLogin() {

    chrome.storage.local.get(["accounts"], (data) => {

        const accounts = data.accounts || {};

        if (!accounts[host]) {
            console.log("No credentials found");
            return;
        }

        const creds = accounts[host];

        // CSES selectors
        const username = document.querySelector("#nick");
        const password = document.querySelector('input[name="pass"]');
        const submit = document.querySelector('input[type="submit"]');

        if (!username || !password || !submit) {
            console.log("Waiting for login form...");
            return;
        }

        username.value = creds.username;
        password.value = creds.password;

        username.dispatchEvent(new Event("input", { bubbles: true }));
        password.dispatchEvent(new Event("input", { bubbles: true }));

        console.log("Filled Successfully");

        setTimeout(() => {
            submit.click();
        }, 500);

    });

}

// Keep checking every 500ms
const timer = setInterval(() => {

    autoLogin();

    if (document.querySelector("#nick")) {
        clearInterval(timer);
    }

}, 500);