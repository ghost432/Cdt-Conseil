(async () => {
    try {
        const loginRes = await fetch("http://localhost:5004/api/auth/login", {
            method: "POST", headers: {"Content-Type": "application/json"},
            body: JSON.stringify({email: "admin@cdt-conseil.eu", password: "admin"})
        });
        const loginData = await loginRes.json();
        
        console.log("LOGIN STATUS:", loginRes.status);
        if(!loginData.token) return;

        console.log("FETCHING MESSAGES...");
        const msgRes = await fetch("http://localhost:5004/api/messages?page=1&limit=20", {
            headers: {"Authorization": "Bearer " + loginData.token}
        });
        const msgData = await msgRes.json();
        console.log("MESSAGES API STATUS:", msgRes.status);
        console.log(JSON.stringify(msgData, null, 2));
    } catch (e) {
        console.error(e);
    }
})();
