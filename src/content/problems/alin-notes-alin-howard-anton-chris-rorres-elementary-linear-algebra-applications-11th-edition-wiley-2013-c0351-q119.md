---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q119"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.2, Exercise Set 6.2"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es62"
question_number: 9
question_label: "9"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q119.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 375 / book p. 361)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 9–10, show that the vectors are orthogonal with respect to the standard inner product on $P_2$.

9. $p = -1 - x + 2x^2$, $q = 2x + x^2$

## Hint

With the standard inner product on $P_2$, multiply corresponding coefficients and add.

## Solution

The coefficient vectors are $(-1, -1, 2)$ and $(0, 2, 1)$, so
$$\langle p, q\rangle = (-1)(0) + (-1)(2) + 2(1) = 0 - 2 + 2 = 0.$$
Hence $p$ and $q$ are orthogonal with respect to the standard inner product on $P_2$.
