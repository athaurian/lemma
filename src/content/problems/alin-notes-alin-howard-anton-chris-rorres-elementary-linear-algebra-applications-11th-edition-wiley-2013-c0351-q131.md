---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q131"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.2, Exercise Set 6.2"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es62"
question_number: 21
question_label: "21"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q131.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 375 / book p. 361)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 21–24, confirm that the Cauchy–Schwarz inequality holds for the given vectors using the stated inner product.

21. $u = (1, 0, 3)$, $v = (2, 1, -1)$ using the weighted Euclidean inner product $\langle u, v\rangle = 2u_1v_1 + 3u_2v_2 + u_3v_3$ in $R^3$.

## Hint

The Cauchy–Schwarz inequality says $|\langle u, v\rangle| \le \|u\|\,\|v\|$, where $\|u\| = \sqrt{\langle u, u\rangle}$. Compute all three inner products.

## Solution

$$\langle u, v\rangle = 2(1)(2) + 3(0)(1) + (3)(-1) = 4 + 0 - 3 = 1,$$
$$\langle u, u\rangle = 2(1)(1) + 3(0)(0) + (3)(3) = 11,$$
$$\langle v, v\rangle = 2(2)(2) + 3(1)(1) + (-1)(-1) = 8 + 3 + 1 = 12.$$
Then $|\langle u, v\rangle|^2 = 1$ and $\langle u, u\rangle\langle v, v\rangle = 11\cdot 12 = 132$, so
$$1 \le 132,$$
and the inequality holds.
