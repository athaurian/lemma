---
id: "dm2-postclass-quiz-04-q10"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 04 - Tipe Semeru (Discrete Mathematics 2)"
paper_slug: "dm2-postclass-quiz-04-semeru"
question_number: 2
question_label: "2S"
points: 35
language: "id"
topics:
  - "advanced-counting"
difficulty: 3
question_format: "open"
verification: "rubric-verified"
rubric_typo_suspected: true
source_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ4/PCQ-04-Semeru-contoh_solusi.pdf (p. 1-3)"
rubric_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ4/PCQ-04-Semeru-contoh_solusi.pdf (p. 1-3)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: the solution sheet is the only source, but it prints the full question stem, so the Problem section is transcribed verbatim from it."
  - "Tipe Kerinci, Tipe Rinjani and Tipe Semeru are three quiz codes, so each variant is filed as its own paper."
  - "Parts (a) and (b) share one setup and are kept in a single file. The 35 points cover the whole item, and no per-part weights are printed."
  - "Academic year and term inferred from the printed date (Kamis, 26 Februari 2026) as 2025/2026 Even."
---

## Problem

Darius diterima menjadi security analyst intern dan diberi tugas untuk menganalisis seberapa aman password untuk aplikasi Y dengan kriteria tertentu.

Ketentuan password aplikasi Y:

- Terdiri alfabet huruf lowercase (a-z) dan angka (0-9)
- Jumlah angka dalam password harus berjumlah genap. Contoh password yang valid: “abc”, “27february”, “0123”. Contoh password yang tidak valid: “f4s1lk0m”, “m4tdis”

Jika $a_n$ adalah jumlah password yang valid dengan panjang $n$ (password memiliki jumlah karakter = $n$).

a. Modelkan $a_n$ dengan teknik berhitung dasar (aturan penjumlahan, aturan perkalian, permutasi, kombinasi). Anda cukup memberikan ide pemodelan pakai teknik ini, tidak harus sampai selesai (selama ide pemodelan tersampaikan dengan jelas). Apa kekurangan pemodelan permasalahan ini dengan teknik berhitung dasar?

b. Modelkan $a_n$ dengan relasi rekurensi. Jelaskan ide pemodelan Anda sampai diperoleh persamaan relasi rekurensi. Lengkap dengan syarat awal dan informasi untuk $n$ berapa persamaan relasi rekurensi berlaku.

## Hint

For (a), split by the number of digits $k$ and choose their positions with $\binom{n}{k}$. For (b), track valid passwords (even digit count) and invalid ones (odd digit count): appending a letter keeps a valid password valid, while appending a digit turns an invalid password valid.

## Solution

**Part (a).** A password of length $n$ with exactly $k$ digits is built by choosing the $k$ digit positions, filling them with one of 10 digits, and filling the other $n-k$ positions with one of $26$ letters:

$$\binom{n}{k} 10^k 26^{n-k}.$$

The digit count must be even, so

$$a_n = \sum_{k \text{ even},\, 0 \le k \le n} \binom{n}{k} 10^k 26^{n-k}.$$

The weakness is that this splits the problem into individual cases: $k = 0, 2, 4, \ldots$ has to be enumerated one by one, and each term requires a binomial coefficient and repeated multiplications, which is expensive to compute.

**Part (b).** Let $b_n$ be the number of invalid passwords of length $n$, those with an odd number of digits. Every length-$n$ string over the 36 characters is either valid or invalid, so

$$b_n = 36^n - a_n.$$

Take a valid password of length $n-1$ (even digit count). Appending a letter (26 choices) keeps the digit count even, giving $26 a_{n-1}$ valid passwords. Take an invalid password of length $n-1$ (odd digit count). Appending a digit (10 choices) makes the count even, giving $10 b_{n-1}$ more. Therefore

$$a_n = 26 a_{n-1} + 10 b_{n-1} = 26 a_{n-1} + 10(36^{n-1} - a_{n-1}) = 16 a_{n-1} + 10 \cdot 36^{n-1}$$

for $n \ge 2$, with $a_1 = 26$ (the 26 letters). As a check, $a_2 = 16 \cdot 26 + 10 \cdot 36 = 776 = 26^2 + 10^2$, which matches the direct count.

## Rubric Notes

Point weight printed in the source: 35 points for the whole item, with no per-part weights.

Official solution for part (a), verbatim (math in KaTeX):

Jika menggunakan teknik berhitung dasar, kita perlu mengenumerasi berapa jumlah angka dalam password.

Jumlah angka bisa 0: $C_0^n \cdot 10^0 \cdot 26^n$

Jumlah angka bisa 2: $C_2^n \cdot 10^2 \cdot 26^{n-2}$

dst.

- $10^k$ menyatakan ada k digit yang bisa diisi dengan 10 kemungkinan angka.
- $26^{n-k}$ menyatakan ada (n – k) digit yang bisa diisi dengan 26 kemungkinan huruf.
- $C_k^n$ menyatakan k posisi digit (dari 1 sampai n) yang akan dipilih untuk ditempati oleh angka.

Jumlah variasi password yang valid:

Jika n ganjil =

$$\sum_{k=0}^{n-1} C_k^n \cdot 10^k \cdot 26^{n-k}$$

Jika n genap =

$$\sum_{k=0}^{n} C_k^n \cdot 10^k \cdot 26^{n-k}$$

Kelemahan pemodelan dengan teknik berhitung dasar:

- Pemodelan perlu dipecah jadi beberapa kasus individual. Variasi jumlah angka yang valid (k=0, 2, 4, …) perlu dienumerasi satu per satu.
- Perhitungannya akan “mahal” bagi komputer karena perlu menerapkan perhitungan kombinasi dan operasi perkalian berkali-kali.

Official solution for part (b), verbatim (math in KaTeX):

Kasus 1:

Dari password yang valid dengan panjang n-1, kita bisa menambahkan digit terakhir berupa huruf. Ada 26 huruf berbeda.

Jumlah angka tidak berubah. Sebelumnya genap pada password valid panjang n-1, tetap genap pada password valid panjang n. Tidak ada penambahan angka.

$26 \cdot a_{n-1}$

Kasus 2:

Misalkan $b_n$ adalah jumlah password yang invalid dengan panjang n

Dari password yang invalid dengan panjang n-1, kita bisa menambahkan digit terakhir berupa angka. Ada 10 angka berbeda.

Jumlah angka ganjil pada password invalid (panjang n-1) berubah menjadi genap pada password panjang n karena ada penambahan angka.

$10 \cdot b_{n-1}$

Jumlah kemungkinan password panjang n (tanpa constraint): $36^n$

sehingga $b_n = 36^n - a_n$

Jadi, persamaan relasi rekurensi untuk $a_n$

$$a_n = 26 \cdot a_{n-1} + 10 \cdot b_{n-1}$$
$$a_n = 26 \cdot a_{n-1} + 10 \cdot (36^{n-1} - a_{n-1})$$
$$a_n = 16 \cdot a_{n-1} + 10 \cdot 36^{n-1}$$

untuk $n \ge 2$. Syarat awal: $a_1 = 26$

[Verification Note: The printed sum in part (a) runs over every $k$ in the range, but only even $k$ are valid because the digit count must be even. For $n = 2$ the printed formula gives $1296$, while the even-$k$ sum and a brute-force count both give $776$.]
