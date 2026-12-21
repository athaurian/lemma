---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q12"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.1 (Vectors in 2-Space, 3-Space, and n-Space)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es31"
question_number: 12
question_label: "12"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q12.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 155 / book p. 141)"
rubric_files: []
has_diagram: false
---

## Problem

12. Let $\mathbf{u} = (1, 2, -3, 5, 0)$, $\mathbf{v} = (0, 4, -1, 1, 2)$, and $\mathbf{w} = (7, 1, -4, -2, 3)$. Find the components of

(a) $\mathbf{v} + \mathbf{w}$

(b) $3(2\mathbf{u} - \mathbf{v})$

(c) $(3\mathbf{u} - \mathbf{v}) - (2\mathbf{u} + 4\mathbf{w})$

(d) $\tfrac{1}{2}(\mathbf{w} - 5\mathbf{v} + 2\mathbf{u}) + \mathbf{v}$

## Hint

Vectors in $\mathbb{R}^5$: operate componentwise and mind the order of operations.

## Solution

(a) $(0, 4, -1, 1, 2) + (7, 1, -4, -2, 3) = (7, 5, -5, -1, 5)$.

(b) $3((2, 4, -6, 10, 0) - (0, 4, -1, 1, 2)) = 3(2, 0, -5, 9, -2) = (6, 0, -15, 27, -6)$.

(c) $((3, 6, -9, 15, 0) - (0, 4, -1, 1, 2)) - ((2, 4, -6, 10, 0) + (28, 4, -16, -8, 12)) = (3, 2, -8, 14, -2) - (30, 8, -22, 2, 12) = (-27, -6, 14, 12, -14)$.

(d) $\tfrac{1}{2}((7, 1, -4, -2, 3) - (0, 20, -5, 5, 10) + (2, 4, -6, 10, 0)) + (0, 4, -1, 1, 2) = \tfrac{1}{2}(9, -15, -5, 3, -7) + (0, 4, -1, 1, 2) = (\tfrac{9}{2}, -\tfrac{7}{2}, -\tfrac{7}{2}, \tfrac{5}{2}, -\tfrac{3}{2})$.
