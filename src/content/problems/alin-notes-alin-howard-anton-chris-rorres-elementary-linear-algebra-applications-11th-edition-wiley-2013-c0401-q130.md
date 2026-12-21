---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q130"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.3 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex73"
question_number: 5
question_label: "5"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q130.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 441 / book p. 427)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 5-8, find an orthogonal change of variables that eliminates the cross product terms in the quadratic form $Q$, and express $Q$ in terms of the new variables.

5. $Q = 2x_1^2 + 2x_2^2 - 2x_1x_2$

## Hint

The matrix is $\begin{bmatrix} 2 & -1 \\ -1 & 2 \end{bmatrix}$ with eigenvalues 3 and 1.

## Solution

The matrix of $Q$ is $A = \begin{bmatrix} 2 & -1 \\ -1 & 2 \end{bmatrix}$ with eigenvalues $3$ and $1$ and orthonormal eigenvectors $\frac{1}{\sqrt{2}}(1,-1)$ and $\frac{1}{\sqrt{2}}(1,1)$. With $\mathbf{x} = P\mathbf{y}$,
$$P = \frac{1}{\sqrt{2}}\begin{bmatrix} 1 & 1 \\ -1 & 1 \end{bmatrix}, \qquad Q = 3y_1^2 + y_2^2.$$
