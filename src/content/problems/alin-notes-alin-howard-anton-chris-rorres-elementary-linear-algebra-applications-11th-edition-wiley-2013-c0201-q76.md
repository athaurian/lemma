---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q76"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.3 (Linear Independence)"
paper_slug: "alin-anton-11e-es43"
question_number: 76
question_label: "4"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q76.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 210)"
rubric_files: []
has_diagram: false
---

## Problem

In each part, determine whether the vectors are linearly independent or are linearly dependent in $P_2$.

(a) $2 - x + 4x^2$, $3 + 6x + 2x^2$, $2 + 10x - 4x^2$

(b) $1 + 3x + 3x^2$, $x + 4x^2$, $5 + 6x + 3x^2$, $7 + 2x - x^2$

## Hint

Use coefficient vectors in the basis $1, x, x^2$ and compute a rank.

## Solution

Use the coefficient vectors:
(a) $(2, -1, 4)$, $(3, 6, 2)$, $(2, 10, -4)$. The matrix has rank $3$, so the polynomials are linearly independent.

(b) $(1, 3, 3)$, $(0, 1, 4)$, $(5, 6, 3)$, $(7, 2, -1)$. There are four vectors in the three-dimensional space $P_2$, so they are linearly dependent (the rank is $3$).
