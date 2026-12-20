---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q107"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 2.1 (Determinants by Cofactor Expansion)"
paper_slug: "alin-anton-11e-es21"
question_number: 35
question_label: "35"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 126)"
rubric_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 748, Answers to Exercises)"
has_diagram: false
---

## Problem

By inspection, what is the relationship between the following determinants?
$$d_1 = \begin{vmatrix} a & b & c \\ d & 1 & f \\ g & 0 & 1 \end{vmatrix} \quad \text{and} \quad d_2 = \begin{vmatrix} a+\lambda & b & c \\ d & 1 & f \\ g & 0 & 1 \end{vmatrix}$$

## Hint

A determinant is linear in each row separately, and the first rows differ only in the first entry.

## Solution

The two determinants differ only in the first row, and
$$(a+\lambda,\ b,\ c) = (a,\ b,\ c) + \lambda(1,\ 0,\ 0).$$

By linearity of the determinant in the first row,

$$\begin{aligned} d_2 &= \begin{vmatrix} a & b & c \\ d & 1 & f \\ g & 0 & 1 \end{vmatrix} + \lambda \begin{vmatrix} 1 & 0 & 0 \\ d & 1 & f \\ g & 0 & 1 \end{vmatrix} \\ &= d_1 + \lambda \cdot 1 = d_1 + \lambda, \end{aligned}$$

because the second determinant is upper triangular with diagonal entries $1, 1, 1$. Therefore $d_2 = d_1 + \lambda$, that is, $d_1 + \lambda = d_2$.

## Rubric Notes

Official answer (Answers to Exercises, p. 748): 35. $d_1 + \lambda = d_2$.
