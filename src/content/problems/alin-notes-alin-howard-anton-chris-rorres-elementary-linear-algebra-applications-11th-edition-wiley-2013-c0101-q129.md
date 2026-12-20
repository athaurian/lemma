---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q129"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 2.2 (Evaluating Determinants by Row Reduction)"
paper_slug: "alin-anton-11e-es22"
question_number: 3
question_label: "3"
language: "en"
topics:
  - "determinants"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q129.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 131)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 1–4, verify that $\det(A) = \det(A^T)$.

$$A = \begin{bmatrix} 2 & -1 & 3 \\ 1 & 2 & 4 \\ 5 & -3 & 6 \end{bmatrix}$$

## Hint

Expand along the first row for $A$, then expand along the first row for $A^T$.

## Solution

Expanding along the first row of $A$,
$$\det(A) = 2\begin{vmatrix} 2 & 4 \\ -3 & 6 \end{vmatrix} - (-1)\begin{vmatrix} 1 & 4 \\ 5 & 6 \end{vmatrix} + 3\begin{vmatrix} 1 & 2 \\ 5 & -3 \end{vmatrix}$$
$$= 2(12 + 12) + 1(6 - 20) + 3(-3 - 10) = 48 - 14 - 39 = -5.$$
The transpose is $A^T = \begin{bmatrix} 2 & 1 & 5 \\ -1 & 2 & -3 \\ 3 & 4 & 6 \end{bmatrix}$, and
$$\det(A^T) = 2\begin{vmatrix} 2 & -3 \\ 4 & 6 \end{vmatrix} - 1\begin{vmatrix} -1 & -3 \\ 3 & 6 \end{vmatrix} + 5\begin{vmatrix} -1 & 2 \\ 3 & 4 \end{vmatrix}$$
$$= 2(12 + 12) - 1(-6 + 9) + 5(-4 - 6) = 48 - 3 - 50 = -5.$$
Hence $\det(A) = \det(A^T)$.
