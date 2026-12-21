---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q53"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.2 (Subspaces)"
paper_slug: "alin-anton-11e-es42"
question_number: 53
question_label: "19"
language: "en"
topics:
  - "vector-spaces"
  - "linear-transformations"
difficulty: 1
question_format: "open"
verification: "rubric-verified"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 201)"
rubric_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. A23, Answers to Exercises)"
has_diagram: false
---

## Problem

In each part, let $T_A: \mathbb{R}^2 \to \mathbb{R}^2$ be multiplication by $A$, and let $\mathbf{u}_1 = (1, 2)$ and $\mathbf{u}_2 = (-1, 1)$. Determine whether the set $\{T_A(\mathbf{u}_1), T_A(\mathbf{u}_2)\}$ spans $\mathbb{R}^2$.

(a) $A = \begin{bmatrix} 1 & -1 \\ 0 & 2 \end{bmatrix}$

(b) $A = \begin{bmatrix} 1 & -1 \\ -2 & 2 \end{bmatrix}$

## Hint

Compute the two image vectors and check whether they are linearly independent.

## Solution

(a) $T_A(\mathbf{u}_1) = (1 - 2, 0 + 4) = (-1, 4)$ and $T_A(\mathbf{u}_2) = (-1 - 1, 0 + 2) = (-2, 2)$. These are not scalar multiples of one another, so they are linearly independent and span $\mathbb{R}^2$.

(b) $T_A(\mathbf{u}_1) = (1 - 2, -2 + 4) = (-1, 2)$ and $T_A(\mathbf{u}_2) = (-1 - 1, 2 + 2) = (-2, 4) = 2(-1, 2)$. The two images are linearly dependent, so they span only a line, not $\mathbb{R}^2$.

## Rubric Notes

Official answer (Answers to Exercises, p. A23): 19. (a) The set spans $\mathbb{R}^2$ (b) The set does not span $\mathbb{R}^2$
