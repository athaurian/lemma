---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q85"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.3 (Linear Independence)"
paper_slug: "alin-anton-11e-es43"
question_number: 85
question_label: "13"
language: "en"
topics:
  - "vector-spaces"
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 211)"
rubric_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. A24, Answers to Exercises)"
has_diagram: false
---

## Problem

In each part, let $T_A: \mathbb{R}^2 \to \mathbb{R}^2$ be multiplication by $A$, and let $\mathbf{u}_1 = (1, 2)$ and $\mathbf{u}_2 = (-1, 1)$. Determine whether the set $\{T_A(\mathbf{u}_1), T_A(\mathbf{u}_2)\}$ is linearly independent in $\mathbb{R}^2$.

(a) $A = \begin{bmatrix} 1 & -1 \\ 0 & 2 \end{bmatrix}$

(b) $A = \begin{bmatrix} 1 & -1 \\ -2 & 2 \end{bmatrix}$

## Hint

Compute the two images and test whether one is a scalar multiple of the other.

## Solution

(a) $T_A(\mathbf{u}_1) = (-1, 4)$ and $T_A(\mathbf{u}_2) = (-2, 2)$. These are not multiples of one another, so the set is linearly independent.

(b) $T_A(\mathbf{u}_1) = (-1, 2)$ and $T_A(\mathbf{u}_2) = (-2, 4) = 2(-1, 2)$. The set is linearly dependent.

## Rubric Notes

Official answer (Answers to Exercises, p. A24): 13. (a) Linearly independent (b) Linearly dependent
