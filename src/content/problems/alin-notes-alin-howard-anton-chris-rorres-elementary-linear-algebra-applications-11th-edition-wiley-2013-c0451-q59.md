---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q59"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 7 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-supp7"
question_number: 7
question_label: "7"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q59.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 459 / book p. 445)"
rubric_files: []
has_diagram: false
---

## Problem

7. Classify the quadratic form
$$x_1^2 - 3x_1x_2 + 4x_2^2$$
as
- positive definite.
- negative definite.
- indefinite.
- positive semidefinite.
- negative semidefinite.

## Hint

Write the form as $\mathbf{x}^T A\mathbf{x}$ with $A$ symmetric and apply Sylvester's criterion to the leading principal minors, or compute the eigenvalues.

## Solution

The symmetric matrix of the form is
$$A = \begin{bmatrix} 1 & -3/2 \\ -3/2 & 4 \end{bmatrix}.$$
Its leading principal minors are
$$\det(M_1) = 1 > 0, \qquad \det(M_2) = \det(A) = 1\cdot 4 - \frac{9}{4} = \frac{7}{4} > 0.$$
By Sylvester's criterion $A$ is positive definite. Equivalently, the eigenvalues are $\frac{5 \pm 3\sqrt{2}}{2}$, both positive. Hence the quadratic form is positive definite.
