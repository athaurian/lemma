---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q133"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.4 (Coordinates and Basis)"
paper_slug: "alin-anton-11e-es44"
question_number: 133
question_label: "19"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 220)"
rubric_files: []
has_diagram: false
---

## Problem

In words, explain why the sets of vectors in parts (a) to (d) are not bases for the indicated vector spaces.

(a) $\mathbf{u}_1 = (1, 2)$, $\mathbf{u}_2 = (0, 3)$, $\mathbf{u}_3 = (1, 5)$ for $\mathbb{R}^2$

(b) $\mathbf{u}_1 = (-1, 3, 2)$, $\mathbf{u}_2 = (6, 1, 1)$ for $\mathbb{R}^3$

(c) $\mathbf{p}_1 = 1 + x + x^2$, $\mathbf{p}_2 = x$ for $P_2$

(d) $A = \begin{bmatrix} 1 & 0 \\ 2 & 3 \end{bmatrix}$, $B = \begin{bmatrix} 6 & 0 \\ -1 & 4 \end{bmatrix}$, $C = \begin{bmatrix} 3 & 0 \\ 1 & 7 \end{bmatrix}$, $D = \begin{bmatrix} 5 & 0 \\ 4 & 2 \end{bmatrix}$ for $M_{22}$

## Hint

Compare the number of vectors with the dimension, or look for a coordinate that every vector has equal to zero.

## Solution

(a) Three vectors in the two-dimensional space $\mathbb{R}^2$ must be linearly dependent (Theorem 4.3.3), so they cannot be a basis.

(b) Only two vectors cannot span the three-dimensional space $\mathbb{R}^3$ (Theorem 4.5.2b).

(c) Only two vectors cannot span the three-dimensional space $P_2$.

(d) Every one of these matrices has $0$ in the $(1,2)$ entry, so every linear combination also has $0$ there. But $M_{22}$ contains matrices with a nonzero $(1,2)$ entry, for example $\begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}$. Hence the set does not span $M_{22}$.
