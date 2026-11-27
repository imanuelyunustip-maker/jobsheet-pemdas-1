
// Mengambil tombol Dark Mode
const themeToggleBtn = document.getElementById("themeToggleBtn");

// Menambahkan fungsi ketika tombol diklik
themeToggleBtn.addEventListener("click", function() {

    // Mengubah tema website
    document.body.classList.toggle("dark-theme");

    // Mengubah tulisan tombol
    if (document.body.classList.contains("dark-theme")) {
        themeToggleBtn.textContent = "Switch to Light Mode";
    } else {
        themeToggleBtn.textContent = "Switch to Dark Mode";
    }

});
