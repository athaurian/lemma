---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q132"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.3 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex73"
question_number: 7
question_label: "7"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q132.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 441 / book p. 427)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 5-8, find an orthogonal change of variables that eliminates the cross product terms in the quadratic form $Q$, and express $Q$ in terms of the new variables.

7. $Q = 3x_1^2 + 4x_2^2 + 5x_3^2 + 4x_1x_2 - 4x_2x_3$

## Hint

The matrix is $\begin{bmatrix} 3 & 2 & 0 \\ 2 & 4 & -2 \\ 0 & -2 & 5 \end{bmatrix}$ with eigenvalues 1, 4, 7.

## Solution

The matrix is $A = \begin{bmatrix} 3 & 2 & 0 \\ 2 & 4 & -2 \\ 0 & -2 & 5 \end{bmatrix}$ with eigenvalues $1$, $4$ and $7$. An orthonormal set of eigenvectors is
$$\lambda = 1: \frac{1}{3}\begin{bmatrix} -2 \\ 2 \\ 1 \end{bmatrix}, \quad \lambda = 4: \frac{1}{3}\begin{bmatrix} 2 \\ 1 \\ 2 \end{bmatrix}, \quad \lambda = 7: \frac{1}{3}\begin{bmatrix} -1 \\ -2 \\ 2 \end{bmatrix}.$$
With these as the columns of $P$ and $\mathbf{x} = P\mathbf{y}$,
$$Q = y_1^2 + 4y_2^2 + 7y_3^2.$$
