---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q81"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.3 (Orthogonality)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es33"
question_number: 9
question_label: "9"
language: "en"
topics:
  - "vectors-in-plane-and-space"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q81.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 176 / book p. 162)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 7-10, determine whether the given planes are parallel.

9. $2y = 8x - 4z + 5$ and $x = \tfrac{1}{2}z + \tfrac{1}{4}y$

## Hint

Rewrite each equation with zero on the right and compare the coefficient vectors.

## Solution

Rewrite: $8x - 2y - 4z + 5 = 0$, with normal $(8, -2, -4) = 2(4, -1, -2)$, and $x - \tfrac{1}{4}y - \tfrac{1}{2}z = 0$, with normal $(1, -\tfrac{1}{4}, -\tfrac{1}{2}) = \tfrac{1}{4}(4, -1, -2)$.

Both normals are multiples of $(4, -1, -2)$, so the planes are parallel.
