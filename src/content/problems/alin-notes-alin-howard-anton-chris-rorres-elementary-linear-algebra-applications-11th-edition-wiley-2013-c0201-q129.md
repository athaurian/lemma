---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q129"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.4 (Coordinates and Basis)"
paper_slug: "alin-anton-11e-es44"
question_number: 129
question_label: "15"
language: "en"
topics:
  - "vector-spaces"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 220)"
rubric_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. A24, Answers to Exercises)"
has_diagram: false
---

## Problem

In Exercises 15-16, first show that the set $S = \{A_1, A_2, A_3, A_4\}$ is a basis for $M_{22}$, then express $A$ as a linear combination of the vectors in $S$, and then find the coordinate vector of $A$ relative to $S$.

$$A_1 = \begin{bmatrix} 1 & 1 \\ 1 & 1 \end{bmatrix}, \quad A_2 = \begin{bmatrix} 0 & 1 \\ 1 & 1 \end{bmatrix}, \quad A_3 = \begin{bmatrix} 0 & 0 \\ 1 & 1 \end{bmatrix}, \quad A_4 = \begin{bmatrix} 0 & 0 \\ 0 & 1 \end{bmatrix}; \quad A = \begin{bmatrix} 1 & 0 \\ 1 & 0 \end{bmatrix}$$

## Hint

Flatten the matrices to vectors in $\mathbb{R}^4$. The system for the coefficients is triangular.

## Solution

Flattened as row vectors $(a, b, c, d)$, the matrices are
$$A_1 = (1, 1, 1, 1), \quad A_2 = (0, 1, 1, 1), \quad A_3 = (0, 0, 1, 1), \quad A_4 = (0, 0, 0, 1),$$
which form an upper triangular matrix with all diagonal entries $1$, hence are a basis of $\mathbb{R}^4 \cong M_{22}$.

For $A = (1, 0, 1, 0)$, solve $A = c_1A_1 + c_2A_2 + c_3A_3 + c_4A_4$: the first coordinate gives $c_1 = 1$, the second gives $c_1 + c_2 = 0$, so $c_2 = -1$, the third gives $c_1 + c_2 + c_3 = 1$, so $c_3 = 1$, and the fourth gives $c_1 + c_2 + c_3 + c_4 = 0$, so $c_4 = -1$. Hence
$$A = A_1 - A_2 + A_3 - A_4, \qquad (A)_S = (1, -1, 1, -1).$$

## Rubric Notes

Official answer (Answers to Exercises, p. A24): 15. $A = 1A_1 - 1A_2 + 1A_3 - 1A_4$, $(A)_S = (1, -1, 1, -1)$
