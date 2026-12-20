---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q91"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.4, Exercise Set 1.4"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es14"
question_number: 59
question_label: "TF"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 65 / book p. 51)"
rubric_files: []
has_diagram: false
---

## Problem

In parts (a)-(k) determine whether the statement is true or false, and justify your answer.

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

For each false statement a single counterexample suffices. For the true ones argue from the definitions.

## Solution

(a) False. Inverses satisfy $AB=BA=I$, not $AB=BA=0$. Indeed $AB=0$ with both nonzero is possible for noninvertible matrices.

(b) False. $(A+B)^2=A^2+AB+BA+B^2$, and $AB+BA\neq2AB$ in general. For $A=\begin{bmatrix}1&0\\0&0\end{bmatrix}$ and $B=\begin{bmatrix}0&1\\0&0\end{bmatrix}$, $(A+B)^2=\begin{bmatrix}1&1\\0&0\end{bmatrix}$ while $A^2+2AB+B^2=\begin{bmatrix}1&2\\0&0\end{bmatrix}$.

(c) False. $(A-B)(A+B)=A^2+AB-BA-B^2$, which differs from $A^2-B^2$ unless $AB=BA$.

(d) False. The correct formula is $(AB)^{-1}=B^{-1}A^{-1}$.

(e) False. The correct formula is $(AB)^T=B^TA^T$.

(f) True. This is Theorem 1.4.5.

(g) True. Transpose is additive and pulls out scalars: $(kA+B)^T=(kA)^T+B^T=kA^T+B^T$.

(h) True. If $A$ is invertible then $A^T$ is invertible with $(A^T)^{-1}=(A^{-1})^T$ by Theorem 1.4.9.

(i) False. $p(I)=(a_0+a_1+\cdots+a_m)I$, a scalar multiple of the identity, not the scalar itself (unless the scalar is interpreted as that multiple of $I$).

(j) True. Such a matrix has no inverse, as shown in Exercise 35.

(k) False. $I$ and $-I$ are invertible but $I+(-I)=0$ is not.
