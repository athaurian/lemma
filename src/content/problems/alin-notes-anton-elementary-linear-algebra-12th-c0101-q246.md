---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q246"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.2 (Evaluating Determinants by Row Reduction)"
paper_slug: "alin-anton-12e-es22"
question_number: 25
question_label: "25"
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

$$\begin{vmatrix} a_{1} & b_{1} & a_{1}+b_{1}+c_{1} \\ a_{2} & b_{2} & a_{2}+b_{2}+c_{2} \\ a_{3} & b_{3} & a_{3}+b_{3}+c_{3} \end{vmatrix} = \begin{vmatrix} a_{1} & b_{1} & c_{1} \\ a_{2} & b_{2} & c_{2} \\ a_{3} & b_{3} & c_{3} \end{vmatrix}$$

## Hint

Replace column 3 by column 3 minus column 1 minus column 2.

## Solution

Apply $C_{3} \leftarrow C_{3} - C_{1} - C_{2}$. Adding a multiple of one column to another does not change the determinant, and the third column becomes

$$\begin{bmatrix} (a_{1}+b_{1}+c_{1}) - a_{1} - b_{1} \\ (a_{2}+b_{2}+c_{2}) - a_{2} - b_{2} \\ (a_{3}+b_{3}+c_{3}) - a_{3} - b_{3} \end{bmatrix} = \begin{bmatrix} c_{1} \\ c_{2} \\ c_{3} \end{bmatrix}.$$

Therefore

$$\begin{vmatrix} a_{1} & b_{1} & a_{1}+b_{1}+c_{1} \\ a_{2} & b_{2} & a_{2}+b_{2}+c_{2} \\ a_{3} & b_{3} & a_{3}+b_{3}+c_{3} \end{vmatrix} = \begin{vmatrix} a_{1} & b_{1} & c_{1} \\ a_{2} & b_{2} & c_{2} \\ a_{3} & b_{3} & c_{3} \end{vmatrix}.$$
