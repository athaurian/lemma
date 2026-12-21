---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q118"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.2, Exercise Set 6.2"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es62"
question_number: 8
question_label: "8"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q118.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 375 / book p. 361)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 7–8, determine whether the vectors are orthogonal with respect to the Euclidean inner product.

8. (a) $u = (u_1, u_2, u_3)$, $v = (0, 0, 0)$

(b) $u = (-4, 6, -10, 1)$, $v = (2, 1, -2, 9)$

(c) $u = (a, b, c)$, $v = (-c, 0, a)$

## Hint

Compute the dot product in each part. The zero vector is orthogonal to every vector.

## Solution

(a) $u\cdot v = u_1\cdot 0 + u_2\cdot 0 + u_3\cdot 0 = 0$, so the vectors are orthogonal. Indeed the zero vector is orthogonal to every vector.

(b) $u\cdot v = (-4)(2) + 6\cdot 1 + (-10)(-2) + 1\cdot 9 = -8 + 6 + 20 + 9 = 27 \neq 0$, so the vectors are not orthogonal.

(c) $u\cdot v = a(-c) + b\cdot 0 + c(a) = -ac + ac = 0$, so the vectors are orthogonal.
