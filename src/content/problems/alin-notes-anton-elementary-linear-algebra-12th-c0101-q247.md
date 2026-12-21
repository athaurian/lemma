---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q247"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.2 (Evaluating Determinants by Row Reduction)"
paper_slug: "alin-anton-12e-es22"
question_number: 26
question_label: "26"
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

$$\begin{vmatrix} a_{1}+b_{1}t & a_{2}+b_{2}t & a_{3}+b_{3}t \\ a_{1}t+b_{1} & a_{2}t+b_{2} & a_{3}t+b_{3} \\ c_{1} & c_{2} & c_{3} \end{vmatrix} = (1-t^{2})\begin{vmatrix} a_{1} & a_{2} & a_{3} \\ b_{1} & b_{2} & b_{3} \\ c_{1} & c_{2} & c_{3} \end{vmatrix}$$

## Hint

Subtract $t$ times row 2 from row 1, factor out $1-t^{2}$, then subtract $t$ times the new row 1 from row 2.

## Solution

Apply $R_{1} \leftarrow R_{1} - tR_{2}$, which does not change the determinant. Row 1 becomes

$$(a_{i}+b_{i}t) - t(a_{i}t+b_{i}) = (1-t^{2})a_{i} \qquad (i = 1, 2, 3).$$

Factor $1-t^{2}$ out of row 1:

$$\begin{vmatrix} a_{1}+b_{1}t & a_{2}+b_{2}t & a_{3}+b_{3}t \\ a_{1}t+b_{1} & a_{2}t+b_{2} & a_{3}t+b_{3} \\ c_{1} & c_{2} & c_{3} \end{vmatrix} = (1-t^{2})\begin{vmatrix} a_{1} & a_{2} & a_{3} \\ a_{1}t+b_{1} & a_{2}t+b_{2} & a_{3}t+b_{3} \\ c_{1} & c_{2} & c_{3} \end{vmatrix}.$$

Now apply $R_{2} \leftarrow R_{2} - tR_{1}$, again without changing the determinant. Row 2 becomes $(a_{i}t+b_{i}) - ta_{i} = b_{i}$, so

$$= (1-t^{2})\begin{vmatrix} a_{1} & a_{2} & a_{3} \\ b_{1} & b_{2} & b_{3} \\ c_{1} & c_{2} & c_{3} \end{vmatrix}.$$
