---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q49"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 6 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 49
question_label: "6 Supplementary Exercise 21"
points: null
language: "en"
topics:
  - "inner-product-spaces"
  - "matrix-algebra"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 412 / book p. 398)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

21. Prove that if $ad - bc \neq 0$, then the matrix
$$A = \begin{bmatrix} a & b \\ c & d \end{bmatrix}$$
has a unique $QR$-decomposition $A = QR$, where
$$Q = \frac{1}{\sqrt{a^2 + c^2}}\begin{bmatrix} a & -c \\ c & a \end{bmatrix}, \qquad R = \frac{1}{\sqrt{a^2 + c^2}}\begin{bmatrix} a^2 + c^2 & ab + cd \\ 0 & ad - bc \end{bmatrix}.$$

## Hint

Multiply $QR$ out and simplify. For uniqueness, use that $Q$ is orthogonal with $R$ upper triangular, so $Q_2^TQ_1 = R_2R_1^{-1}$ would be both orthogonal and triangular.

## Solution

First note that $a^2 + c^2 \neq 0$: if $a = c = 0$, then $ad - bc = 0$, contrary to the hypothesis. The matrix $Q$ has orthonormal columns, since
$$\frac{1}{a^2+c^2}\begin{bmatrix} a & c \end{bmatrix}\begin{bmatrix} a \\ c \end{bmatrix} = 1, \qquad \frac{1}{a^2+c^2}\begin{bmatrix} a & c \end{bmatrix}\begin{bmatrix} -c \\ a \end{bmatrix} = 0, \qquad \frac{1}{a^2+c^2}\begin{bmatrix} -c & a \end{bmatrix}\begin{bmatrix} -c \\ a \end{bmatrix} = 1,$$
so $Q$ is orthogonal.

Now multiply:
$$QR = \frac{1}{a^2+c^2}\begin{bmatrix} a & -c \\ c & a \end{bmatrix}\begin{bmatrix} a^2+c^2 & ab+cd \\ 0 & ad-bc \end{bmatrix}.$$
In the first column, $\begin{bmatrix} a & -c \\ c & a \end{bmatrix}\begin{bmatrix} a^2+c^2 \\ 0 \end{bmatrix} = (a^2+c^2)\begin{bmatrix} a \\ c \end{bmatrix}$.
The top right entry is $a(ab+cd) - c(ad-bc) = a^2b + acd - acd + bc^2 = b(a^2+c^2)$.
The bottom right entry is $c(ab+cd) + a(ad-bc) = abc + c^2d + a^2d - abc = d(a^2+c^2)$.
Hence
$$QR = \frac{1}{a^2+c^2}\begin{bmatrix} a(a^2+c^2) & b(a^2+c^2) \\ c(a^2+c^2) & d(a^2+c^2) \end{bmatrix} = \begin{bmatrix} a & b \\ c & d \end{bmatrix} = A.$$
Also $R$ is upper triangular with positive diagonal entries $r_{11} = \sqrt{a^2+c^2}$ and $r_{22} = (ad-bc)/\sqrt{a^2+c^2}$.

For uniqueness, suppose $A = Q_1R_1 = Q_2R_2$ with $Q_i$ orthogonal and $R_i$ upper triangular with positive diagonal. Then $Q_2^TQ_1 = R_2R_1^{-1}$. The left side is orthogonal and the right side is upper triangular with positive diagonal entries (the product of upper triangular matrices and the inverse of such a matrix are upper triangular with positive diagonal, since the diagonal entries of $R_1^{-1}$ are $1/r_{ii} > 0$). An upper triangular orthogonal matrix must be diagonal with entries $\pm 1$, and its diagonal entries are positive by the previous sentence, so it is the identity. Hence $Q_1 = Q_2$ and $R_1 = R_2$.
