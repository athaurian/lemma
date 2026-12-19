---
id: "dm2-slides-02-teknik-berhitung-lanjut-part-1-220926-q10"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - Teknik Berhitung Lanjut (Part 1)"
paper_slug: "dm2-slides-02-teknik-berhitung-lanjut-part-1-220926"
question_number: 10
question_label: "Contoh 4"
points: null
language: "id"
topics:
  - "advanced-counting"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-02-teknik-berhitung-lanjut-part-1-220926-q10.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/02 - Teknik Berhitung Lanjut/02 - Teknik Berhitung Lanjut (Part 1) 220926.pdf (p. 21)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide worked example (Contoh 4, answer on slide 22). The deck prints no academic year, term, or point weights."
  - "The slide derives the recurrence only and does not state a base case. The base case a_0 = 1 and the closed form were added here and checked by brute force."
---

## Problem

Sebuah PIN khusus dengan panjang $n$ terbentuk dari digit desimal (0..9). PIN tersebut valid jika jumlah angka 0-nya genap. Berapa banyak PIN valid dengan panjang $n$ yang dapat terbentuk?

## Hint

Split on the first digit: a nonzero first digit keeps the parity of the suffix, a leading 0 flips it.

## Solution

Let $a_n$ be the number of valid PINs of length $n$.

Kasus 1, the first digit is not 0: 9 choices for the first digit and then a valid PIN of length $n-1$, giving $9a_{n-1}$ PINs.

Kasus 2, the first digit is 0: the remaining $n-1$ digits must contain an odd number of zeros. Of the $10^{n-1}$ PINs of length $n-1$, $a_{n-1}$ are valid, so $10^{n-1} - a_{n-1}$ are invalid.

Adding both cases,
$$a_n = 9a_{n-1} + 10^{n-1} - a_{n-1} = 8a_{n-1} + 10^{n-1}, \qquad n \ge 1, \qquad a_0 = 1.$$
The closed form is $a_n = \dfrac{10^n + 8^n}{2}$.