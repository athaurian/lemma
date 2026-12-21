---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q116"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.2, Exercise Set 6.2"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es62"
question_number: 6
question_label: "6"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q116.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 375 / book p. 361)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 5–6, find the cosine of the angle between $A$ and $B$ with respect to the standard inner product on $M_{22}$.

6. $A = \begin{bmatrix} 2 & 4 \\ -1 & 3 \end{bmatrix}$, $B = \begin{bmatrix} -3 & 1 \\ 4 & 2 \end{bmatrix}$

## Hint

Sum the products of corresponding entries, then divide by the product of the Frobenius norms.

## Solution

$$\langle A, B\rangle = 2(-3) + 4\cdot 1 + (-1)\cdot 4 + 3\cdot 2 = -6 + 4 - 4 + 6 = 0.$$
The norms are $\|A\| = \sqrt{4 + 16 + 1 + 9} = \sqrt{30}$ and $\|B\| = \sqrt{9 + 1 + 16 + 4} = \sqrt{30}$, both nonzero. Hence
$$\cos\theta = \frac{0}{\sqrt{30}\sqrt{30}} = 0,$$
so $A$ and $B$ are orthogonal.
