---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q130"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.4 (Coordinates and Basis)"
paper_slug: "alin-anton-11e-es44"
question_number: 130
question_label: "16"
language: "en"
topics:
  - "vector-spaces"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q130.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 220)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 15-16, first show that the set $S = \{A_1, A_2, A_3, A_4\}$ is a basis for $M_{22}$, then express $A$ as a linear combination of the vectors in $S$, and then find the coordinate vector of $A$ relative to $S$.

$$A_1 = \begin{bmatrix} 1 & 0 \\ 1 & 0 \end{bmatrix}, \quad A_2 = \begin{bmatrix} 1 & 1 \\ 0 & 0 \end{bmatrix}, \quad A_3 = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}, \quad A_4 = \begin{bmatrix} 0 & 0 \\ 1 & 0 \end{bmatrix}; \quad A = \begin{bmatrix} 6 & 2 \\ 5 & 3 \end{bmatrix}$$

## Hint

Flatten everything to vectors in $\mathbb{R}^4$ and solve the $4 \times 4$ system.

## Solution

Flattened as row vectors $(a, b, c, d)$:
$$A_1 = (1, 0, 1, 0), \quad A_2 = (1, 1, 0, 0), \quad A_3 = (1, 0, 0, 1), \quad A_4 = (0, 0, 1, 0).$$
The determinant of the matrix with these as rows is nonzero, so $S$ is a basis for $M_{22}$.

Solving $A = c_1A_1 + c_2A_2 + c_3A_3 + c_4A_4$ with $A = (6, 2, 5, 3)$ gives the system
$$\begin{aligned} c_1 + c_3 &= 6 \\ c_1 + c_2 &= 2 \\ c_1 + c_4 &= 5 \\ c_3 &= 3 \end{aligned}$$
so $c_3 = 3$, $c_1 = 3$, $c_2 = -1$, and $c_4 = 2$. Hence
$$A = 3A_1 - A_2 + 3A_3 + 2A_4, \qquad (A)_S = (3, -1, 3, 2).$$
