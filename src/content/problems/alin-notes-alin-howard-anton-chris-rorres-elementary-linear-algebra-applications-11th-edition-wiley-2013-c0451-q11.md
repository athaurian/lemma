---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q11"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.5 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex75"
question_number: 8
question_label: "8"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q11.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 457 / book p. 443)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 7-8, verify that the eigenvalues of the Hermitian matrix $A$ are real and that eigenvectors from different eigenspaces are orthogonal (see Theorem 7.5.2).

8. $A = \begin{bmatrix} 0 & 2i \\ -2i & 2 \end{bmatrix}$

## Hint

Compute $\det(\lambda I - A)$, check that the roots are real, and dot the eigenvectors from the two eigenspaces.

## Solution

The characteristic polynomial is
$$\det(\lambda I - A) = \begin{vmatrix} \lambda & -2i \\ 2i & \lambda-2 \end{vmatrix} = \lambda(\lambda-2) - (-2i)(2i) = \lambda^2 - 2\lambda - 4.$$
Its roots are $\lambda = 1 \pm \sqrt{5}$, both real.

For $\lambda_1 = 1+\sqrt{5}$ the equation $-\lambda_1 x + 2i y = 0$ gives $x = 2iy/\lambda_1$, so with $y = 1+\sqrt{5}$ we get $\mathbf{v}_1 = (2i,\ 1+\sqrt{5})$.

For $\lambda_2 = 1-\sqrt{5}$ the same equation gives $\mathbf{v}_2 = (2i,\ 1-\sqrt{5})$.

Their complex dot product is
$$\mathbf{v}_1 \cdot \mathbf{v}_2 = (2i)\overline{(2i)} + (1+\sqrt{5})\overline{(1-\sqrt{5})} = 4 + (1+\sqrt{5})(1-\sqrt{5}) = 4 - 4 = 0,$$
so eigenvectors from different eigenspaces are orthogonal.
