---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q244"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.2 (Evaluating Determinants by Row Reduction)"
paper_slug: "alin-anton-12e-es22"
question_number: 23
question_label: "23"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 145)"
rubric_files: []
has_diagram: false
---

## Problem

Use row reduction to show that

$$\begin{vmatrix} 1 & 1 & 1 \\ a & b & c \\ a^{2} & b^{2} & c^{2} \end{vmatrix} = (b - a)(c - a)(c - b).$$

## Hint

Subtract $a$ times row 1 from row 2 and $a^{2}$ times row 1 from row 3, then factor the common factors out of the last two columns.

## Solution

Apply $R_{2} \leftarrow R_{2} - aR_{1}$ and $R_{3} \leftarrow R_{3} - a^{2}R_{1}$. Neither operation changes the determinant:

$$\begin{vmatrix} 1 & 1 & 1 \\ a & b & c \\ a^{2} & b^{2} & c^{2} \end{vmatrix} = \begin{vmatrix} 1 & 1 & 1 \\ 0 & b-a & c-a \\ 0 & b^{2}-a^{2} & c^{2}-a^{2} \end{vmatrix}.$$

Expanding along the first column,

$$= \begin{vmatrix} b-a & c-a \\ (b-a)(b+a) & (c-a)(c+a) \end{vmatrix}.$$

Factor $b-a$ out of column 1 and $c-a$ out of column 2:

$$= (b-a)(c-a)\begin{vmatrix} 1 & 1 \\ b+a & c+a \end{vmatrix} = (b-a)(c-a)\big((c+a)-(b+a)\big) = (b-a)(c-a)(c-b).$$
