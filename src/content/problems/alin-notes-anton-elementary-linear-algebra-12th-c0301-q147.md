---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q147"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.2 (Diagonalization)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 147
question_label: "5.2 Exercise 41"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 324 / book p. 310)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

This problem will lead you through a proof of the fact that the algebraic multiplicity of an eigenvalue of an $n \times n$ matrix $A$ is greater than or equal to the geometric multiplicity. For this purpose, assume that $\lambda_0$ is an eigenvalue with geometric multiplicity $k$.

a. Prove that there is a basis $B = \{\mathbf{u}_1, \mathbf{u}_2, \ldots, \mathbf{u}_n\}$ for $\mathbb{R}^n$ in which the first $k$ vectors of $B$ form a basis for the eigenspace corresponding to $\lambda_0$.

b. Let $P$ be the matrix having the vectors in $B$ as columns. Prove that the product $AP$ can be expressed as

$$AP = P\begin{bmatrix} \lambda_0 I_k & X \\ 0 & Y \end{bmatrix}$$

[Hint: Compare the first $k$ column vectors on both sides.]

c. Use the result in part (b) to prove that $A$ is similar to

$$C = \begin{bmatrix} \lambda_0 I_k & X \\ 0 & Y \end{bmatrix}$$

and hence that $A$ and $C$ have the same characteristic polynomial.

d. By considering $\det(\lambda I - C)$, prove that the characteristic polynomial of $C$ (and hence $A$) contains the factor $(\lambda - \lambda_0)$ at least $k$ times, thereby proving that the algebraic multiplicity of $\lambda_0$ is greater than or equal to the geometric multiplicity $k$.

## Hint

Extend a basis of the eigenspace to a basis of $\mathbb{R}^n$, and use the block triangular shape of $C$ in part (d).

## Solution

a. Since the geometric multiplicity of $\lambda_0$ is $k$, the eigenspace $E_{\lambda_0}$ has dimension $k$. Choose a basis $\{\mathbf{u}_1, \ldots, \mathbf{u}_k\}$ of $E_{\lambda_0}$ and extend it to a basis $\{\mathbf{u}_1, \ldots, \mathbf{u}_n\}$ of $\mathbb{R}^n$. This is the required basis $B$.

b. Let $P = [\mathbf{u}_1 \, \cdots \, \mathbf{u}_n]$. For $i \le k$, the vector $\mathbf{u}_i$ is an eigenvector with eigenvalue $\lambda_0$, so

$$A\mathbf{u}_i = \lambda_0\mathbf{u}_i.$$

The $i$-th column of $P\begin{bmatrix} \lambda_0 I_k & X \\ 0 & Y \end{bmatrix}$ is $P$ times the $i$-th column of the block matrix, which is $\lambda_0\mathbf{e}_i$, so it equals $\lambda_0\mathbf{u}_i$. Thus the first $k$ columns of $AP$ and of $P\begin{bmatrix} \lambda_0 I_k & X \\ 0 & Y \end{bmatrix}$ agree.

For $j > k$, the vector $A\mathbf{u}_j$ can be written in the basis $B$ as

$$A\mathbf{u}_j = \sum_{i \le k} x_{ij}\mathbf{u}_i + \sum_{i > k} y_{ij}\mathbf{u}_i,$$

and taking $X = [x_{ij}]$ and $Y = [y_{ij}]$ makes the $j$-th columns agree as well. Hence

$$AP = P\begin{bmatrix} \lambda_0 I_k & X \\ 0 & Y \end{bmatrix}.$$

c. $P$ is invertible because its columns form a basis, so multiplying part (b) on the left by $P^{-1}$ gives

$$P^{-1}AP = \begin{bmatrix} \lambda_0 I_k & X \\ 0 & Y \end{bmatrix} = C.$$

Thus $A$ and $C$ are similar. Similar matrices have the same characteristic polynomial.

d. The matrix $\lambda I - C$ is block upper triangular:

$$\lambda I - C = \begin{bmatrix} (\lambda - \lambda_0)I_k & -X \\ 0 & \lambda I_{n-k} - Y \end{bmatrix}.$$

The determinant of a block triangular matrix is the product of the determinants of the diagonal blocks, so

$$\det(\lambda I - C) = \det((\lambda - \lambda_0)I_k)\det(\lambda I_{n-k} - Y) = (\lambda - \lambda_0)^k \det(\lambda I_{n-k} - Y).$$

Therefore $(\lambda - \lambda_0)^k$ divides the characteristic polynomial of $C$, and hence that of $A$. So the factor $(\lambda - \lambda_0)$ appears at least $k$ times, which means the algebraic multiplicity of $\lambda_0$ is at least its geometric multiplicity $k$.
