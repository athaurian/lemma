---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q136"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.4 (Coordinates and Basis)"
paper_slug: "alin-anton-11e-es44"
question_number: 136
question_label: "22"
language: "en"
topics:
  - "vector-spaces"
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q136.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 220)"
rubric_files: []
has_diagram: false
---

## Problem

In each part, let $T_A: \mathbb{R}^3 \to \mathbb{R}^3$ be multiplication by $A$, and let $\mathbf{u} = (1, -2, -1)$. Find the coordinate vector of $T_A(\mathbf{u})$ relative to the basis $S = \{(1, 1, 0), (0, 1, 1), (1, 1, 1)\}$ for $\mathbb{R}^3$.

(a) $A = \begin{bmatrix} 2 & -1 & 0 \\ 1 & 1 & 1 \\ 0 & -1 & 2 \end{bmatrix}$

(b) $A = \begin{bmatrix} 0 & 1 & 0 \\ 1 & 0 & 1 \\ 0 & 0 & 1 \end{bmatrix}$

## Hint

Compute $T_A(\mathbf{u}) = A\mathbf{u}$, then solve $c_1(1,1,0) + c_2(0,1,1) + c_3(1,1,1) = A\mathbf{u}$.

## Solution

(a) $A\mathbf{u} = (2 + 2, 1 - 2 - 1, 2 - 2) = (4, -2, 0)$. Solving
$$c_1(1,1,0) + c_2(0,1,1) + c_3(1,1,1) = (4,-2,0)$$
gives $c_1 + c_3 = 4$, $c_1 + c_2 + c_3 = -2$, $c_2 + c_3 = 0$. Hence $c_2 = -6$, $c_3 = 6$, $c_1 = -2$, and the coordinate vector is $(-2, -6, 6)$.

(b) $A\mathbf{u} = (-2, 1 - 1, -1) = (-2, 0, -1)$. The same system gives $c_1 + c_3 = -2$, $c_1 + c_2 + c_3 = 0$, $c_2 + c_3 = -1$, so $c_2 = 2$, $c_3 = -3$, $c_1 = 1$, and the coordinate vector is $(1, 2, -3)$.
