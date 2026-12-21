---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q15"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.1 (Vectors in 2-Space, 3-Space, and n-Space)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es31"
question_number: 15
question_label: "15"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q15.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 155 / book p. 141)"
rubric_files: []
has_diagram: false
---

## Problem

15. Which of the following vectors in $\mathbb{R}^6$, if any, are parallel to $\mathbf{u} = (-2, 1, 0, 3, 5, 1)$?

(a) $(4, 2, 0, 6, 10, 2)$

(b) $(4, -2, 0, -6, -10, -2)$

(c) $(0, 0, 0, 0, 0, 0)$

## Hint

A vector is parallel to $\mathbf{u}$ exactly when it is a scalar multiple $k\mathbf{u}$, component by component.

## Solution

(a) Not parallel. The first component would force $k = 4/(-2) = -2$, but then the second component would be $-2(1) = -2$, not $2$.

(b) Parallel: $(4, -2, 0, -6, -10, -2) = -2(-2, 1, 0, 3, 5, 1)$.

(c) Parallel: the zero vector is $0\mathbf{u}$, and the text regards the zero vector as parallel to every vector.
