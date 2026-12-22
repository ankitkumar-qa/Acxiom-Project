const username = sessionStorage.getItem("username");
if (!username) location.replace("login.html");

document.getElementById("username").textContent = username;
document.getElementById("current-date").textContent = new Date().toLocaleDateString("en-GB", {
    weekday: "long", day: "numeric", month: "long"
});

const list = document.getElementById("list");
const message = document.getElementById("message");
const load = () => JSON.parse(localStorage.getItem("reminders") || "[]");
const save = (items) => localStorage.setItem("reminders", JSON.stringify(items));

// mode: "view", "modify", "disable", "enable" or "delete"
function show(mode) {
    const items = load().filter((r) =>
        mode === "disable" ? r.enabled : mode === "enable" ? !r.enabled : true);
    list.replaceChildren();
    message.textContent = items.length ? "" : "No reminders to " + mode + ".";

    items.forEach((r) => {
        const li = document.createElement("li");
        li.textContent = `${r.date} | ${r.subject}: ${r.description}` +
            (r.recur.length ? ` (recurs: ${r.recur.join(", ")})` : "") +
            (r.enabled ? "" : " [disabled]");

        if (mode !== "view") {
            const button = document.createElement("button");
            button.textContent = mode[0].toUpperCase() + mode.slice(1);
            button.addEventListener("click", () => act(mode, r.id));
            li.append(document.createElement("br"), button);
        }
        list.append(li);
    });
}

function act(mode, id) {
    if (mode === "modify") {
        location.href = "screen.html?id=" + id;
        return;
    }
    let items = load();
    if (mode === "delete") {
        if (!confirm("Delete this reminder?")) return;
        items = items.filter((r) => r.id !== id);
    } else {
        items.find((r) => r.id === id).enabled = mode === "enable";
    }
    save(items);
    show(mode);
}

document.getElementById("set-reminder").addEventListener("click", () => location.href = "screen.html");
["view", "modify", "disable", "enable", "delete"].forEach((mode) => {
    const id = mode === "view" ? "view-reminders" : mode + "-reminder";
    document.getElementById(id).addEventListener("click", () => show(mode));
});
document.getElementById("logout").addEventListener("click", () => {
    sessionStorage.removeItem("username");
    location.href = "login.html";
});
