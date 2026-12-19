---
id: "dm2-postclass-quiz-04-q06"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 04 - Tipe Rinjani (Discrete Mathematics 2)"
paper_slug: "dm2-postclass-quiz-04-rinjani"
question_number: 2
question_label: "2R"
points: 35
language: "id"
topics:
  - "advanced-counting"
difficulty: 3
question_format: "open"
verification: "rubric-verified"
rubric_typo_suspected: true
source_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ4/PCQ-04-Rinjani-contoh_solusi.pdf (p. 1-3)"
rubric_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ4/PCQ-04-Rinjani-contoh_solusi.pdf (p. 1-3)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: the solution sheet is the only source, but it prints the full question stem, so the Problem section is transcribed verbatim from it."
  - "Tipe Kerinci, Tipe Rinjani and Tipe Semeru are three quiz codes, so each variant is filed as its own paper."
  - "Parts (a) and (b) share one setup and are kept in a single file. The 35 points cover the whole item, and no per-part weights are printed."
  - "Academic year and term inferred from the printed date (Kamis, 26 Februari 2026) as 2025/2026 Even."
---

## Problem

Damar diterima menjadi security analyst intern dan diberi tugas untuk menganalisis seberapa aman password untuk aplikasi Z dengan kriteria tertentu.

Ketentuan password aplikasi Z:

- Terdiri alfabet huruf lowercase (a-z) dan angka (0-9)
- Jumlah huruf konsonan (huruf selain ‘a’, ‘i’, ‘u’, ‘e’, ‘o’) dalam password harus berjumlah genap. Contoh password yang valid: “abc”, “m4tdis”, “0123”. Contoh password yang tidak valid: “fasilkom”, “27february”

Jika $a_n$ adalah jumlah password yang valid dengan panjang $n$ (password memiliki jumlah karakter = $n$).

a. Modelkan $a_n$ dengan teknik berhitung dasar (aturan penjumlahan, aturan perkalian, permutasi, kombinasi). Anda cukup memberikan ide pemodelan pakai teknik ini, tidak harus sampai selesai (selama ide pemodelan tersampaikan dengan jelas). Apa kekurangan pemodelan permasalahan ini dengan teknik berhitung dasar?

b. Modelkan $a_n$ dengan relasi rekurensi. Jelaskan ide pemodelan Anda sampai diperoleh persamaan relasi rekurensi. Lengkap dengan syarat awal dan informasi untuk $n$ berapa persamaan relasi rekurensi berlaku.

## Hint

For (a), split by the number of consonants $k$ and choose their positions with $\binom{n}{k}$. For (b), track valid passwords (even consonant count) and invalid ones (odd consonant count): appending a vowel or digit keeps a valid password valid, while appending a consonant turns an invalid password valid.

## Solution

**Part (a).** A password of length $n$ with exactly $k$ consonants is built by choosing the $k$ consonant positions, filling them with one of 21 consonants, and filling the other $n-k$ positions with one of $15$ characters (5 vowels plus 10 digits):

$$\binom{n}{k} 21^k 15^{n-k}.$$

The consonant count must be even, so

$$a_n = \sum_{k \text{ even},\, 0 \le k \le n} \binom{n}{k} 21^k 15^{n-k}.$$

The weakness is that this splits the problem into individual cases: $k = 0, 2, 4, \ldots$ has to be enumerated one by one, and each term requires a binomial coefficient and repeated multiplications, which is expensive to compute.

**Part (b).** Let $b_n$ be the number of invalid passwords of length $n$, those with an odd number of consonants. Every length-$n$ string over the 36 characters is either valid or invalid, so

$$b_n = 36^n - a_n.$$

Take a valid password of length $n-1$ (even consonant count). Appending a vowel or a digit (15 choices) keeps the consonant count even, giving $15 a_{n-1}$ valid passwords. Take an invalid password of length $n-1$ (odd consonant count). Appending a consonant (21 choices) makes the count even, giving $21 b_{n-1}$ more. Therefore

$$a_n = 15 a_{n-1} + 21 b_{n-1} = 15 a_{n-1} + 21(36^{n-1} - a_{n-1}) = -6 a_{n-1} + 21 \cdot 36^{n-1}$$

for $n \ge 2$, with $a_1 = 15$ (5 vowels plus 10 digits). As a check, $a_2 = -6 \cdot 15 + 21 \cdot 36 = 666 = 15^2 + 21^2$, which matches the direct count.

## Rubric Notes

Point weight printed in the source: 35 points for the whole item, with no per-part weights.

Official solution for part (a), verbatim (math in KaTeX):

Jika menggunakan teknik berhitung dasar, kita perlu mengenumerasi berapa jumlah huruf konsonan dalam password.

Jumlah huruf konsonan bisa 0: $C_0^n \cdot 21^0 \cdot 15^n$

Jumlah huruf konsonan bisa 2: $C_2^n \cdot 21^2 \cdot 15^{n-2}$

dst.

- $21^k$ menyatakan ada k digit yang bisa diisi dengan 21 kemungkinan huruf konsonan.
- $15^{n-k}$ menyatakan ada (n – k) digit yang bisa diisi dengan 15 kemungkinan huruf vokal atau angka.
- $C_k^n$ menyatakan k posisi digit (dari 1 sampai n) yang akan dipilih untuk ditempati oleh huruf konsonan.

Jumlah variasi password yang valid:

Jika n ganjil =

$$\sum_{k=0}^{n-1} C_k^n \cdot 21^k \cdot 15^{n-k}$$

Jika n genap =

$$\sum_{k=0}^{n} C_k^n \cdot 21^k \cdot 15^{n-k}$$

Kelemahan pemodelan dengan teknik berhitung dasar:

- Pemodelan perlu dipecah jadi beberapa kasus individual. Variasi jumlah huruf konsonan yang valid (k=0, 2, 4, …) perlu dienumerasi satu per satu.
- Perhitungannya akan “mahal” bagi komputer karena perlu menerapkan perhitungan kombinasi dan operasi perkalian berkali-kali.

Official solution for part (b), verbatim (math in KaTeX):

Kasus 1:

Dari password yang valid dengan panjang n-1, kita bisa menambahkan digit terakhir berupa huruf vokal atau angka. Ada 5 huruf vokal dan 10 angka berbeda.

Jumlah huruf konsonan tidak berubah. Sebelumnya genap pada password valid panjang n-1, tetap genap pada password valid panjang n. Tidak ada penambahan huruf konsonan.

$15 \cdot a_{n-1}$

Kasus 2:

Misalkan $b_n$ adalah jumlah password yang invalid dengan panjang n

Dari password yang invalid dengan panjang n-1, kita bisa menambahkan digit terakhir berupa huruf konsonan. Ada 21 huruf konsonan berbeda.

Jumlah huruf konsonan ganjil pada password invalid (panjang n-1) berubah menjadi genap pada password panjang n karena ada penambahan huruf konsonan.

$21 \cdot b_{n-1}$

Jumlah kemungkinan password panjang n (tanpa constraint): $36^n$

sehingga $b_n = 36^n - a_n$

Jadi, persamaan relasi rekurensi untuk $a_n$

$$a_n = 15 \cdot a_{n-1} + 21 \cdot b_{n-1}$$
$$a_n = 15 \cdot a_{n-1} + 21 \cdot (36^{n-1} - a_{n-1})$$
$$a_n = -6 \cdot a_{n-1} + 21 \cdot 36^{n-1}$$

untuk $n \ge 2$. Syarat awal: $a_1 = 15$

[Verification Note: The printed sum in part (a) runs over every $k$ in the range, but only even $k$ are valid because the consonant count must be even. For $n = 2$ the printed formula gives $1296$, while the even-$k$ sum and a brute-force count both give $666$.]
