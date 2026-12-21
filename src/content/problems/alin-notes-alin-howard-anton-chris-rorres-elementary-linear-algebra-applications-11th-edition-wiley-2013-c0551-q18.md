---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-q18"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 10.3, Exercise Set 10.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-es103"
question_number: 9
question_label: "T1"
language: "en"
topics:
  - "determinants"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-q18.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 564 / book p. 550)"
rubric_files: []
has_diagram: false
---

## Problem

T1. In the solution of the natural cubic spline problem, it is necessary to solve a system of equations having coefficient matrix
$$A_n = \begin{bmatrix} 4 & 1 & 0 & \cdots & 0 & 0 \\ 1 & 4 & 1 & & & 0 \\ 0 & 1 & 4 & 1 & & \vdots \\ \vdots & & \ddots & \ddots & \ddots & 0 \\ 0 & & & 1 & 4 & 1 \\ 0 & 0 & \cdots & 0 & 1 & 4 \end{bmatrix}.$$
If we can present a formula for the inverse of this matrix, then the solution for the natural cubic spline problem can be easily obtained. In this exercise and the next, we use a computer to discover this formula. Toward this end, we first determine an expression for the determinant of $A_n$, denoted by the symbol $D_n$. Given that
$$A_1 = [4] \quad\text{and}\quad A_2 = \begin{bmatrix} 4 & 1 \\ 1 & 4 \end{bmatrix},$$
we see that
$$D_1 = \det(A_1) = \det[4] = 4$$
and
$$D_2 = \det(A_2) = \det\begin{bmatrix} 4 & 1 \\ 1 & 4 \end{bmatrix} = 15.$$

(a) Use the cofactor expansion of determinants to show that
$$D_n = 4D_{n-1} - D_{n-2}$$
for $n = 3, 4, 5, \ldots$. This says, for example, that
$$D_3 = 4D_2 - D_1 = 4(15) - 4 = 56$$
$$D_4 = 4D_3 - D_2 = 4(56) - 15 = 209$$
and so on. Using a computer, check this result for $5 \le n \le 10$.

(b) By writing
$$D_n = 4D_{n-1} - D_{n-2}$$
and the identity, $D_{n-1} = D_{n-1}$, in matrix form,
$$\begin{bmatrix} D_n \\ D_{n-1} \end{bmatrix} = \begin{bmatrix} 4 & -1 \\ 1 & 0 \end{bmatrix}\begin{bmatrix} D_{n-1} \\ D_{n-2} \end{bmatrix}$$
show that
$$\begin{bmatrix} D_n \\ D_{n-1} \end{bmatrix} = \begin{bmatrix} 4 & -1 \\ 1 & 0 \end{bmatrix}^{n-2}\begin{bmatrix} D_2 \\ D_1 \end{bmatrix} = \begin{bmatrix} 4 & -1 \\ 1 & 0 \end{bmatrix}^{n-2}\begin{bmatrix} 15 \\ 4 \end{bmatrix}.$$

(c) Use the methods in Section 5.2 and a computer to show that
$$\begin{bmatrix} 4 & -1 \\ 1 & 0 \end{bmatrix}^{n-2} = \frac{1}{2\sqrt{3}}\begin{bmatrix} (2+\sqrt{3})^{n-1} - (2-\sqrt{3})^{n-1} & (2-\sqrt{3})^{n-2} - (2+\sqrt{3})^{n-2} \\ (2+\sqrt{3})^{n-2} - (2-\sqrt{3})^{n-2} & (2-\sqrt{3})^{n-3} - (2+\sqrt{3})^{n-3} \end{bmatrix}$$
and hence
$$D_n = \frac{(2+\sqrt{3})^{n+1} - (2-\sqrt{3})^{n+1}}{2\sqrt{3}}$$
for $n = 1, 2, 3, \ldots$.

(d) Using a computer, check this result for $1 \le n \le 10$.

## Hint

Expand along the first row and notice that the remaining minor has first column $(1, 0, \ldots, 0)$ so it reduces to $A_{n-2}$. Then diagonalize $\begin{bmatrix} 4 & -1 \\ 1 & 0 \end{bmatrix}$, whose eigenvalues are $2 \pm \sqrt{3}$.

## Solution

(a) Expanding $\det(A_n)$ along its first row,
$$D_n = 4D_{n-1} - 1 \cdot \det(A_n^{(12)}),$$
where $A_n^{(12)}$ is the matrix obtained by deleting row 1 and column 2. Its first column is $(1, 0, \ldots, 0)^T$ and the remaining block is exactly $A_{n-2}$, so expanding along that first column gives $\det(A_n^{(12)}) = D_{n-2}$. Hence
$$D_n = 4D_{n-1} - D_{n-2}.$$
A computer check gives $D_5 = 780$, $D_6 = 2911$, $D_7 = 10864$, $D_8 = 40545$, $D_9 = 151316$, $D_{10} = 564719$, all consistent with the recursion.

(b) The identity
$$\begin{bmatrix} D_n \\ D_{n-1} \end{bmatrix} = \begin{bmatrix} 4 & -1 \\ 1 & 0 \end{bmatrix}\begin{bmatrix} D_{n-1} \\ D_{n-2} \end{bmatrix}$$
is just the recursion together with $D_{n-1} = D_{n-1}$. Iterating it,
$$\begin{bmatrix} D_n \\ D_{n-1} \end{bmatrix} = \begin{bmatrix} 4 & -1 \\ 1 & 0 \end{bmatrix}^{n-2}\begin{bmatrix} D_2 \\ D_1 \end{bmatrix} = \begin{bmatrix} 4 & -1 \\ 1 & 0 \end{bmatrix}^{n-2}\begin{bmatrix} 15 \\ 4 \end{bmatrix}.$$

(c) The eigenvalues of $B = \begin{bmatrix} 4 & -1 \\ 1 & 0 \end{bmatrix}$ are the roots of $\lambda^2 - 4\lambda + 1 = 0$, namely $\lambda_1 = 2+\sqrt{3}$ and $\lambda_2 = 2-\sqrt{3}$, with corresponding eigenvectors $(\lambda, 1)^T$. Diagonalizing $B = PDP^{-1}$ with
$$D = \begin{bmatrix} \lambda_1 & 0 \\ 0 & \lambda_2 \end{bmatrix}, \qquad P = \begin{bmatrix} \lambda_1 & \lambda_2 \\ 1 & 1 \end{bmatrix}, \qquad P^{-1} = \frac{1}{\lambda_1 - \lambda_2}\begin{bmatrix} 1 & -\lambda_2 \\ -1 & \lambda_1 \end{bmatrix},$$
and using $\lambda_1 - \lambda_2 = 2\sqrt{3}$ and $\lambda_1\lambda_2 = 1$, one obtains the displayed formula for $B^{n-2}$. Multiplying by $(15, 4)^T$ and simplifying gives
$$D_n = \frac{(2+\sqrt{3})^{n+1} - (2-\sqrt{3})^{n+1}}{2\sqrt{3}}.$$

(d) The formula gives $4, 15, 56, 209, 780, 2911, 10864, 40545, 151316, 564719$ for $n = 1$ through $10$, matching the determinants.
