---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-q27"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.13 (Chaos)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-ex1013"
question_number: 13
question_label: "13"
language: "en"
topics:
  - "linear-transformations"
  - "determinants"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 665 / book p. 651)"
rubric_files: []
---

## Problem

Show that every periodic point of Arnold's cat map must be a rational point by showing that for all solutions of the equation
$$\begin{bmatrix} x_0 \\ y_0 \end{bmatrix}=\begin{bmatrix} 1 & 1 \\ 1 & 2 \end{bmatrix}^{n}\begin{bmatrix} x_0 \\ y_0 \end{bmatrix} \bmod 1$$
the numbers $x_0$ and $y_0$ are quotients of integers.

## Hint

The equation says $(C^{n}-I)\mathbf{x}_0$ is an integer vector. The determinant $\det(C^{n}-I)$ is a nonzero integer, and the adjoint has integer entries.

## Solution

A point $\mathbf{x}_0$ of period $n$ satisfies $C^{n}\mathbf{x}_0\equiv\mathbf{x}_0 \pmod 1$, so
$$(C^{n}-I)\mathbf{x}_0=\begin{bmatrix} r \\ s \end{bmatrix}$$
for some integers $r$ and $s$.

The matrix $C^{n}-I$ is invertible over the reals: the eigenvalues of $C$ are $\lambda_1=\frac{3+\sqrt{5}}{2}$ and $\lambda_2=\frac{3-\sqrt{5}}{2}$, both irrational, so $\lambda_1^{n}\neq 1$ and $\lambda_2^{n}\neq 1$ for $n\ge 1$, and $1$ is not an eigenvalue of $C^{n}$.

Hence
$$\mathbf{x}_0=(C^{n}-I)^{-1}\begin{bmatrix} r \\ s \end{bmatrix}=\frac{1}{\det(C^{n}-I)}\operatorname{adj}(C^{n}-I)\begin{bmatrix} r \\ s \end{bmatrix}.$$
The determinant is a nonzero integer and the adjoint has integer entries, so both coordinates of $\mathbf{x}_0$ are quotients of integers. So every periodic point is rational.
