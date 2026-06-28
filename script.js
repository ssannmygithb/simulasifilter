// Variabel kosong untuk menampung Himpunan Semesta
let databaseFilm = [];

// 1. MENGAMBIL DATA DARI FILE JSON
fetch("movies.json")
  .then((response) => response.json())
  .then((data) => {
    databaseFilm = data;
    terapkanFilter();
  })
  .catch((error) => {
    console.error("Gagal memuat database:", error);
    document.getElementById("daftar-film").innerHTML =
      "<p style='color:red;'>Gagal memuat database JSON. Pastikan menggunakan Local Server.</p>";
  });

// 2. FUNGSI LOGIKA HIMPUNAN
function terapkanFilter() {
  const filterA = document.getElementById("filter-genre").value;
  const filterB = document.getElementById("filter-tahun").value; // Sekarang berisi string angka tahun
  const filterC = document.getElementById("filter-negara").value;

  const hasilIrisan = databaseFilm.filter((film) => {
    const cekA = filterA === "Semua" || film.genre === filterA;

    let cekB = filterB === "Semua" || film.tahun === parseInt(filterB);

    const cekC = filterC === "Semua" || film.negara === filterC;

    return cekA && cekB && cekC;
  });

  tampilkanKeLayar(hasilIrisan);
}

// 3. FUNGSI RENDER TAMPILAN
function tampilkanKeLayar(dataFilm) {
  const grid = document.getElementById("daftar-film");
  const jumlahText = document.getElementById("jumlah-hasil");

  grid.innerHTML = "";
  jumlahText.innerText = dataFilm.length;

  dataFilm.forEach((film) => {
    const card = document.createElement("div");
    card.className = "movie-card";
    card.innerHTML = `
            <div class="movie-cover"></div>
            <div class="movie-info">
                <div class="movie-title">${film.judul}</div>
                <div class="movie-tags">${film.genre} • ${film.tahun} • ${film.negara}</div>
            </div>
        `;
    grid.appendChild(card);
  });
}
