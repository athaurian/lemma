---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q53"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-es91"
question_number: 10
question_label: "10"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q53.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 514 / book p. 500)"
rubric_files: []
has_diagram: false
---

## Problem

(a) Show that the matrix
$$\begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$$
has no $LU$-decomposition.

(b) Find a $PLU$-decomposition of this matrix.

## Hint

If $A = LU$, compare the (1,1) and (2,1) entries.

## Solution

(a) Suppose $\begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix} = LU$ with $L = \begin{bmatrix} l_{11} & 0 \\ l_{21} & l_{22} \end{bmatrix}$ and $U = \begin{bmatrix} u_{11} & u_{12} \\ 0 & u_{22} \end{bmatrix}$. The $(1,2)$ entry gives $l_{11}u_{12} = 1$, so $l_{11} \neq 0$ and $u_{12} \neq 0$. The $(1,1)$ entry gives $l_{11}u_{11} = 0$, so $u_{11} = 0$. But then the $(2,1)$ entry is $l_{21}u_{11} + l_{22}\cdot 0 = 0$, contradicting the value $1$. Hence no such factorization exists.

(b) Interchange the rows first:
$$\begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix} = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}\begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}\begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix},$$
that is, $P = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$, $L = I$, $U = I$ (the permuted matrix is already upper triangular).
