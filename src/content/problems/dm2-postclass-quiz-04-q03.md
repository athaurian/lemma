---
id: "dm2-postclass-quiz-04-q03"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 04 - Tipe Kerinci (Discrete Mathematics 2)"
paper_slug: "dm2-postclass-quiz-04-kerinci"
question_number: 3
question_label: "3K"
points: 20
language: "id"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ4/PCQ-04-Kerinci-contoh_solusi.pdf (p. 4)"
rubric_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ4/PCQ-04-Kerinci-contoh_solusi.pdf (p. 4)"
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

a. $a_n = 2^n (a_{n-3}) + a_{n-4} + 1$

b. $b_n = 2(n-1) + (n-2)$

c. $c_n = (c_{n-1})(c_{n-2}) + 2 c_{n-3}$

## Hint

A relation is a recurrence when the right side refers to earlier terms $x_{n-k}$. Check linearity (no products or powers of the unknown terms), homogeneity (no term free of the sequence), and whether the coefficients depend on $n$.

## Solution

**a.** This is a recurrence, since the right side uses $a_{n-3}$ and $a_{n-4}$.
- Linear: every $a$ term is raised to the first power, with no product of two terms.
- Not homogeneous: the constant $1$ is not attached to any $a_{n-k}$.
- Coefficients are not constant: the coefficient of $a_{n-3}$ is $2^n$, which depends on $n$.

**b.** This is not a recurrence. The right side is $2(n-1) + (n-2) = 3n - 4$, a function of $n$ only, with no $b_{n-k}$.

**c.** This is a recurrence.
- Homogeneous: every term contains a $c$.
- Constant coefficients: the multipliers are $1$ and $2$.
- Not linear: the product $c_{n-1} c_{n-2}$ makes it nonlinear.

## Rubric Notes

Point weight printed in the source: 20 points.

Official solution, verbatim (math in KaTeX):

**a.** $a_n = 2^n (a_{n-3}) + a_{n-4} + 1$

Relasi rekurensi

- Linear
- Koefisien tidak konstan, karena koefisien $a_{n-3}$ adalah $2^n$
- Tidak homogen, karena ada konstanta 1 (tidak terikat dengan bentuk $a_{n-k}$, $k \ge 1$)

**b.** $b_n = 2(n-1) + (n-2)$

Bukan relasi rekurensi, karena tidak ada bentuk $b_{n-k}$ dalam ruas kanan persamaan

**c.** $c_n = (c_{n-1})(c_{n-2}) + 2 \cdot c_{n-3}$

Relasi rekurensi

- Homogen
- Koefisien konstan
- Tidak linear, karena $c_{n-1}$ terikat dengan $c_{n-2}$
