---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q205"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.7, Exercise Set 1.7"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es17"
question_number: 42
question_label: "42"
language: "en"
topics:
  - "matrix-algebra"
  - "linear-systems"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q205.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 90)"
rubric_files: []
has_diagram: false
---

## Problem

In the text we defined a matrix $A$ to be symmetric if $A^T=A$. Analogously, a matrix $A$ is said to be skew-symmetric if $A^T=-A$. Exercises 41–45 are concerned with matrices of this type.

42. Find all values of $a$, $b$, $c$, and $d$ for which $A$ is skew-symmetric.

$$A=\begin{bmatrix}0&2a-3b+c&3a-5b+5c\\-2&0&5a-8b+6c\\-3&-5&d\end{bmatrix}$$

## Hint

A skew-symmetric matrix has zero diagonal entries, and each entry equals the negative of its mirror image across the main diagonal.

## Solution

The diagonal condition gives $d=0$. Comparing each entry with its mirror image gives

$$2a-3b+c=2\quad(\text{from }a_{12}=-a_{21})$$
$$3a-5b+5c=3\quad(\text{from }a_{13}=-a_{31})$$
$$5a-8b+6c=5\quad(\text{from }a_{23}=-a_{32})$$

From the first equation $c=2-2a+3b$. Substituting into the second gives $-7a+10b=-7$, that is $7a-10b=7$, and the third equation reduces to the same relation. So $b$ is free: with $b=7t$ we get $a=1+10t$ and $c=t$. Hence

$$\begin{bmatrix}a\\b\\c\\d\end{bmatrix}=\begin{bmatrix}1\\0\\0\\0\end{bmatrix}+t\begin{bmatrix}10\\7\\1\\0\end{bmatrix}$$

for any real number $t$.
