---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q54"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.2 (Subspaces)"
paper_slug: "alin-anton-11e-es42"
question_number: 54
question_label: "20"
language: "en"
topics:
  - "vector-spaces"
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q54.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 201)"
rubric_files: []
has_diagram: false
---

## Problem

In each part, let $T_A: \mathbb{R}^3 \to \mathbb{R}^2$ be multiplication by $A$, and let $\mathbf{u}_1 = (0, 1, 1)$ and $\mathbf{u}_2 = (2, -1, 1)$ and $\mathbf{u}_3 = (1, 1, -2)$. Determine whether the set $\{T_A(\mathbf{u}_1), T_A(\mathbf{u}_2), T_A(\mathbf{u}_3)\}$ spans $\mathbb{R}^2$.

(a) $A = \begin{bmatrix} 1 & 1 & 0 \\ 0 & 1 & -1 \end{bmatrix}$

(b) $A = \begin{bmatrix} 0 & 1 & 0 \\ 1 & 1 & -3 \end{bmatrix}$

## Hint

Compute the three images and check the rank of the $2 \times 3$ matrix they form.

## Solution

(a) $T_A(\mathbf{u}_1) = (1, 0)$, $T_A(\mathbf{u}_2) = (1, -2)$, $T_A(\mathbf{u}_3) = (2, 3)$. The first two are linearly independent, so the set spans $\mathbb{R}^2$.

(b) $T_A(\mathbf{u}_1) = (1, -2)$, $T_A(\mathbf{u}_2) = (-1, -2)$, $T_A(\mathbf{u}_3) = (1, 8)$. The first two are linearly independent, so the set spans $\mathbb{R}^2$.
