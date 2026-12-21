---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q132"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.2, Exercise Set 6.2"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es62"
question_number: 22
question_label: "22"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q132.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 375 / book p. 361)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 21–24, confirm that the Cauchy–Schwarz inequality holds for the given vectors using the stated inner product.

22. $U = \begin{bmatrix} -1 & 2 \\ 6 & 1 \end{bmatrix}$ and $V = \begin{bmatrix} 1 & 0 \\ 3 & 3 \end{bmatrix}$ using the standard inner product on $M_{22}$.

## Hint

Compute $\langle U, V\rangle$, $\langle U, U\rangle$, and $\langle V, V\rangle$ by summing the products of corresponding entries.

## Solution

$$\langle U, V\rangle = (-1)(1) + 2(0) + 6(3) + 1(3) = -1 + 0 + 18 + 3 = 20,$$
$$\langle U, U\rangle = 1 + 4 + 36 + 1 = 42, \qquad \langle V, V\rangle = 1 + 0 + 9 + 9 = 19.$$
Then $|\langle U, V\rangle|^2 = 400$ and $\langle U, U\rangle\langle V, V\rangle = 42\cdot 19 = 798$, so
$$400 \le 798,$$
and the inequality holds.
