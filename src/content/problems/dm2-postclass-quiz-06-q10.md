---
id: "dm2-postclass-quiz-06-q10"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 06 - Kode Soal EB (Discrete Mathematics 2)"
paper_slug: "dm2-postclass-quiz-06-eb"
question_number: 2
question_label: "2EB"
points: 30
language: "id"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
rubric_typo_suspected: true
source_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ6/Solusi PCQ-06 update 27032026.pdf (p. 9-10)"
rubric_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ6/Solusi PCQ-06 update 27032026.pdf (p. 9-10)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: the solution sheet is the only source, but it prints the full question stem, so the Problem section is transcribed from it."
  - "Kode Soal BG, DK and EB are three quiz codes, so each variant is filed as its own paper."
  - "Academic year and term inferred from the printed date (Kamis, 12 Maret 2026) as 2025/2026 Even."
  - "The printed sub-part weights [10] and [15] sum to 25 while the stem states 30 points."
---

## Problem

Jelaskan bagaimana pemanfaatan fungsi pembangkit untuk menghitung banyaknya cara untuk membayar senilai 45 ribu rupiah menggunakan uang pecahan 1 ribu-an, 5 ribu-an, dan 10 ribu-an berdasarkan syarat berikut.

a. [10] Urutan uang tidak diperhatikan.

b. [15] Urutan uang diperhatikan.

## Hint

When order is ignored, one factor $\frac{1}{1-z^{c}}$ per denomination chooses how many notes of value $c$ are used. When order matters, use $\frac{1}{1-(z+z^{5}+z^{10})}$, or weight each multiset by $1/(n_1!\,n_5!\,n_{10}!)$ and multiply by the number of orderings.

## Solution

Let $n_1$, $n_5$, $n_{10}$ be the numbers of 1, 5 and 10 thousand notes used, so $n_1 + 5n_5 + 10n_{10} = 45$.

**a. Order ignored.** A payment is determined by the multiset $(n_1, n_5, n_{10})$, so the count is

$$[z^{45}] \frac{1}{(1-z)(1-z^5)(1-z^{10})} = 30.$$

**b. Order matters.** A payment is now a word over $\{1,5,10\}$ with total value 45, and choosing the number of notes gives

$$[z^{45}] \left(1 + (z+z^5+z^{10}) + (z+z^5+z^{10})^2 + \cdots\right) = [z^{45}] \frac{1}{1 - z - z^5 - z^{10}} = 415917.$$

The rubric's alternative records for each multiset the weight $1/(n_1!\,n_5!\,n_{10}!)$ and multiplies it by $p! = (n_1+n_5+n_{10})!$, the number of distinct orderings of that multiset. A dynamic-programming enumeration confirms both values, 30 and 415917.

## Rubric Notes

Point weight printed in the source: 30 points in the stem, with sub-parts marked [10] and [15].

Official solution, verbatim (math in KaTeX):

a. [10] Urutan uang tidak diperhatikan.

Banyaknya cara untuk membayar senilai 45 ribu rupiah tanpa memperhatikan urutan dapat diperoleh dari koefisien dari $z^{45}$ pada perkalian fungsi pembangkit berikut.

$$(z^{0} + z^{1} + z^{2} + z^{3} + \cdots)(z^{0} + z^{5} + z^{10} + z^{15} + \cdots)(z^{0} + z^{10} + z^{20} + z^{30} + \cdots)$$

b. [15] Urutan uang diperhatikan.

Banyaknya cara untuk membayar senilai 45 ribu rupiah dengan memperhatikan urutan dapat diperoleh dari koefisien $z^{45}$ pada penjumlahan fungsi pembangkit berikut.

$$(z^{1} + z^{5} + z^{10})^{0} + (z^{1} + z^{5} + z^{10})^{1} + (z^{1} + z^{5} + z^{10})^{2} + \cdots$$

Cara lain:

Cari variasi perkalian term yang menghasilkan koefisien $z^{45}$ pada

$$(z^{0} + z^{1} + \frac{z^{2}}{2!} + \frac{z^{3}}{3!} + \cdots)(z^{0} + z^{5} + \frac{z^{10}}{2!} + \frac{z^{15}}{3!} + \cdots)(z^{0} + z^{10} + \frac{z^{20}}{2!} + \frac{z^{30}}{3!} + \cdots),$$

kemudian hasil koefisien masing-masing variasi dikalikan dengan $p!$ dimana $p$ adalah jumlah lembar uang yang dibayarkan untuk variasi tersebut.

Misalnya contoh variasi yang menghasilkan koefisien $z^{45}$ antara lain:

- $\frac{z^{45}}{45!} \cdot z^{0} \cdot z^{0}$ merepresentasikan pembayaran dengan 45 lembar 1 ribu-an $\to$ kalikan dengan $45!$ diperoleh 1 cara.
- $\frac{z^{5}}{5!} \cdot \frac{z^{10}}{2!} \cdot \frac{z^{30}}{3!}$ merepresentasikan pembayaran dengan 5 lembar 1 ribu-an, 2 lembar 5 ribu-an, dan 3 lembar 10 ribu-an (ada 10 lembar) $\to$ kalikan dengan $10!$ diperoleh $\mathbf{1/144} \cdot 10!$ cara.
- Dst hingga semua variasi telah dienumerasi, kemudian dijumlah total cara untuk masing-masing variasi.

[Verification Note: the sub-part weights [10] and [15] sum to 25, while the stem prints [30 poin]. The stem weight is recorded in points and the sub-part weights are transcribed as printed.]
