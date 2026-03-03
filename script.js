function exit() {
    if (confirm("Keluar dari halaman ini?")) {
        window.close();
        window.location.href = "about:blank";
    }
}
