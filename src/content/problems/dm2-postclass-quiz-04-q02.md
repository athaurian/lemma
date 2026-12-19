---
id: "dm2-postclass-quiz-04-q02"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 04 - Tipe Kerinci (Discrete Mathematics 2)"
paper_slug: "dm2-postclass-quiz-04-kerinci"
question_number: 2
question_label: "2K"
points: 35
language: "id"
topics:
  - "advanced-counting"
difficulty: 3
question_format: "open"
verification: "rubric-verified"
rubric_typo_suspected: true
source_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ4/PCQ-04-Kerinci-contoh_solusi.pdf (p. 1-3)"
rubric_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ4/PCQ-04-Kerinci-contoh_solusi.pdf (p. 1-3)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: the solution sheet is the only source, but it prints the full question stem, so the Problem section is transcribed verbatim from it."
  - "Tipe Kerinci, Tipe Rinjani and Tipe Semeru are three quiz codes, so each variant is filed as its own paper."
  - "Parts (a) and (b) share one setup and are kept in a single file. The 35 points cover the whole item, and no per-part weights are printed."
  - "Academic year and term inferred from the printed date (Kamis, 26 Februari 2026) as 2025/2026 Even."
---

## Problem

Danang diterima menjadi security analyst intern dan diberi tugas untuk menganalisis seberapa aman password untuk aplikasi X dengan kriteria tertentu.

Ketentuan password aplikasi X:

- Terdiri alfabet huruf lowercase (a-z) dan angka (0-9)
- Jumlah huruf vokal (huruf ‘a’, ‘i’, ‘u’, ‘e’, ‘o’) dalam password harus berjumlah ganjil. Contoh password yang valid: “m4tdis”, “fasilkom”, “27february”. Contoh password yang tidak valid: “abcde”, “0123”

Jika $a_n$ adalah jumlah password yang valid dengan panjang $n$ (password memiliki jumlah karakter = $n$).

a. Modelkan $a_n$ dengan teknik berhitung dasar (aturan penjumlahan, aturan perkalian, permutasi, kombinasi). Anda cukup memberikan ide pemodelan pakai teknik ini, tidak harus sampai selesai (selama ide pemodelan tersampaikan dengan jelas). Apa kekurangan pemodelan permasalahan ini dengan teknik berhitung dasar?

b. Modelkan $a_n$ dengan relasi rekurensi. Jelaskan ide pemodelan Anda sampai diperoleh persamaan relasi rekurensi. Lengkapi dengan syarat awal dan informasi untuk $n$ berapa persamaan relasi rekurensi berlaku.

## Hint

For (a), split by the number of vowels $k$ and choose their positions with $\binom{n}{k}$. For (b), track valid passwords (odd vowel count) and invalid ones (even vowel count): appending a consonant or digit keeps a valid password valid, while appending a vowel turns an invalid password valid.

## Solution

**Part (a).** A password of length $n$ with exactly $k$ vowels is built by choosing the $k$ vowel positions, filling them with one of 5 vowels, and filling the other $n-k$ positions with one of $31$ characters (21 consonants plus 10 digits):

$$\binom{n}{k} 5^k 31^{n-k}.$$

The vowel count must be odd, so

$$a_n = \sum_{k \text{ odd},\, 1 \le k \le n} \binom{n}{k} 5^k 31^{n-k}.$$

The weakness is that this splits the problem into individual cases: $k = 1, 3, 5, \ldots$ has to be enumerated one by one, and each term requires a binomial coefficient and repeated multiplications, which is expensive to compute.

**Part (b).** Let $b_n$ be the number of invalid passwords of length $n$, those with an even number of vowels. Every length-$n$ string over the 36 characters is either valid or invalid, so

$$b_n = 36^n - a_n.$$

Take a valid password of length $n-1$ (odd vowel count). Appending a consonant or a digit (31 choices) keeps the vowel count odd, giving $31 a_{n-1}$ valid passwords. Take an invalid password of length $n-1$ (even vowel count). Appending a vowel (5 choices) makes the count odd, giving $5 b_{n-1}$ more. Therefore

$$a_n = 31 a_{n-1} + 5 b_{n-1} = 31 a_{n-1} + 5(36^{n-1} - a_{n-1}) = 26 a_{n-1} + 5 \cdot 36^{n-1}$$

for $n \ge 2$, with $a_1 = 5$ (the five one-letter vowels). As a check, $a_2 = 26 \cdot 5 + 5 \cdot 36 = 310$, which matches the direct count $2 \cdot 5 \cdot 31$ of length-2 passwords with exactly one vowel.

## Rubric Notes

Point weight printed in the source: 35 points for the whole item, with no per-part weights.

Official solution for part (a), verbatim (math in KaTeX):

Jika menggunakan teknik berhitung dasar, kita perlu mengenumerasi berapa jumlah huruf vokal dalam password.

Jumlah huruf vokal bisa 1: $C_1^n \cdot 5^1 \cdot 31^{n-1}$

Jumlah huruf vokal bisa 3: $C_3^n \cdot 5^3 \cdot 31^{n-3}$

dst.

- $5^k$ menyatakan ada k digit yang bisa diisi dengan 5 kemungkinan huruf vokal.
- $31^{n-k}$ menyatakan ada (n – k) digit yang bisa diisi dengan 31 kemungkinan huruf konsonan atau angka.
- $C_k^n$ menyatakan k posisi digit (dari 1 sampai n) yang akan dipilih untuk ditempati oleh huruf vokal.

Jumlah variasi password yang valid:

Jika n ganjil =

$$\sum_{k=1}^{n} C_k^n \cdot 5^k \cdot 31^{n-k}$$

Jika n genap =

$$\sum_{k=1}^{n-1} C_k^n \cdot 5^k \cdot 31^{n-k}$$

Kelemahan pemodelan dengan teknik berhitung dasar:

- Pemodelan perlu dipecah jadi beberapa kasus individual. Variasi jumlah huruf vokal yang valid (k=1, 3, 5, …) perlu dienumerasi satu per satu.
- Perhitungannya akan “mahal” bagi komputer karena perlu menerapkan perhitungan kombinasi dan operasi perkalian berkali-kali.

Official solution for part (b), verbatim (math in KaTeX):

Kasus 1:

Dari password yang valid dengan panjang n-1, kita bisa menambahkan digit terakhir berupa huruf konsonan atau angka. Ada 21 huruf konsonan dan 10 angka berbeda.

Jumlah huruf vokal tidak berubah. Sebelumnya ganjil pada password valid panjang n-1, tetap ganjil pada password valid panjang n. Tidak ada penambahan huruf vokal.

$31 \cdot a_{n-1}$

Kasus 2:

Misalkan $b_n$ adalah jumlah password yang invalid dengan panjang n

Dari password yang invalid dengan panjang n-1, kita bisa menambahkan digit terakhir berupa huruf vokal. Ada 5 huruf vokal berbeda.

Jumlah huruf vokal genap pada password invalid (panjang n-1) berubah menjadi ganjil pada password panjang n karena ada penambahan huruf vokal.

$5 \cdot b_{n-1}$

Jumlah kemungkinan password panjang n (tanpa constraint): $36^n$

sehingga $b_n = 36^n - a_n$

Jadi, persamaan relasi rekurensi untuk $a_n$

$$a_n = 31 \cdot a_{n-1} + 5 \cdot b_{n-1}$$
$$a_n = 31 \cdot a_{n-1} + 5 \cdot (36^{n-1} - a_{n-1})$$
$$a_n = 26 \cdot a_{n-1} + 5 \cdot 36^{n-1}$$

untuk $n \ge 2$. Syarat awal: $a_1 = 5$

[Verification Note: The printed sum in part (a) runs over every $k$ in the range, but only odd $k$ are valid because the vowel count must be odd. For $n = 3$ the printed formula gives $16865$, while the odd-$k$ sum and a brute-force count both give $14540$.]
