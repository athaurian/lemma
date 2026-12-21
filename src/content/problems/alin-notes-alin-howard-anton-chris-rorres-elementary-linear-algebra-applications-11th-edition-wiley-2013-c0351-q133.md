---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q133"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.2, Exercise Set 6.2"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es62"
question_number: 23
question_label: "23"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q133.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 375 / book p. 361)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 21–24, confirm that the Cauchy–Schwarz inequality holds for the given vectors using the stated inner product.

23. $p = -1 + 2x + x^2$ and $q = 2 - 4x^2$ using the standard inner product on $P_2$.

## Hint

Use the coefficient vectors with the standard inner product, so $\langle p, q\rangle = a_0b_0 + a_1b_1 + a_2b_2$.

## Solution

The coefficient vectors are $(-1, 2, 1)$ and $(2, 0, -4)$. Then
$$\langle p, q\rangle = (-1)(2) + 2(0) + 1(-4) = -6,$$
$$\langle p, p\rangle = 1 + 4 + 1 = 6, \qquad \langle q, q\rangle = 4 + 0 + 16 = 20.$$
Then $|\langle p, q\rangle|^2 = 36$ and $\langle p, p\rangle\langle q, q\rangle = 6\cdot 20 = 120$, so
$$36 \le 120,$$
and the inequality holds.
