document.getElementById("rsvpForm").addEventListener("submit", function(e) {
    e.preventDefault();
    const name = document.getElementById("guest").value;
    document.getElementById("message").innerText =
        "Terima kasih, " + name + ". Kehadiran Anda sangat kami nantikan.";
});
