if (!sessionStorage.getItem("username")) location.replace("login.html");

const form = document.getElementById("new-reminder-form");
const fields = ["date", "subject", "description", "email", "contact-no", "sms-no"];
const reminders = JSON.parse(localStorage.getItem("reminders") || "[]");
const id = Number(new URLSearchParams(location.search).get("id"));
const existing = reminders.find((r) => r.id === id);

// Fill the form when modifying a reminder
if (existing) {
    document.querySelector("h1").textContent = "Modify Reminder";
    form.querySelector('button[type="submit"]').textContent = "Save changes";
    fields.forEach((f) => document.getElementById(f).value = existing[f]);
    existing.recur.forEach((v) => document.getElementById(v).checked = true);
}

form.addEventListener("submit", function (e) {
    e.preventDefault();
    const reminder = existing || { id: Date.now(), enabled: true };
    fields.forEach((f) => reminder[f] = document.getElementById(f).value);
    reminder.recur = [...document.querySelectorAll('input[name="recur"]:checked')].map((c) => c.value);
    if (!existing) reminders.push(reminder);
    localStorage.setItem("reminders", JSON.stringify(reminders));
    alert("Reminder saved.");
    location.href = "home.html";
});
