---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q27"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.5 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex75"
question_number: 24
question_label: "24"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q27.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 457 / book p. 443)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 23-24, verify that the eigenvalues of the skew-Hermitian matrix $A$ are pure imaginary numbers.

24. $A = \begin{bmatrix} 0 & 3i \\ 3i & 0 \end{bmatrix}$

## Hint

Here $A$ is symmetric with purely imaginary entries. Compute the characteristic polynomial.

## Solution

The matrix is skew-Hermitian since $A^{*} = \overline{A}^{T} = \begin{bmatrix} 0 & -3i \\ -3i & 0 \end{bmatrix} = -A$.

Its characteristic polynomial is
$$\det(\lambda I - A) = \begin{vmatrix} \lambda & -3i \\ -3i & \lambda \end{vmatrix} = \lambda^2 - (-3i)^2 = \lambda^2 + 9,$$
so the eigenvalues are $\lambda = \pm 3i$, both pure imaginary.
