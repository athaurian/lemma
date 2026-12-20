---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q127"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 2.2 (Evaluating Determinants by Row Reduction)"
paper_slug: "alin-anton-11e-es22"
question_number: 1
question_label: "1"
language: "en"
topics:
  - "determinants"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q127.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 131)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 1–4, verify that $\det(A) = \det(A^T)$.

$$A = \begin{bmatrix} -2 & 3 \\ 1 & 4 \end{bmatrix}$$

## Hint

Use the $2 \times 2$ formula $\det = ps - qr$ on both $A$ and $A^T$, then compare the results.

## Solution

For $A = \begin{bmatrix} -2 & 3 \\ 1 & 4 \end{bmatrix}$,
$$\det(A) = (-2)(4) - (3)(1) = -8 - 3 = -11.$$
The transpose is $A^T = \begin{bmatrix} -2 & 1 \\ 3 & 4 \end{bmatrix}$, so
$$\det(A^T) = (-2)(4) - (1)(3) = -8 - 3 = -11.$$
Both determinants equal $-11$. Therefore $\det(A) = \det(A^T)$.
