---
id: "dm2-postclass-quiz-04-q07"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 04 - Tipe Rinjani (Discrete Mathematics 2)"
paper_slug: "dm2-postclass-quiz-04-rinjani"
question_number: 3
question_label: "3R"
points: 20
language: "id"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ4/PCQ-04-Rinjani-contoh_solusi.pdf (p. 4)"
rubric_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ4/PCQ-04-Rinjani-contoh_solusi.pdf (p. 4)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: the solution sheet is the only source, but it prints the full question stem, so the Problem section is transcribed verbatim from it."
  - "Tipe Kerinci, Tipe Rinjani and Tipe Semeru are three quiz codes, so each variant is filed as its own paper."
  - "Academic year and term inferred from the printed date (Kamis, 26 Februari 2026) as 2025/2026 Even."
---

## Problem

Cek apakah masing-masing persamaan berikut merupakan relasi rekurensi atau bukan.

Jika merupakan relasi rekurensi, tentukan karakteristiknya berdasarkan linearity (linear atau tidak), homogeneity (homogen atau tidak), dan koefisien (konstan atau tidak). Untuk karakteristik yang tidak terpenuhi (tidak linear atau tidak homogen atau tidak konstan), jelaskan alasannya.

Jika bukan relasi rekurensi, jelaskan mengapa.

a. $a_n = a_{n-5} + (n-1)(a_{n-6})$

b. $b_n = 2 b_{n-1} - (b_{n-2})^2$

c. $c_n = n(2^{n-2}) + 1$

## Hint

A relation is a recurrence when the right side refers to earlier terms $x_{n-k}$. Check linearity (no products or powers of the unknown terms), homogeneity (no term free of the sequence), and whether the coefficients depend on $n$.

## Solution

**a.** This is a recurrence, since the right side uses $a_{n-5}$ and $a_{n-6}$.
- Linear: every $a$ term is raised to the first power, with no product of two terms.
- Homogeneous: every term contains an $a$.
- Coefficients are not constant: the coefficient of $a_{n-6}$ is $n-1$, which depends on $n$.

**b.** This is a recurrence.
- Homogeneous: every term contains a $b$.
- Constant coefficients: the multiplier is $2$.
- Not linear: the term $(b_{n-2})^2$ is a power of an unknown.

**c.** This is not a recurrence. The right side is $n \cdot 2^{n-2} + 1$, a function of $n$ only, with no $c_{n-k}$.

## Rubric Notes

Point weight printed in the source: 20 points.

Official solution, verbatim (math in KaTeX):

**a.** $a_n = a_{n-5} + (n-1)(a_{n-6})$

Relasi rekurensi

- Linear
- Homogen
- Koefisien tidak konstan, karena koefisien $a_{n-6}$ adalah $n - 1$

**b.** $b_n = 2 \cdot b_{n-1} - (b_{n-2})^2$

Relasi rekurensi

- Homogen
- Koefisien konstan
- Tidak linear, karena $b_{n-2}$ terikat dengan dirinya sendiri

**c.** $c_n = n \cdot (2^{n-2}) + 1$

Bukan relasi rekurensi, karena tidak ada bentuk $c_{n-k}$ dalam ruas kanan persamaan
