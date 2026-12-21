---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q183"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.4, Exercise Set 5.4"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es54"
question_number: 12
question_label: "12"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 345 / book p. 331)"
rubric_files: []
references:
  - kind: example
    label: "Example 2, Section 5.4"
    source: "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf"
    page: 342
    excerpt: "Solve the system $y_1' = y_1 + y_2$, $y_2' = 4y_1 - 2y_2$."
has_diagram: false
---

## Problem

(a) By rewriting (11) in matrix form, show that the solution of the system in Example 2 can be expressed as
$$\mathbf{y} = c_1 e^{2x}\begin{bmatrix} 1 \\ 1 \end{bmatrix} + c_2 e^{-3x}\begin{bmatrix} -1/4 \\ 1 \end{bmatrix}.$$
This is called the general solution of the system.

(b) Note that in part (a), the vector in the first term is an eigenvector corresponding to the eigenvalue $\lambda_1 = 2$, and the vector in the second term is an eigenvector corresponding to the eigenvalue $\lambda_2 = -3$. This is a special case of the following general result:

Theorem. If the coefficient matrix $A$ of the system $\mathbf{y}' = A\mathbf{y}$ is diagonalizable, then the general solution of the system can be expressed as
$$\mathbf{y} = c_1 e^{\lambda_1 x}\mathbf{x}_1 + c_2 e^{\lambda_2 x}\mathbf{x}_2 + \cdots + c_n e^{\lambda_n x}\mathbf{x}_n$$
where $\lambda_1, \lambda_2, \ldots, \lambda_n$ are the eigenvalues of $A$, and $\mathbf{x}_i$ is an eigenvector of $A$ corresponding to $\lambda_i$.

## Hint

For part (a), just collect the two scalar equations of (11) into one column vector and split the result into a term multiplying $c_1$ and a term multiplying $c_2$. For part (b), multiply the coefficient matrix by each of the two vectors.

## Solution

(a) Equation (11) is
$$y_1 = c_1 e^{2x} - \tfrac{1}{4}c_2 e^{-3x}, \qquad y_2 = c_1 e^{2x} + c_2 e^{-3x}.$$
Writing this as one column vector,
$$\mathbf{y} = \begin{bmatrix} y_1 \\ y_2 \end{bmatrix} = \begin{bmatrix} c_1 e^{2x} - \tfrac{1}{4}c_2 e^{-3x} \\ c_1 e^{2x} + c_2 e^{-3x} \end{bmatrix} = c_1 e^{2x}\begin{bmatrix} 1 \\ 1 \end{bmatrix} + c_2 e^{-3x}\begin{bmatrix} -1/4 \\ 1 \end{bmatrix}.$$
This is the matrix form of (11), and it expresses the solution of the system in Example 2 as a combination of two exponential terms.

(b) The coefficient matrix of the system in Example 2 is $A = \begin{bmatrix} 1 & 1 \\ 4 & -2 \end{bmatrix}$. Then
$$A\begin{bmatrix} 1 \\ 1 \end{bmatrix} = \begin{bmatrix} 2 \\ 2 \end{bmatrix} = 2\begin{bmatrix} 1 \\ 1 \end{bmatrix}, \qquad A\begin{bmatrix} -1/4 \\ 1 \end{bmatrix} = \begin{bmatrix} 3/4 \\ -3 \end{bmatrix} = -3\begin{bmatrix} -1/4 \\ 1 \end{bmatrix},$$
so the first vector is an eigenvector for $\lambda_1 = 2$ and the second is an eigenvector for $\lambda_2 = -3$.

The general theorem follows for the same reason. If $A\mathbf{x}_i = \lambda_i\mathbf{x}_i$, then each term $\mathbf{y}_i = c_i e^{\lambda_i x}\mathbf{x}_i$ satisfies
$$\mathbf{y}_i' = c_i\lambda_i e^{\lambda_i x}\mathbf{x}_i = c_i e^{\lambda_i x}A\mathbf{x}_i = A\mathbf{y}_i,$$
and a sum of solutions is again a solution. When $A$ is diagonalizable, the eigenvectors $\mathbf{x}_1, \ldots, \mathbf{x}_n$ are linearly independent, so the $n$ constants $c_i$ can match any initial vector and the formula describes every solution.