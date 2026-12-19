---
id: "dm2-postclass-quiz-04-q11"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 04 - Tipe Semeru (Discrete Mathematics 2)"
paper_slug: "dm2-postclass-quiz-04-semeru"
question_number: 3
question_label: "3S"
points: 20
language: "id"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ4/PCQ-04-Semeru-contoh_solusi.pdf (p. 4)"
rubric_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ4/PCQ-04-Semeru-contoh_solusi.pdf (p. 4)"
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

a. $a_n = (n-1)(n-2)$

b. $b_n = 2 b_{n-1} - n^2 \cdot 2^n$

c. $c_n = c_{n-1} + (2n+1)^2 c_{n-2}$

## Hint

A relation is a recurrence when the right side refers to earlier terms $x_{n-k}$. Check linearity (no products or powers of the unknown terms), homogeneity (no term free of the sequence), and whether the coefficients depend on $n$.

## Solution

**a.** This is not a recurrence. The right side is the polynomial $(n-1)(n-2)$, a function of $n$ only, with no $a_{n-k}$.

**b.** This is a recurrence.
- Linear: the only unknown term is $b_{n-1}$, to the first power.
- Constant coefficients: the coefficient of $b_{n-1}$ is $2$.
- Not homogeneous: the forcing term $-n^2 2^n$ does not contain any $b_{n-k}$.

**c.** This is a recurrence.
- Linear: each unknown is raised to the first power.
- Homogeneous: every term contains a $c$.
- Coefficients are not constant: the coefficient of $c_{n-2}$ is $(2n+1)^2$, which depends on $n$.

## Rubric Notes

Point weight printed in the source: 20 points.

Official solution, verbatim (math in KaTeX):

**a.** $a_n = (n-1)(n-2)$

Bukan relasi rekurensi, karena tidak ada bentuk $a_{n-k}$ dalam ruas kanan persamaan

**b.** $b_n = 2 \cdot b_{n-1} - n^2 \cdot 2^n$

Relasi rekurensi

- Linear
- Koefisien konstan
- Tidak homogen, karena ada $-n^2 \cdot 2^n$ (tidak terikat dengan bentuk $b_{n-k}$, $k \ge 1$)

**c.** $c_n = c_{n-1} + (2n + 1)^2 \cdot c_{n-2}$

Relasi rekurensi

- Linear
- Homogen
- Koefisien tidak konstan, karena koefisien $c_{n-2}$ adalah $(2n + 1)^2$
