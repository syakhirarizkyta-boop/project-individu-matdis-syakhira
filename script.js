function ubahSisiKeSet(inputSisi) {
  const daftarSisi = inputSisi
    .split(",")
    .map(sisi => sisi.trim())
    .filter(sisi => sisi !== "");

  const setSisi = new Set();
  const sisiTidakValid = [];

  daftarSisi.forEach(sisi => {
    const bagian = sisi.split("-").map(item => item.trim().toUpperCase());

    if (bagian.length !== 2 || bagian[0] === "" || bagian[1] === "") {
      sisiTidakValid.push(sisi);
      return;
    }

    const simpul1 = bagian[0];
    const simpul2 = bagian[1];

    setSisi.add(`${simpul1}-${simpul2}`);
    setSisi.add(`${simpul2}-${simpul1}`);
  });

  return {
    setSisi,
    sisiTidakValid,
    jumlahSisi: daftarSisi.length - sisiTidakValid.length
  };
}

function cekLintasan() {
  const edgesInput = document.getElementById("edgesInput").value.trim();
  const pathInput = document.getElementById("pathInput").value.trim();
  const hasil = document.getElementById("hasilSirkuit");

  if (edgesInput === "" || pathInput === "") {
    hasil.classList.add("show");
    hasil.innerHTML = `
      <h3>Input belum lengkap</h3>
      <p>Masukkan daftar sisi dan urutan lintasan terlebih dahulu.</p>
      <p>Contoh sisi: A-B, B-C, C-D</p>
      <p>Contoh lintasan: A-B-C-D</p>
    `;
    return;
  }

  const dataSisi = ubahSisiKeSet(edgesInput);
  const setSisi = dataSisi.setSisi;

  const lintasan = pathInput
    .split("-")
    .map(simpul => simpul.trim().toUpperCase())
    .filter(simpul => simpul !== "");

  if (lintasan.length < 2) {
    hasil.classList.add("show");
    hasil.innerHTML = `
      <h3>Lintasan terlalu pendek</h3>
      <p>Lintasan minimal memiliki 2 simpul, misalnya A-B atau A-B-C.</p>
    `;
    return;
  }

  let output = "<h3>Hasil Pengecekan Graf Lintasan</h3>";
  output += `<p><b>Daftar lintasan:</b> ${lintasan.join(" → ")}</p>`;

  let semuaSisiValid = true;
  let detailPemeriksaan = "<ul>";

  for (let i = 0; i < lintasan.length - 1; i++) {
    const dari = lintasan[i];
    const ke = lintasan[i + 1];
    const sisi = `${dari}-${ke}`;

    if (setSisi.has(sisi)) {
      detailPemeriksaan += `<li>${dari} ke ${ke}: ada sisi, valid.</li>`;
    } else {
      detailPemeriksaan += `<li>${dari} ke ${ke}: tidak ada sisi, tidak valid.</li>`;
      semuaSisiValid = false;
    }
  }

  detailPemeriksaan += "</ul>";

  output += "<p><b>Pemeriksaan setiap sisi:</b></p>";
  output += detailPemeriksaan;

  output += "<p><b>Pembuktian manual:</b></p>";

  if (semuaSisiValid) {
    output += "<p>Semua pasangan simpul berurutan memiliki sisi pada graf.</p>";
    output += `<p class="benar"><b>Kesimpulan:</b> Urutan ${lintasan.join("-")} merupakan lintasan valid.</p>`;
  } else {
    output += "<p>Ada pasangan simpul berurutan yang tidak memiliki sisi pada graf.</p>";
    output += `<p class="salah"><b>Kesimpulan:</b> Urutan ${lintasan.join("-")} bukan lintasan valid.</p>`;
  }

  if (dataSisi.sisiTidakValid.length > 0) {
    output += `
      <p><b>Catatan:</b> Ada format sisi yang tidak valid:</p>
      <p>${dataSisi.sisiTidakValid.join(", ")}</p>
      <p>Gunakan format sisi seperti A-B.</p>
    `;
  }

  hasil.classList.add("show");
  hasil.innerHTML = output;
}

function isiContoh() {
  document.getElementById("edgesInput").value = "A-B, B-C, C-D";
  document.getElementById("pathInput").value = "A-B-C-D";
}

function resetKalkulator() {
  document.getElementById("edgesInput").value = "";
  document.getElementById("pathInput").value = "";

  const hasil = document.getElementById("hasilSirkuit");
  hasil.classList.remove("show");
  hasil.innerHTML = "";
}

function toggleContoh(nomor) {
  const konten = document.getElementById("contoh" + nomor);

  if (konten.style.display === "block") {
    konten.style.display = "none";
  } else {
    konten.style.display = "block";
  }
}

function cekKuis() {
  const q1 = document.getElementById("q1").value.trim().toLowerCase();
  const q2 = document.getElementById("q2").value.trim().toLowerCase();
  const q3 = document.getElementById("q3").value.trim().toLowerCase();
  const q4 = document.getElementById("q4").value.trim().toLowerCase();
  const q5 = document.getElementById("q5").value.trim().toLowerCase();

  let skor = 0;
  let pembahasan = "<h3>Pembahasan Kuis</h3>";

  if (q1.includes("terhubung")) {
    skor++;
    pembahasan += "<p>1. Benar. Lintasan adalah urutan simpul yang saling terhubung.</p>";
  } else {
    pembahasan += "<p>1. Salah. Jawaban yang benar adalah terhubung.</p>";
  }

  if (q2 === "ya" || q2.includes("iya")) {
    skor++;
    pembahasan += "<p>2. Benar. A-B-C-D termasuk lintasan karena semua sisi tersedia.</p>";
  } else {
    pembahasan += "<p>2. Salah. A-B-C-D termasuk lintasan valid.</p>";
  }

  if (q3 === "tidak" || q3 === "ga" || q3 === "gak" || q3 === "nggak") {
    skor++;
    pembahasan += "<p>3. Benar. Lintasan tidak harus kembali ke simpul awal.</p>";
  } else {
    pembahasan += "<p>3. Salah. Lintasan tidak harus kembali ke simpul awal.</p>";
  }

  if (q4 === "tidak" || q4 === "ga" || q4 === "gak" || q4 === "nggak") {
    skor++;
    pembahasan += "<p>4. Benar. Jika tidak ada sisi antar simpul, maka lintasan tidak valid.</p>";
  } else {
    pembahasan += "<p>4. Salah. Jawaban yang benar adalah tidak.</p>";
  }

  if (q5 === "ya" || q5.includes("iya")) {
    skor++;
    pembahasan += "<p>5. Benar. A-B-C-A tetap termasuk lintasan karena semua sisi terhubung.</p>";
  } else {
    pembahasan += "<p>5. Salah. A-B-C-A termasuk lintasan.</p>";
  }

  const hasil = document.getElementById("hasilKuis");
  hasil.classList.add("show");
  hasil.innerHTML = `<p><b>Skor kamu: ${skor} / 5</b></p>` + pembahasan;
}
