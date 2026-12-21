---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q195"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.7, Exercise Set 1.7"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es17"
question_number: 32
question_label: "32"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q195.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 89)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 31–32, find a diagonal matrix $A$ that satisfies the given condition.

32. $A^{-2}=\begin{bmatrix}9&0&0\\0&4&0\\0&0&1\end{bmatrix}$

## Hint

If $A=\operatorname{diag}(a,b,c)$ then $A^{-2}=\operatorname{diag}(a^{-2},b^{-2},c^{-2})$, so each diagonal entry of $A$ is a reciprocal square root of the corresponding entry on the right.

## Solution

Write $A=\operatorname{diag}(a,b,c)$, with all entries nonzero. Then

$$a^{-2}=9,\qquad b^{-2}=4,\qquad c^{-2}=1$$

Equivalently $a^2=1/9$, $b^2=1/4$ and $c^2=1$, which give $a=\pm1/3$, $b=\pm1/2$ and $c=\pm1$. Any choice of signs works, so the solutions are

$$A=\begin{bmatrix}\pm1/3&0&0\\0&\pm1/2&0\\0&0&\pm1\end{bmatrix}$$

The simplest choice is $A=\begin{bmatrix}1/3&0&0\\0&1/2&0\\0&0&1\end{bmatrix}$.
