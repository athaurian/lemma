---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q101"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.4, Exercise Set 1.4"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es14"
question_number: 62
question_label: "T3"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q101.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 67)"
rubric_files: []
has_diagram: false
---

## Problem

T3. The *Fibonacci sequence* (named for the Italian mathematician Leonardo Fibonacci 1170-1250) is
$$0,\ 1,\ 1,\ 2,\ 3,\ 5,\ 8,\ 13,\ 21,\ 34,\ 55,\ 89,\ 144,\ldots$$
the terms of which are commonly denoted as
$$F_0,\ F_1,\ F_2,\ F_3,\ldots,\ F_n,\ldots$$
After the initial terms $F_0=0$ and $F_1=1$, each term is the sum of the previous two; that is,
$$F_n=F_{n-1}+F_{n-2}$$
Confirm that if
$$Q=\begin{bmatrix}F_2&F_1\\F_1&F_0\end{bmatrix}=\begin{bmatrix}1&1\\1&0\end{bmatrix}$$
then
$$Q^n=\begin{bmatrix}F_{n+1}&F_n\\F_n&F_0\end{bmatrix}$$

## Hint

Use induction on $n$ together with $F_{n+1}=F_n+F_{n-1}$.

## Solution

For $n=1$, $Q^1=\begin{bmatrix}1&1\\1&0\end{bmatrix}=\begin{bmatrix}F_2&F_1\\F_1&F_0\end{bmatrix}$.

Suppose $Q^n=\begin{bmatrix}F_{n+1}&F_n\\F_n&F_{n-1}\end{bmatrix}$ (for $n\ge2$ the lower right entry is $F_{n-1}$; the printed $F_0$ is correct only for $n=1$). Then
$$Q^{n+1}=Q^nQ=\begin{bmatrix}F_{n+1}&F_n\\F_n&F_{n-1}\end{bmatrix}\begin{bmatrix}1&1\\1&0\end{bmatrix}=\begin{bmatrix}F_{n+1}+F_n&F_{n+1}\\F_n+F_{n-1}&F_n\end{bmatrix}=\begin{bmatrix}F_{n+2}&F_{n+1}\\F_{n+1}&F_n\end{bmatrix},$$
using $F_{n+2}=F_{n+1}+F_n$ and $F_{n+1}=F_n+F_{n-1}$. This is the claimed form for $n+1$, so by induction it holds for all $n\ge1$ (with the lower right entry understood as $F_{n-1}$).
