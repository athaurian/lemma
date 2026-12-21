---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q133"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.3 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex73"
question_number: 8
question_label: "8"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q133.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 441 / book p. 427)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 5-8, find an orthogonal change of variables that eliminates the cross product terms in the quadratic form $Q$, and express $Q$ in terms of the new variables.

8. $Q = 2x_1^2 + 5x_2^2 + 5x_3^2 + 4x_1x_2 - 4x_1x_3 - 8x_2x_3$

## Hint

The matrix is $\begin{bmatrix} 2 & 2 & -2 \\ 2 & 5 & -4 \\ -2 & -4 & 5 \end{bmatrix}$ with eigenvalues 1 (twice) and 10.

## Solution

The matrix is $A = \begin{bmatrix} 2 & 2 & -2 \\ 2 & 5 & -4 \\ -2 & -4 & 5 \end{bmatrix}$ with eigenvalues $1$ (multiplicity 2) and $10$. Orthonormal eigenvectors are
$$\lambda = 1: \frac{1}{\sqrt{5}}\begin{bmatrix} -2 \\ 1 \\ 0 \end{bmatrix}, \frac{1}{3\sqrt{5}}\begin{bmatrix} 2 \\ 4 \\ 5 \end{bmatrix}, \qquad \lambda = 10: \frac{1}{3}\begin{bmatrix} -1 \\ -2 \\ 2 \end{bmatrix}.$$
With these as the columns of $P$ and $\mathbf{x} = P\mathbf{y}$,
$$Q = y_1^2 + y_2^2 + 10y_3^2.$$
