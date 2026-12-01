/* GRIMFEST sign-up form. 
the code is used does not store any data given in.
It will only validate the data given for demistration purposes */

var REGISTER_EMAIL = "240054@ke6n.ac.uk";  
(function enter() {
    var form = document.getElementById("signup-form");
    if (!form) return;

    var teamField = document.getElementById("team-field");
    var teamInput = document.getElementById("team-name");
    var nameLabel = document.getElementById("name-label");
    var status = document.getElementById("form-status");

    function entryType() {
        return form.querySelector('input[name="entry"]:checked').value;
    }

    // Team entries ask for a team name; solo entries don't.
    function updateEntry() {
        var isTeam = entryType() === "Team";
        teamField.hidden = !isTeam;
        teamInput.required = isTeam;
        nameLabel.textContent = isTeam ? "Captain\u2019s name" : "Your name";
    }

    Array.prototype.forEach.call(form.querySelectorAll('input[name="entry"]'), function (r) {
        r.addEventListener("change", updateEntry);
    });
    updateEntry();

    form.addEventListener("submit", function (e) {
        e.preventDefault();
        status.className = "status";

        // check every required field and tell the user what is missing
        var missing = [];
        if (entryType() === "Team" && !teamInput.value.trim()) missing.push("team name");
        if (!form.elements.name.value.trim()) missing.push("name");
        if (!/^\S+@\S+\.\S+$/.test(form.elements.email.value.trim())) missing.push("a valid email");
        if (!form.querySelector('input[name="game"]:checked')) missing.push("a game");
        if (!document.getElementById("consent").checked) missing.push("agreement to the note about your details");

        if (missing.length) {
            status.className = "status error";
            status.textContent = "Please add: " + missing.join(", ") + ".";
            return;
        }

        var lines = [
            "GRIMFEST entry",
            "Entry type: " + entryType(),
            entryType() === "Team" ? "Team name: " + teamInput.value.trim() : "",
            (entryType() === "Team" ? "Captain: " : "Player: ") + form.elements.name.value.trim(),
            "Email: " + form.elements.email.value.trim(),
            "Studies at: " + form.querySelector('input[name="where"]:checked').value,
            "Game: " + form.querySelector('input[name="game"]:checked').value
        ].filter(Boolean);

        if (!REGISTER_EMAIL) {
            status.className = "status error";
            status.textContent = "Sign-ups aren\u2019t connected yet, so nothing has been sent. Please check back soon.";
            return;
        }

        window.location.href = "mailto:" + REGISTER_EMAIL +
            "?subject=" + encodeURIComponent("GRIMFEST entry: " + form.querySelector('input[name="game"]:checked').value) +
            "&body=" + encodeURIComponent(lines.join("\n"));
        status.className = "status ok";
        status.textContent = "Your email app should open with your entry. Press send to finish.";
    });
})();
