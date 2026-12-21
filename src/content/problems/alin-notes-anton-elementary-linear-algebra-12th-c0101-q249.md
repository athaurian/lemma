---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q249"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.2 (Evaluating Determinants by Row Reduction)"
paper_slug: "alin-anton-12e-es22"
question_number: 28
question_label: "28"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 146)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 25–28, confirm the identities without evaluating any of the determinants directly.

$$\begin{vmatrix} a_{1} & b_{1}+ta_{1} & c_{1}+rb_{1}+sa_{1} \\ a_{2} & b_{2}+ta_{2} & c_{2}+rb_{2}+sa_{2} \\ a_{3} & b_{3}+ta_{3} & c_{3}+rb_{3}+sa_{3} \end{vmatrix} = \begin{vmatrix} a_{1} & a_{2} & a_{3} \\ b_{1} & b_{2} & b_{3} \\ c_{1} & c_{2} & c_{3} \end{vmatrix}$$

## Hint

Subtract $t$ times column 1 from column 2, then subtract $r$ times the new column 2 and $s$ times column 1 from column 3.

## Solution

Apply $C_{2} \leftarrow C_{2} - tC_{1}$. The second column becomes $(b_{1}, b_{2}, b_{3})^{T}$. Then apply $C_{3} \leftarrow C_{3} - rC_{2} - sC_{1}$, where $C_{2}$ now denotes the new second column. The third column becomes

$$(c_{i}+rb_{i}+sa_{i}) - rb_{i} - sa_{i} = c_{i} \qquad (i = 1, 2, 3).$$

Adding a multiple of one column to another does not change the determinant, so the left-hand side equals

$$\begin{vmatrix} a_{1} & b_{1} & c_{1} \\ a_{2} & b_{2} & c_{2} \\ a_{3} & b_{3} & c_{3} \end{vmatrix}.$$

This is the transpose of the matrix on the right, and a matrix and its transpose have the same determinant, so it equals

$$\begin{vmatrix} a_{1} & a_{2} & a_{3} \\ b_{1} & b_{2} & b_{3} \\ c_{1} & c_{2} & c_{3} \end{vmatrix}.$$
