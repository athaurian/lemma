---
id: "dm2-postclass-quiz-06-q06"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 06 - Kode Soal DK (Discrete Mathematics 2)"
paper_slug: "dm2-postclass-quiz-06-dk"
question_number: 2
question_label: "2DK"
points: 30
language: "id"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ6/Solusi PCQ-06 update 27032026.pdf (p. 5-6)"
rubric_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ6/Solusi PCQ-06 update 27032026.pdf (p. 5-6)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: the solution sheet is the only source, but it prints the full question stem, so the Problem section is transcribed from it."
  - "Kode Soal BG, DK and EB are three quiz codes, so each variant is filed as its own paper."
  - "Academic year and term inferred from the printed date (Kamis, 12 Maret 2026) as 2025/2026 Even."
---

## Problem

Jelaskan bagaimana pemanfaatan fungsi pembangkit untuk menghitung banyaknya cara untuk membayar senilai 63 ribu rupiah menggunakan uang pecahan 1 ribu-an, 5 ribu-an, dan 20 ribu-an berdasarkan syarat berikut.

a. [15] Urutan uang tidak diperhatikan.

b. [15] Urutan uang diperhatikan.

## Hint

When order is ignored, one factor $\frac{1}{1-z^{c}}$ per denomination chooses how many notes of value $c$ are used. When order matters, use $\frac{1}{1-(z+z^{5}+z^{20})}$, or weight each multiset by $1/(n_1!\,n_5!\,n_{20}!)$ and multiply by the number of orderings.

## Solution

Let $n_1$, $n_5$, $n_{20}$ be the numbers of 1, 5 and 20 thousand notes used, so $n_1 + 5n_5 + 20n_{20} = 63$.

**a. Order ignored.** A payment is determined by the multiset $(n_1, n_5, n_{20})$, so the count is

$$[z^{63}] \frac{1}{(1-z)(1-z^5)(1-z^{20})} = 28.$$

**b. Order matters.** A payment is now a word over $\{1,5,20\}$ with total value 63, and choosing the number of notes gives

$$[z^{63}] \left(1 + (z+z^5+z^{20}) + (z+z^5+z^{20})^2 + \cdots\right) = [z^{63}] \frac{1}{1 - z - z^5 - z^{20}} = 27092269.$$

The rubric's alternative records for each multiset the weight $1/(n_1!\,n_5!\,n_{20}!)$ and multiplies it by $p! = (n_1+n_5+n_{20})!$, the number of distinct orderings of that multiset. A dynamic-programming enumeration confirms both values, 28 and 27092269.

## Rubric Notes

Point weight printed in the source: 30 points (15 + 15).

Official solution, verbatim (math in KaTeX):

a. [15] Urutan uang tidak diperhatikan.

Banyaknya cara untuk membayar senilai 63 ribu rupiah tanpa memperhatikan urutan dapat diperoleh dari koefisien dari $z^{63}$ pada perkalian fungsi pembangkit berikut.

$$(z^{0} + z^{1} + z^{2} + z^{3} + \cdots)(z^{0} + z^{5} + z^{10} + z^{15} + \cdots)(z^{0} + z^{20} + z^{40} + z^{60} + \cdots)$$

b. [15] Urutan uang diperhatikan.

Banyaknya cara untuk membayar senilai 63 ribu rupiah dengan memperhatikan urutan dapat diperoleh dari koefisien $z^{63}$ pada penjumlahan fungsi pembangkit berikut.

$$(z^{1} + z^{5} + z^{20})^{0} + (z^{1} + z^{5} + z^{20})^{1} + (z^{1} + z^{5} + z^{20})^{2} + \cdots$$

Cara lain:

Cari variasi perkalian term yang menghasilkan koefisien $z^{63}$ pada

$$(z^{0} + z^{1} + \frac{z^{2}}{2!} + \frac{z^{3}}{3!} + \cdots)(z^{0} + z^{5} + \frac{z^{10}}{2!} + \frac{z^{15}}{3!} + \cdots)(z^{0} + z^{20} + \frac{z^{40}}{2!} + \frac{z^{60}}{3!}),$$

kemudian hasil koefisien masing-masing variasi dikalikan dengan $p!$ dimana $p$ adalah jumlah lembar uang yang dibayarkan untuk variasi tersebut.

Misalnya contoh variasi yang menghasilkan koefisien $z^{63}$ antara lain:

- $\frac{z^{63}}{63!} \cdot z^{0} \cdot z^{0}$ merepresentasikan pembayaran dengan 63 lembar 1 ribu-an $\to$ kalikan dengan $63!$ diperoleh 1 cara.
- $\frac{z^{3}}{3!} \cdot \frac{z^{20}}{4!} \cdot \frac{z^{40}}{2!}$ merepresentasikan pembayaran dengan 3 lembar 1 ribu-an, 4 lembar 5 ribu-an, dan 2 lembar 20 ribu-an (ada 9 lembar) $\to$ kalikan dengan $9!$ sehingga diperoleh $\mathbf{1/288} \cdot 9!$ cara.
- Dst hingga semua variasi telah dienumerasi, kemudian dijumlah total cara untuk masing-masing variasi.
