---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q123"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.2, Exercise Set 6.2"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es62"
question_number: 13
question_label: "13"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q123.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 375 / book p. 361)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 13–14, show that the vectors are not orthogonal with respect to the Euclidean inner product on $R^2$, and then find a value of $k$ for which the vectors are orthogonal with respect to the weighted Euclidean inner product $\langle u, v\rangle = 2u_1v_1 + ku_2v_2$.

13. $u = (1, 3)$, $v = (2, -1)$

## Hint

First compute the ordinary dot product. Then impose $\langle u, v\rangle = 2u_1v_1 + ku_2v_2 = 0$ and solve for $k$.

## Solution

With the Euclidean inner product,
$$u\cdot v = 1\cdot 2 + 3(-1) = -1 \neq 0,$$
so the vectors are not orthogonal.

For the weighted inner product,
$$\langle u, v\rangle = 2(1)(2) + k(3)(-1) = 4 - 3k.$$
Setting this equal to zero gives $k = \dfrac{4}{3}$.
