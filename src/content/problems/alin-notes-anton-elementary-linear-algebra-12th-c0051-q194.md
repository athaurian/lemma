---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q194"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.7, Exercise Set 1.7"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es17"
question_number: 31
question_label: "31"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q194.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 89)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 31–32, find a diagonal matrix $A$ that satisfies the given condition.

31. $A^5=\begin{bmatrix}1&0&0\\0&-1&0\\0&0&-1\end{bmatrix}$

## Hint

If $A=\operatorname{diag}(a,b,c)$ then $A^5=\operatorname{diag}(a^5,b^5,c^5)$, so solve each scalar equation separately.

## Solution

Write $A=\operatorname{diag}(a,b,c)$. Then $a^5=1$, $b^5=-1$ and $c^5=-1$. Over the reals the fifth power is one-to-one, so $a=1$ and $b=c=-1$:

$$A=\begin{bmatrix}1&0&0\\0&-1&0\\0&0&-1\end{bmatrix}$$

Indeed $A^5=A$ because every diagonal entry is $\pm1$ and the exponent $5$ is odd.
