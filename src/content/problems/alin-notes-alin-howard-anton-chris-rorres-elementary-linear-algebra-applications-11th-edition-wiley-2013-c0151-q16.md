---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q16"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.1 (Vectors in 2-Space, 3-Space, and n-Space)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es31"
question_number: 16
question_label: "16"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q16.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 155 / book p. 141)"
rubric_files: []
has_diagram: false
---

## Problem

16. For what value(s) of $t$, if any, is the given vector parallel to $\mathbf{u} = (4, -1)$?

(a) $(8t, -2)$

(b) $(8t, 2t)$

(c) $(1, t^2)$

## Hint

The vector $(a, b)$ is parallel to $(4, -1)$ exactly when $(a, b) = k(4, -1)$ for some scalar $k$, that is, when $b = -a/4$.

## Solution

(a) $(8t, -2) = k(4, -1)$ gives $k = 2$ and $8t = 8$, so $t = 1$.

(b) $(8t, 2t) = k(4, -1)$ gives $8t = 4k$ and $2t = -k$; eliminating $k$ gives $8t = -8t$, so $t = 0$. (At $t = 0$ the vector is $\mathbf{0}$, which is parallel to every vector.)

(c) $(1, t^2) = k(4, -1)$ gives $k = \tfrac{1}{4}$ and $t^2 = -\tfrac{1}{4}$, which has no real solution.
