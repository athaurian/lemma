---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q10"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.5 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex75"
question_number: 7
question_label: "7"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q10.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 457 / book p. 443)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 7-8, verify that the eigenvalues of the Hermitian matrix $A$ are real and that eigenvectors from different eigenspaces are orthogonal (see Theorem 7.5.2).

7. $A = \begin{bmatrix} 3 & 2-3i \\ 2+3i & -1 \end{bmatrix}$

## Hint

Solve $\det(\lambda I - A) = 0$ for the eigenvalues, then compute one eigenvector for each eigenvalue and take their complex dot product.

## Solution

The characteristic polynomial is
$$\det(\lambda I - A) = \begin{vmatrix} \lambda-3 & -2+3i \\ -2-3i & \lambda+1 \end{vmatrix} = (\lambda-3)(\lambda+1) - (2-3i)(2+3i) = \lambda^2 - 2\lambda - 16.$$
Its roots are $\lambda = 1 \pm \sqrt{17}$, which are real numbers.

For $\lambda_1 = 1+\sqrt{17}$ the equation $(A-\lambda_1 I)\mathbf{v} = \mathbf{0}$ reads $(2-\sqrt{17})x + (2-3i)y = 0$, so taking $y = \sqrt{17}-2$ gives $\mathbf{v}_1 = (2-3i,\ \sqrt{17}-2)$.

For $\lambda_2 = 1-\sqrt{17}$ the same equation is $(2+\sqrt{17})x + (2-3i)y = 0$, so taking $y = -2-\sqrt{17}$ gives $\mathbf{v}_2 = (2-3i,\ -2-\sqrt{17})$.

Their complex dot product is
$$\mathbf{v}_1 \cdot \mathbf{v}_2 = (2-3i)\overline{(2-3i)} + (\sqrt{17}-2)\overline{(-2-\sqrt{17})} = 13 + (\sqrt{17}-2)(-2-\sqrt{17}) = 13 - 13 = 0,$$
so the eigenvectors from different eigenspaces are orthogonal.
