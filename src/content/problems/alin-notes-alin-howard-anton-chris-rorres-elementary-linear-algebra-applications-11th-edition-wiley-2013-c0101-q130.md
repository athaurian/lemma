---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q130"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 2.2 (Evaluating Determinants by Row Reduction)"
paper_slug: "alin-anton-11e-es22"
question_number: 4
question_label: "4"
language: "en"
topics:
  - "determinants"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q130.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 131)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 1–4, verify that $\det(A) = \det(A^T)$.

$$A = \begin{bmatrix} 4 & 2 & -1 \\ 0 & 2 & -3 \\ -1 & 1 & 5 \end{bmatrix}$$

## Hint

Expand along a convenient row or column, then repeat the computation for the transpose.

## Solution

Expanding along the first row of $A$,
$$\det(A) = 4\begin{vmatrix} 2 & -3 \\ 1 & 5 \end{vmatrix} - 2\begin{vmatrix} 0 & -3 \\ -1 & 5 \end{vmatrix} + (-1)\begin{vmatrix} 0 & 2 \\ -1 & 1 \end{vmatrix}$$
$$= 4(10 + 3) - 2(0 - 3) - 1(0 + 2) = 52 + 6 - 2 = 56.$$
The transpose is $A^T = \begin{bmatrix} 4 & 0 & -1 \\ 2 & 2 & 1 \\ -1 & -3 & 5 \end{bmatrix}$, and
$$\det(A^T) = 4\begin{vmatrix} 2 & 1 \\ -3 & 5 \end{vmatrix} - 0 + (-1)\begin{vmatrix} 2 & 2 \\ -1 & -3 \end{vmatrix}$$
$$= 4(10 + 3) - 1(-6 + 2) = 52 + 4 = 56.$$
Hence $\det(A) = \det(A^T) = 56$.
