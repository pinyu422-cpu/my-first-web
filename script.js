function changeMood() {
    const moods = [
        { msg: "代碼自動對齊了！", color: "#27ae60" },
        { msg: "發現一個隱藏 Bug...", color: "#c0392b" }
    ];
    const randomIndex = Math.floor(Math.random() * moods.length);
    const selected = moods[randomIndex];
    
    document.getElementById('message').innerText = selected.msg;
    document.body.style.backgroundColor = selected.color;
}
