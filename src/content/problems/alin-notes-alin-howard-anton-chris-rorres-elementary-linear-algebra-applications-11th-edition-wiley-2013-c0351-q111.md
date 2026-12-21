---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q111"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.2, Exercise Set 6.2"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es62"
question_number: 1
question_label: "1"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q111.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 375 / book p. 361)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 1–2, find the cosine of the angle between the vectors with respect to the Euclidean inner product.

1. (a) $u = (1, -3)$, $v = (2, 4)$

(b) $u = (-1, 5, 2)$, $v = (2, 4, -9)$

(c) $u = (1, 0, 1, 0)$, $v = (-3, -3, -3, -3)$

## Hint

In a real inner product space the cosine of the angle is given by $\cos\theta = \dfrac{\langle u, v\rangle}{\|u\|\,\|v\|}$, and for the Euclidean inner product $\langle u, v\rangle$ is the ordinary dot product.

## Solution

(a) Here $\langle u, v\rangle = 1\cdot 2 + (-3)\cdot 4 = 2 - 12 = -10$, $\|u\| = \sqrt{1 + 9} = \sqrt{10}$, and $\|v\| = \sqrt{4 + 16} = \sqrt{20} = 2\sqrt{5}$. Hence
$$\cos\theta = \frac{-10}{\sqrt{10}\cdot 2\sqrt{5}} = \frac{-10}{10\sqrt{2}} = -\frac{\sqrt{2}}{2}.$$

(b) Here $\langle u, v\rangle = (-1)(2) + 5\cdot 4 + 2(-9) = -2 + 20 - 18 = 0$, so $\cos\theta = 0$ and the vectors are orthogonal.

(c) Here $\langle u, v\rangle = 1(-3) + 0(-3) + 1(-3) + 0(-3) = -6$, $\|u\| = \sqrt{2}$, and $\|v\| = \sqrt{4\cdot 9} = 6$. Hence
$$\cos\theta = \frac{-6}{6\sqrt{2}} = -\frac{\sqrt{2}}{2}.$$
