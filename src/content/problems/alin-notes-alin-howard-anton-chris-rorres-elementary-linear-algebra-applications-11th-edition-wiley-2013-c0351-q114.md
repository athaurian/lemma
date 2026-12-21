---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q114"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.2, Exercise Set 6.2"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es62"
question_number: 4
question_label: "4"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q114.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 375 / book p. 361)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 3–4, find the cosine of the angle between the vectors with respect to the standard inner product on $P_2$.

4. $p = x - x^2$, $q = 7 + 3x + 3x^2$

## Hint

Use the coefficient vectors with the standard inner product on $P_2$, $\langle p, q\rangle = a_0b_0 + a_1b_1 + a_2b_2$.

## Solution

The coefficient vectors are $(0, 1, -1)$ and $(7, 3, 3)$, so
$$\langle p, q\rangle = 0\cdot 7 + 1\cdot 3 + (-1)\cdot 3 = 0.$$
The norms are $\|p\| = \sqrt{0 + 1 + 1} = \sqrt{2}$ and $\|q\| = \sqrt{49 + 9 + 9} = \sqrt{67}$, both nonzero. Hence
$$\cos\theta = \frac{0}{\sqrt{2}\sqrt{67}} = 0,$$
so $p$ and $q$ are orthogonal.
