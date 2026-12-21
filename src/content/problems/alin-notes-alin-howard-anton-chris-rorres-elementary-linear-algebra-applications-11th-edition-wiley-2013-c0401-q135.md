---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q135"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.3 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex73"
question_number: 10
question_label: "10"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q135.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 442 / book p. 428)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 9-10, express the quadratic equation in the matrix form $\mathbf{x}^TA\mathbf{x} + K\mathbf{x} + f = 0$, where $\mathbf{x}^TA\mathbf{x}$ is the associated quadratic form and $K$ is an appropriate matrix.

10. (a) $x^2 - xy + 5x + 8y - 3 = 0$
(b) $5xy = 8$

## Hint

For $5xy = 8$ move the constant to the left and remember $5xy = 2\cdot\frac{5}{2}xy$.

## Solution

(a) $A = \begin{bmatrix} 1 & -\frac{1}{2} \\ -\frac{1}{2} & 0 \end{bmatrix}$, $K = \begin{bmatrix} 5 & 8 \end{bmatrix}$, $f = -3$.

(b) $A = \begin{bmatrix} 0 & \frac{5}{2} \\ \frac{5}{2} & 0 \end{bmatrix}$, $K = \begin{bmatrix} 0 & 0 \end{bmatrix}$, $f = -8$.
