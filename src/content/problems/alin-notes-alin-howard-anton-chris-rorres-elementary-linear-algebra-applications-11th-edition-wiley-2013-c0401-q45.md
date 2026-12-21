---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q45"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 6 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-supp6"
question_number: 9
question_label: "9"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q45.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 414 / book p. 400)"
rubric_files: []
has_diagram: false
---

## Problem

9. Is there a weighted Euclidean inner product on $R^2$ for which the vectors $(1, 2)$ and $(3, -1)$ form an orthonormal set? Justify your answer.

## Hint

Try to solve for weights $w_1, w_2 > 0$ from the orthogonality and the two unit-length conditions.

## Solution

Suppose such weights $w_1, w_2 > 0$ exist. Orthogonality gives
$$\langle (1,2), (3,-1)\rangle = 3w_1 - 2w_2 = 0, \qquad w_2 = \frac{3}{2}w_1.$$
The first vector having length 1 gives
$$\langle (1,2), (1,2)\rangle = w_1 + 4w_2 = w_1 + 6w_1 = 7w_1 = 1, \qquad w_1 = \frac{1}{7}.$$
But then
$$\langle (3,-1), (3,-1)\rangle = 9w_1 + w_2 = \frac{9}{7} + \frac{3}{14} = \frac{3}{2} \neq 1,$$
a contradiction. So no such weighted Euclidean inner product exists.
