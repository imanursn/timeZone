function updateTime(idClock, idDate, timeZone) {
    const now = new Date(
        new Date().toLocaleString("en-US", {timeZone: timeZone})
    );

    let hours = now.getHours().toString().padStart(2,'0');
    let minutes = now.getMinutes().toString().padStart(2,'0');
    let seconds = now.getSeconds().toString().padStart(2,'0');

    document.getElementById(idClock).innerText = `${hours}:${minutes}:${seconds}`;

    const days = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
    const months = [
        "Januari", "Februari", "Maret", "April", "Mei", "Juni",
        "Juli", "Agustus", "September", "Oktober", "November", "Desember"
    ];

    let day = days[now.getDay()];
    let date = now.getDate();
    let month = months[now.getMonth()];
    let year = now.getFullYear();

    document.getElementById(idDate).innerText = `${day}, ${date} ${month} ${year}`;
}
    function updateAll() {
        updateTime("jakarta", "dateJakarta", "Asia/Jakarta");        updateTime("tokyo", "dateTokyo", "Asia/Tokyo"); 
        updateTime("london", "dateLondon", "Europe/London");        updateTime("newyork", "dateNewyork", "America/New_York");
    }

    setInterval(updateAll, 1000);
    updateAll();