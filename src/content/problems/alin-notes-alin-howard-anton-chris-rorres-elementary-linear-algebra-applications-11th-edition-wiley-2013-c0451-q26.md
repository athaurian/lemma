---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q26"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.5 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex75"
question_number: 23
question_label: "23"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q26.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 457 / book p. 443)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 23-24, verify that the eigenvalues of the skew-Hermitian matrix $A$ are pure imaginary numbers.

23. $A = \begin{bmatrix} 0 & -1+i \\ 1+i & i \end{bmatrix}$

## Hint

Compute $\det(\lambda I - A)$ and check that the roots are of the form $bi$ with $b$ real.

## Solution

First note that $A$ is skew-Hermitian: $a_{21} = 1+i = -\overline{(-1+i)}$ and the diagonal entries $0, i$ are pure imaginary.

The characteristic polynomial is
$$\det(\lambda I - A) = \begin{vmatrix} \lambda & 1-i \\ -1-i & \lambda-i \end{vmatrix} = \lambda(\lambda-i) - (1-i)(-1-i) = \lambda^2 - i\lambda + 2.$$
Factoring, $\lambda^2 - i\lambda + 2 = (\lambda - 2i)(\lambda + i)$, so the eigenvalues are $\lambda = 2i$ and $\lambda = -i$, both pure imaginary.
