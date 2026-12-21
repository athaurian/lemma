---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q134"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.3 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex73"
question_number: 9
question_label: "9"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q134.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 442 / book p. 428)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 9-10, express the quadratic equation in the matrix form $\mathbf{x}^TA\mathbf{x} + K\mathbf{x} + f = 0$, where $\mathbf{x}^TA\mathbf{x}$ is the associated quadratic form and $K$ is an appropriate matrix.

9. (a) $2x^2 + xy + x - 6y + 2 = 0$
(b) $y^2 + 7x - 8y - 5 = 0$

## Hint

Take $A$ symmetric from the quadratic terms, $K$ the row vector of linear coefficients, and $f$ the constant.

## Solution

(a) $A = \begin{bmatrix} 2 & \frac{1}{2} \\ \frac{1}{2} & 0 \end{bmatrix}$, $K = \begin{bmatrix} 1 & -6 \end{bmatrix}$, $f = 2$.

(b) $A = \begin{bmatrix} 0 & 0 \\ 0 & 1 \end{bmatrix}$, $K = \begin{bmatrix} 7 & -8 \end{bmatrix}$, $f = -5$.
