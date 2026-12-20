---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q176"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 2.3 (Properties of Determinants; Cramer's Rule)"
paper_slug: "alin-anton-11e-es23"
question_number: 9
question_label: "9"
language: "en"
topics:
  - "determinants"
difficulty: 1
question_format: "open"
verification: "rubric-verified"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 141)"
rubric_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 748, Answers to Exercises)"
has_diagram: false
---

## Problem

In Exercises 7-14, use determinants to decide whether the given matrix is invertible.

9. $A = \begin{bmatrix} 2 & -3 & 5 \\ 0 & 1 & -3 \\ 0 & 0 & 2 \end{bmatrix}$

## Hint

The matrix is upper triangular. The determinant of a triangular matrix is the product of its diagonal entries.

## Solution

$A$ is upper triangular, since every entry below the main diagonal is zero. For a triangular matrix the determinant is the product of the diagonal entries, which follows from repeated cofactor expansion along the first column:
$$\det(A) = \begin{vmatrix} 2 & -3 & 5 \\ 0 & 1 & -3 \\ 0 & 0 & 2 \end{vmatrix} = 2 \cdot 1 \cdot 2 = 4.$$
Since $\det(A) = 4 \neq 0$, the matrix $A$ is invertible.

## Rubric Notes

Official answer key: Invertible.
