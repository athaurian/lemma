---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q248"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.2 (Evaluating Determinants by Row Reduction)"
paper_slug: "alin-anton-12e-es22"
question_number: 27
question_label: "27"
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

$$\begin{vmatrix} a_{1}+b_{1} & a_{1}-b_{1} & c_{1} \\ a_{2}+b_{2} & a_{2}-b_{2} & c_{2} \\ a_{3}+b_{3} & a_{3}-b_{3} & c_{3} \end{vmatrix} = -2\begin{vmatrix} a_{1} & b_{1} & c_{1} \\ a_{2} & b_{2} & c_{2} \\ a_{3} & b_{3} & c_{3} \end{vmatrix}$$

## Hint

Subtract column 1 from column 2, factor out $-2$, then subtract the new column 2 from column 1.

## Solution

Apply $C_{2} \leftarrow C_{2} - C_{1}$, which leaves the determinant unchanged. The second column becomes

$$(a_{i}-b_{i}) - (a_{i}+b_{i}) = -2b_{i} \qquad (i = 1, 2, 3).$$

Factor $-2$ out of column 2:

$$\begin{vmatrix} a_{1}+b_{1} & a_{1}-b_{1} & c_{1} \\ a_{2}+b_{2} & a_{2}-b_{2} & c_{2} \\ a_{3}+b_{3} & a_{3}-b_{3} & c_{3} \end{vmatrix} = -2\begin{vmatrix} a_{1}+b_{1} & b_{1} & c_{1} \\ a_{2}+b_{2} & b_{2} & c_{2} \\ a_{3}+b_{3} & b_{3} & c_{3} \end{vmatrix}.$$

Finally apply $C_{1} \leftarrow C_{1} - C_{2}$, so that the first column becomes $a_{i}$:

$$= -2\begin{vmatrix} a_{1} & b_{1} & c_{1} \\ a_{2} & b_{2} & c_{2} \\ a_{3} & b_{3} & c_{3} \end{vmatrix}.$$
