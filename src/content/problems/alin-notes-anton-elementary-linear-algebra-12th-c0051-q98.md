---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q98"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.4, Exercise Set 1.4"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es14"
question_number: 59
question_label: "TF"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 67)"
rubric_files: []
has_diagram: false
---

## Problem

TF. In parts (a)-(k) determine whether the statement is true or false, and justify your answer.

(a) Two $n\times n$ matrices, $A$ and $B$, are inverses of one another if and only if $AB=BA=0$.

(b) For all square matrices $A$ and $B$ of the same size, it is true that $(A+B)^2=A^2+2AB+B^2$.

(c) For all square matrices $A$ and $B$ of the same size, it is true that $A^2-B^2=(A-B)(A+B)$.

(d) If $A$ and $B$ are invertible matrices of the same size, then $AB$ is invertible and $(AB)^{-1}=A^{-1}B^{-1}$.

(e) If $A$ and $B$ are matrices such that $AB$ is defined, then it is true that $(AB)^T=A^TB^T$.

(f) The matrix $A=\begin{bmatrix}a&b\\c&d\end{bmatrix}$ is invertible if and only if $ad-bc\neq0$.

(g) If $A$ and $B$ are matrices of the same size and $k$ is a constant, then $(kA+B)^T=kA^T+B^T$.

(h) If $A$ is an invertible matrix, then so is $A^T$.

(i) If $p(x)=a_0+a_1x+a_2x^2+\cdots+a_mx^m$ and $I$ is an identity matrix, then $p(I)=a_0+a_1+a_2+\cdots+a_m$.

(j) A square matrix containing a row or column of zeros cannot be invertible.

(k) The sum of two invertible matrices of the same size must be invertible.

## Hint

Test each claim on small matrices, and remember that matrix multiplication is not commutative.

## Solution

(a) False. Inverses require $AB=BA=I$, not $0$.

(b) False. $(A+B)^2=A^2+AB+BA+B^2$, and $AB\neq BA$ in general.

(c) False. $(A-B)(A+B)=A^2+AB-BA-B^2$, which differs from $A^2-B^2$ unless $A$ and $B$ commute.

(d) False. The correct formula is $(AB)^{-1}=B^{-1}A^{-1}$.

(e) False. The correct identity is $(AB)^T=B^TA^T$.

(f) True. This is Theorem 1.4.5: a $2\times2$ matrix is invertible exactly when its determinant $ad-bc$ is nonzero.

(g) True. $(kA+B)^T=(kA)^T+B^T=kA^T+B^T$.

(h) True. Theorem 1.4.9: $(A^T)^{-1}=(A^{-1})^T$.

(i) False. $p(I)=(a_0+a_1+\cdots+a_m)I$, a scalar multiple of the identity, not the scalar itself (unless the identity is $1\times1$).

(j) True. A zero row or column survives multiplication by any matrix, so the product cannot be $I$.

(k) False. $I+(-I)=0$ is not invertible.
