---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q73"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 2.1 (Determinants by Cofactor Expansion)"
paper_slug: "alin-anton-11e-es21"
question_number: 1
question_label: "1"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 125)"
rubric_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 748, Answers to Exercises)"
has_diagram: false
---

## Problem

In Exercises 1-2, find all the minors and cofactors of the matrix $A$.

$$A = \begin{bmatrix} 1 & -2 & 3 \\ 6 & 7 & -1 \\ -3 & 1 & 4 \end{bmatrix}$$

## Hint

The minor $M_{ij}$ is the determinant of the matrix left after deleting row $i$ and column $j$, and the cofactor is $C_{ij} = (-1)^{i+j} M_{ij}$.

## Solution

Each minor is a $2 \times 2$ determinant, and the cofactor sign $(-1)^{i+j}$ alternates in a checkerboard pattern.

- $M_{11} = \begin{vmatrix} 7 & -1 \\ 1 & 4 \end{vmatrix} = 28 + 1 = 29$, so $C_{11} = 29$.
- $M_{12} = \begin{vmatrix} 6 & -1 \\ -3 & 4 \end{vmatrix} = 24 - 3 = 21$, so $C_{12} = -21$.
- $M_{13} = \begin{vmatrix} 6 & 7 \\ -3 & 1 \end{vmatrix} = 6 + 21 = 27$, so $C_{13} = 27$.
- $M_{21} = \begin{vmatrix} -2 & 3 \\ 1 & 4 \end{vmatrix} = -8 - 3 = -11$, so $C_{21} = 11$.
- $M_{22} = \begin{vmatrix} 1 & 3 \\ -3 & 4 \end{vmatrix} = 4 + 9 = 13$, so $C_{22} = 13$.
- $M_{23} = \begin{vmatrix} 1 & -2 \\ -3 & 1 \end{vmatrix} = 1 - 6 = -5$, so $C_{23} = 5$.
- $M_{31} = \begin{vmatrix} -2 & 3 \\ 7 & -1 \end{vmatrix} = 2 - 21 = -19$, so $C_{31} = -19$.
- $M_{32} = \begin{vmatrix} 1 & 3 \\ 6 & -1 \end{vmatrix} = -1 - 18 = -19$, so $C_{32} = 19$.
- $M_{33} = \begin{vmatrix} 1 & -2 \\ 6 & 7 \end{vmatrix} = 7 + 12 = 19$, so $C_{33} = 19$.

## Rubric Notes

Official answer key (p. 748, Answers to Exercises):

- $M_{11} = 29$, $C_{11} = 29$
- $M_{12} = 21$, $C_{12} = -21$
- $M_{13} = 27$, $C_{13} = 27$
- $M_{21} = -11$, $C_{21} = 11$
- $M_{22} = 13$, $C_{22} = 13$
- $M_{23} = -5$, $C_{23} = 5$
- $M_{31} = -19$, $C_{31} = -19$
- $M_{32} = -19$, $C_{32} = 19$
- $M_{33} = 19$, $C_{33} = 19$
