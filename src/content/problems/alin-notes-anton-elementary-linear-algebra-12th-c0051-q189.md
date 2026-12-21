---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q189"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.7, Exercise Set 1.7"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es17"
question_number: 26
question_label: "26"
language: "en"
topics:
  - "matrix-algebra"
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q189.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 89)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 25–26, find all values of the unknown constant(s) for which $A$ is symmetric.

26. $A=\begin{bmatrix}2&a-2b+2c&2a+b+c\\3&5&a+c\\0&-2&7\end{bmatrix}$

## Hint

A square matrix is symmetric when every entry equals its mirror image across the main diagonal, that is $a_{ij}=a_{ji}$.

## Solution

Symmetry requires three equations, one for each pair of mirrored off-diagonal entries:

$$a-2b+2c=3\quad(\text{from }a_{12}=a_{21})$$
$$2a+b+c=0\quad(\text{from }a_{13}=a_{31})$$
$$a+c=-2\quad(\text{from }a_{23}=a_{32})$$

From $a+c=-2$ we get $c=-2-a$. Substituting into the first equation gives $a-2b+2(-2-a)=3$, that is $-a-2b=7$, or $a+2b=-7$. Substituting into the second gives $2a+b-2-a=0$, that is $a+b=2$. Subtracting the two relations gives $b=-9$, then $a=11$, and finally $c=-13$. With these values the matrix becomes

$$\begin{bmatrix}2&3&0\\3&5&-2\\0&-2&7\end{bmatrix}$$

which is symmetric.
