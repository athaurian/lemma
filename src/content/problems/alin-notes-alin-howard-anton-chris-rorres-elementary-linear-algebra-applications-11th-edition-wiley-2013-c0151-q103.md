---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q103"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.3 (Orthogonality)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es33"
question_number: 31
question_label: "31"
language: "en"
topics:
  - "vectors-in-plane-and-space"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q103.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 177 / book p. 163)"
rubric_files: []
has_diagram: false
---

## Problem

31. Do the points $A(1, 1, 1)$, $B(-2, 0, 3)$, and $C(-3, -1, 1)$ form the vertices of a right triangle? Explain.

## Hint

Compute the three side vectors and check whether two are orthogonal.

## Solution

$\overrightarrow{BA} = A - B = (3, 1, -2)$, $\overrightarrow{BC} = C - B = (-1, -1, -2)$, and $\overrightarrow{AC} = C - A = (-4, -2, 0)$.

$\overrightarrow{BA}\cdot\overrightarrow{BC} = -3 - 1 + 4 = 0$, so the sides $BA$ and $BC$ meet at a right angle at $B$. Yes, the points form a right triangle (with the right angle at $B$).
