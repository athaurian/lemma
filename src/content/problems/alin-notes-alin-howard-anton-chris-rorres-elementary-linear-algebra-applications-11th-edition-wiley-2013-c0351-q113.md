---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q113"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.2, Exercise Set 6.2"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es62"
question_number: 3
question_label: "3"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q113.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 375 / book p. 361)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 3–4, find the cosine of the angle between the vectors with respect to the standard inner product on $P_2$.

3. $p = -1 + 5x + 2x^2$, $q = 2 + 4x - 9x^2$

## Hint

On $P_2$ the standard inner product is $\langle p, q\rangle = a_0b_0 + a_1b_1 + a_2b_2$ for $p = a_0 + a_1x + a_2x^2$ and $q = b_0 + b_1x + b_2x^2$, and $\cos\theta = \langle p, q\rangle/(\|p\|\,\|q\|)$.

## Solution

The coefficient vectors are $(-1, 5, 2)$ and $(2, 4, -9)$, so
$$\langle p, q\rangle = (-1)(2) + 5\cdot 4 + 2(-9) = -2 + 20 - 18 = 0.$$
Also $\|p\| = \sqrt{1 + 25 + 4} = \sqrt{30}$ and $\|q\| = \sqrt{4 + 16 + 81} = \sqrt{101}$, both nonzero. Hence
$$\cos\theta = \frac{0}{\sqrt{30}\sqrt{101}} = 0,$$
so $p$ and $q$ are orthogonal.
