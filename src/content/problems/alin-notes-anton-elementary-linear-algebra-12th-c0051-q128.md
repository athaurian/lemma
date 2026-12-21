---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q128"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.5, Exercise Set 1.5"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es15"
question_number: 27
question_label: "27"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q128.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 75)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 27-28, show that the matrices $A$ and $B$ are row equivalent by finding a sequence of elementary row operations that produces $B$ from $A$, and then use that result to find a matrix $C$ such that $CA=B$.

27. $A=\begin{bmatrix}1&2&3\\1&4&1\\2&1&9\end{bmatrix}$, $B=\begin{bmatrix}1&0&5\\0&2&-2\\1&1&4\end{bmatrix}$

## Hint

Each elementary row operation is multiplication by an elementary matrix, so $C$ is the product of those matrices.

## Solution

Starting from $A$:
1. $R_2\leftarrow R_2-R_1$ gives $\begin{bmatrix}1&2&3\\0&2&-2\\2&1&9\end{bmatrix}$.
2. $R_3\leftarrow R_3-2R_1$ gives $\begin{bmatrix}1&2&3\\0&2&-2\\0&-3&3\end{bmatrix}$.
3. $R_3\leftarrow R_3+\frac32R_2$ gives $\begin{bmatrix}1&2&3\\0&2&-2\\0&0&0\end{bmatrix}$.
4. $R_1\leftarrow R_1-R_2$ gives $\begin{bmatrix}1&0&5\\0&2&-2\\0&0&0\end{bmatrix}$.
5. $R_3\leftarrow R_3+R_1+\frac12R_2$ gives $\begin{bmatrix}1&0&5\\0&2&-2\\1&1&4\end{bmatrix}=B$.

The elementary matrices of these operations are
$$E_1=\begin{bmatrix}1&0&0\\-1&1&0\\0&0&1\end{bmatrix},\ E_2=\begin{bmatrix}1&0&0\\0&1&0\\-2&0&1\end{bmatrix},\ E_3=\begin{bmatrix}1&0&0\\0&1&0\\0&\frac32&1\end{bmatrix},\ E_4=\begin{bmatrix}1&-1&0\\0&1&0\\0&0&1\end{bmatrix},\ E_5=\begin{bmatrix}1&0&0\\0&1&0\\1&\frac12&1\end{bmatrix},$$
so $C=E_5E_4E_3E_2E_1=\begin{bmatrix}2&-1&0\\-1&1&0\\-2&1&1\end{bmatrix}$ satisfies $CA=B$.
