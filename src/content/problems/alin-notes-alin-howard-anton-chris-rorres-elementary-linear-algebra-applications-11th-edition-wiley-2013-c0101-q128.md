---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q128"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 2.2 (Evaluating Determinants by Row Reduction)"
paper_slug: "alin-anton-11e-es22"
question_number: 2
question_label: "2"
language: "en"
topics:
  - "determinants"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q128.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 131)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 1–4, verify that $\det(A) = \det(A^T)$.

$$A = \begin{bmatrix} -6 & 1 \\ 2 & -2 \end{bmatrix}$$

## Hint

Compute the $2 \times 2$ determinant of $A$ and of its transpose.

## Solution

For $A = \begin{bmatrix} -6 & 1 \\ 2 & -2 \end{bmatrix}$,
$$\det(A) = (-6)(-2) - (1)(2) = 12 - 2 = 10.$$
The transpose is $A^T = \begin{bmatrix} -6 & 2 \\ 1 & -2 \end{bmatrix}$, so
$$\det(A^T) = (-6)(-2) - (2)(1) = 12 - 2 = 10.$$
Thus $\det(A) = \det(A^T) = 10$.
