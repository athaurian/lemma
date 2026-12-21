---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q112"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.2 (Orthogonal Diagonalization)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 112
question_label: "7.2 Exercise 31"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "inner-product-spaces"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 429-430 / book p. 415-416)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In this exercise we will show that a symmetric matrix $A$ is orthogonally diagonalizable, thereby completing the missing part of Theorem 7.2.1. We will proceed in two steps: first we will show that $A$ is diagonalizable, and then we will build on that result to show that $A$ is orthogonally diagonalizable.

a. Assume that $A$ is a symmetric $n \times n$ matrix. One way to prove that $A$ is diagonalizable is to show that for each eigenvalue $\lambda_0$ the geometric multiplicity is equal to the algebraic multiplicity. For this purpose, assume that the geometric multiplicity of $\lambda_0$ is $k$, let $B_0 = \{\mathbf{u}_1, \mathbf{u}_2, \ldots, \mathbf{u}_k\}$ be an orthonormal basis for the eigenspace corresponding to the eigenvalue $\lambda_0$, extend this to an orthonormal basis $B_0 = \{\mathbf{u}_1, \mathbf{u}_2, \ldots, \mathbf{u}_n\}$ for $\mathbb{R}^n$, and let $P$ be the matrix having the vectors of $B$ as columns. As shown in Exercise 41(b) of Section 5.2, the product $AP$ can be written as
$$AP = P\begin{bmatrix} \lambda_0 I_k & X \\ 0 & Y \end{bmatrix}.$$
Use the fact that $B$ is an orthonormal basis to prove that $X = 0$ [a zero matrix of size $n \times (n - k)$].

b. It follows from part (a) and Exercise 41(c) of Section 5.2 that $A$ has the same characteristic polynomial as
$$C = P\begin{bmatrix} \lambda_0 I_k & 0 \\ 0 & Y \end{bmatrix}.$$
Use this fact and Exercise 41(d) of Section 5.2 to prove that the algebraic multiplicity of $\lambda_0$ is the same as the geometric multiplicity of $\lambda_0$. This establishes that $A$ is diagonalizable.

c. Use Theorem 7.2.2(b) and the fact that $A$ is diagonalizable to prove that $A$ is orthogonally diagonalizable.

## Hint

In part (a), multiply $AP = PM$ on the left by $P^T$ and use that $P^TAP$ inherits symmetry from $A$. In part (b), show that $\lambda_0$ is not an eigenvalue of $Y$.

## Solution

**a.** Since $B$ is orthonormal, $P^TP = I$, so $P^{-1} = P^T$. Let
$$M = \begin{bmatrix} \lambda_0 I_k & X \\ 0 & Y \end{bmatrix}.$$
From $AP = PM$ we get $M = P^TAP$. Because $A$ is symmetric,
$$M^T = (P^TAP)^T = P^TA^TP = P^TAP = M,$$
so $M$ is symmetric. But
$$M^T = \begin{bmatrix} \lambda_0 I_k & 0 \\ X^T & Y^T \end{bmatrix}.$$
Comparing the top-right blocks of $M$ and $M^T$ gives $X = 0$.

**b.** With $X = 0$,
$$M = \begin{bmatrix} \lambda_0 I_k & 0 \\ 0 & Y \end{bmatrix},$$
and $A = PMP^T$, so $A$ and $M$ are similar and have the same characteristic polynomial:
$$p_A(\lambda) = \det(\lambda I - M) = (\lambda - \lambda_0)^k\det(\lambda I - Y).$$
The eigenvalue $\lambda_0$ is not an eigenvalue of $Y$. If $Y\mathbf{w} = \lambda_0\mathbf{w}$ with $\mathbf{w} \neq \mathbf{0}$, then $M\begin{bmatrix} \mathbf{0} \\ \mathbf{w} \end{bmatrix} = \lambda_0\begin{bmatrix} \mathbf{0} \\ \mathbf{w} \end{bmatrix}$, so $P\begin{bmatrix} \mathbf{0} \\ \mathbf{w} \end{bmatrix}$ would be a $\lambda_0$-eigenvector of $A$ orthogonal to $\mathbf{u}_1, \ldots, \mathbf{u}_k$, contradicting that $B_0$ is a basis of the whole eigenspace $E_{\lambda_0}$.

Hence $(\lambda - \lambda_0)^k$ is exactly the power of $\lambda - \lambda_0$ dividing $p_A$, so the algebraic multiplicity of $\lambda_0$ equals $k$, its geometric multiplicity. Since this holds for every eigenvalue, $A$ is diagonalizable.

**c.** Since $A$ is diagonalizable, $\mathbb{R}^n$ is the direct sum of its eigenspaces. By Theorem 7.2.2(b), eigenvectors from distinct eigenspaces are orthogonal. Choose an orthonormal basis in each eigenspace (Gram–Schmidt) and take the union. This is an orthonormal basis of $\mathbb{R}^n$ consisting of eigenvectors of $A$, so $A$ is orthogonally diagonalizable.
