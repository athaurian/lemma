---
id: "dm2-slides-drekuren-1-12-diktat-q07"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - Relasi Rekurensi (drekuren 1-12)"
paper_slug: "dm2-slides-drekuren-1-12-diktat"
question_number: 7
question_label: "Contoh 7"
points: null
language: "id"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-drekuren-1-12-diktat-q07.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/02 - Teknik Berhitung Lanjut/drekuren_1_12_diktat.pdf (p. 5)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture notes (diktat) filed with the slides. The document prints no academic year or term."
---

## Problem

Suatu barisan angka desimal $(0, 1, 2, 3, 4, 5, 6, 7, 8, 9)$ panjang $n$ disebut sebagai codeword yang sah bila jumlah angka 0 pada barisan tersebut adalah genap. Tentukan jumlah codeword panjang $n$ yang sah.

## Hint

Let $x_n$ be the number of valid codewords and $y_n$ the number of invalid ones. A valid codeword of length $n$ is obtained either by appending a nonzero digit to a valid one or by appending 0 to an invalid one.

## Solution

Let $x_n$ be the number of valid length-$n$ codewords and $y_n$ the number of invalid ones, so $x_n + y_n = 10^n$.

For $n = 1$ the valid codewords are $1, 2, \ldots, 9$, so $x_1 = 9$ and $y_1 = 10 - x_1 = 1$.

For $n \ge 2$, a valid codeword of length $n$ arises in exactly one of two ways:

- append a nonzero digit to a valid codeword of length $n-1$: $9x_{n-1}$ possibilities
- append the digit 0 to an invalid codeword of length $n-1$: $y_{n-1}$ possibilities

Therefore

$$x_n = 9x_{n-1} + y_{n-1} \quad \text{untuk } n \ge 2.$$

Since $y_{n-1} = 10^{n-1} - x_{n-1}$,

$$x_n = 9x_{n-1} + (10^{n-1} - x_{n-1}) = 8x_{n-1} + 10^{n-1} \quad \text{untuk } n \ge 2.$$

As a check, $x_2 = 8\cdot 9 + 10 = 82$.

The closed form is $x_n = \frac{10^n + 8^n}{2}$: it satisfies $x_n = 8x_{n-1} + 10^{n-1}$ and $x_1 = 9$. Equivalently, choosing the positions of the zeros gives $x_n = \sum_{k \text{ genap}} \binom{n}{k} 9^{n-k} = \frac{(9+1)^n + (9-1)^n}{2}$.
