---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q95"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 2.1 (Determinants by Cofactor Expansion)"
paper_slug: "alin-anton-11e-es21"
question_number: 23
question_label: "23"
language: "en"
topics:
  - "determinants"
difficulty: 1
question_format: "open"
verification: "rubric-verified"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 125)"
rubric_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 748, Answers to Exercises)"
has_diagram: false
---

## Problem

In Exercises 21-26, evaluate $\det(A)$ by a cofactor expansion along a row or column of your choice.

$$A = \begin{bmatrix} 1 & k & k^2 \\ 1 & k & k^2 \\ 1 & k & k^2 \end{bmatrix}$$

## Hint

All three rows are identical.

## Solution

All three rows of $A$ are equal. Subtracting the first row from the second and third rows produces two zero rows, and that row operation does not change the determinant, so $\det(A) = 0$.

Equivalently, expanding along the first row:

$$\begin{aligned} \det(A) &= 1 \cdot \begin{vmatrix} k & k^2 \\ k & k^2 \end{vmatrix} - k \cdot \begin{vmatrix} 1 & k^2 \\ 1 & k^2 \end{vmatrix} + k^2 \cdot \begin{vmatrix} 1 & k \\ 1 & k \end{vmatrix} \\ &= 0 - 0 + 0 = 0. \end{aligned}$$

## Rubric Notes

Official answer (Answers to Exercises, p. 748): 23. $0$.
