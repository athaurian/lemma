---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q86"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.3 (Linear Independence)"
paper_slug: "alin-anton-11e-es43"
question_number: 86
question_label: "14"
language: "en"
topics:
  - "vector-spaces"
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q86.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 211)"
rubric_files: []
has_diagram: false
---

## Problem

In each part, let $T_A: \mathbb{R}^3 \to \mathbb{R}^3$ be multiplication by $A$, and let $\mathbf{u}_1 = (1, 0, 0)$, $\mathbf{u}_2 = (2, -1, 1)$, and $\mathbf{u}_3 = (0, 1, 1)$. Determine whether the set $\{T_A(\mathbf{u}_1), T_A(\mathbf{u}_2), T_A(\mathbf{u}_3)\}$ is linearly independent in $\mathbb{R}^3$.

(a) $A = \begin{bmatrix} 1 & 1 & 2 \\ 1 & 0 & -3 \\ 2 & 2 & 0 \end{bmatrix}$

(b) $A = \begin{bmatrix} 1 & 1 & 1 \\ 1 & 1 & -3 \\ 2 & 2 & 0 \end{bmatrix}$

## Hint

Compute the three images and check the rank of the resulting $3 \times 3$ matrix.

## Solution

(a) $T_A(\mathbf{u}_1) = (1, 1, 2)$, $T_A(\mathbf{u}_2) = (3, -1, 2)$, $T_A(\mathbf{u}_3) = (3, -3, 2)$. The determinant of the matrix with these as columns is nonzero, so the set is linearly independent.

(b) $T_A(\mathbf{u}_1) = (1, 1, 2)$, $T_A(\mathbf{u}_2) = (2, -2, 2)$, $T_A(\mathbf{u}_3) = (2, -2, 2)$. The second and third images are equal, so the set is linearly dependent.
