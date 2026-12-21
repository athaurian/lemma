---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q142"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.6, Exercise Set 1.6"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es16"
question_number: 6
question_label: "6"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q142.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 81)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 1-8, solve the system by inverting the coefficient matrix and using Theorem 1.6.2.

6. $$\begin{aligned} -x - 2y - 3z &= 0 \\ w + x + 4y + 4z &= 7 \\ w + 3x + 7y + 9z &= 4 \\ -w - 2x - 4y - 6z &= 6 \end{aligned}$$

## Hint

Order the unknowns as $w,x,y,z$, write the system as $Ax=b$ with a $4\times4$ coefficient matrix, invert $A$, and apply $x=A^{-1}b$.

## Solution

With the unknowns ordered as $w,x,y,z$, the system is $Ax=b$ where
$$A=\begin{bmatrix}0&-1&-2&-3\\1&1&4&4\\1&3&7&9\\-1&-2&-4&-6\end{bmatrix},\qquad b=\begin{bmatrix}0\\7\\4\\6\end{bmatrix}.$$

Reducing $[A\mid I]$ to reduced row echelon form shows that $\det A=1\neq0$ and gives
$$A^{-1}=\begin{bmatrix}2&0&0&-1\\6&-3&4&1\\1&0&1&1\\-3&1&-2&-1\end{bmatrix}.$$

By Theorem 1.6.2,
$$\begin{bmatrix}w\\x\\y\\z\end{bmatrix}=A^{-1}b=\begin{bmatrix}2&0&0&-1\\6&-3&4&1\\1&0&1&1\\-3&1&-2&-1\end{bmatrix}\begin{bmatrix}0\\7\\4\\6\end{bmatrix}=\begin{bmatrix}-6\\1\\10\\-7\end{bmatrix}.$$

So the solution is $(w,x,y,z)=(-6,1,10,-7)$, which satisfies all four equations.
