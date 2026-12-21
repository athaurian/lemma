---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q112"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.2, Exercise Set 6.2"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es62"
question_number: 2
question_label: "2"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q112.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 375 / book p. 361)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 1–2, find the cosine of the angle between the vectors with respect to the Euclidean inner product.

2. (a) $u = (-1, 0)$, $v = (3, 8)$

(b) $u = (4, 1, 8)$, $v = (1, 0, -3)$

(c) $u = (2, 1, 7, -1)$, $v = (4, 0, 0, 0)$

## Hint

Use $\cos\theta = \dfrac{\langle u, v\rangle}{\|u\|\,\|v\|}$ with the Euclidean inner product (the dot product).

## Solution

(a) $\langle u, v\rangle = (-1)(3) + 0\cdot 8 = -3$, $\|u\| = 1$, $\|v\| = \sqrt{9 + 64} = \sqrt{73}$, so
$$\cos\theta = -\frac{3}{\sqrt{73}} = -\frac{3\sqrt{73}}{73}.$$

(b) $\langle u, v\rangle = 4\cdot 1 + 1\cdot 0 + 8(-3) = 4 - 24 = -20$, $\|u\| = \sqrt{16 + 1 + 64} = 9$, $\|v\| = \sqrt{1 + 9} = \sqrt{10}$, so
$$\cos\theta = \frac{-20}{9\sqrt{10}} = -\frac{2\sqrt{10}}{9}.$$

(c) $\langle u, v\rangle = 2\cdot 4 + 1\cdot 0 + 7\cdot 0 + (-1)\cdot 0 = 8$, $\|u\| = \sqrt{4 + 1 + 49 + 1} = \sqrt{55}$, $\|v\| = 4$, so
$$\cos\theta = \frac{8}{4\sqrt{55}} = \frac{2}{\sqrt{55}} = \frac{2\sqrt{55}}{55}.$$
