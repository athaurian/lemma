---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q121"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex72"
question_number: 31
question_label: "31"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 431 / book p. 417)"
rubric_files: []
has_diagram: false
---

## Problem

31. In this exercise we will show that a symmetric matrix $A$ is orthogonally diagonalizable, thereby completing the missing part of Theorem 7.2.1. We will proceed in two steps: first we will show that $A$ is diagonalizable, and then we will build on that result to show that $A$ is orthogonally diagonalizable.

(a) Assume that $A$ is a symmetric $n \times n$ matrix. One way to prove that $A$ is diagonalizable is to show that for each eigenvalue $\lambda_0$ the geometric multiplicity is equal to the algebraic multiplicity. For this purpose, assume that the geometric multiplicity of $\lambda_0$ is $k$, let $B_0 = \{\mathbf{u}_1, \mathbf{u}_2, \dots, \mathbf{u}_k\}$ be an orthonormal basis for the eigenspace corresponding to the eigenvalue $\lambda_0$, extend this to an orthonormal basis $B = \{\mathbf{u}_1, \mathbf{u}_2, \dots, \mathbf{u}_n\}$ for $R^n$, and let $P$ be the matrix having the vectors of $B$ as columns. As shown in Exercise 40(b) of Section 5.2, the product $AP$ can be written as
$$AP = P\begin{bmatrix} \lambda_0 I_k & X \\ 0 & Y \end{bmatrix}$$
Use the fact that $B$ is an orthonormal basis to prove that $X = \mathbf{0}$ [a zero matrix of size $n \times (n-k)$].

(b) It follows from part (a) and Exercise 40(c) of Section 5.2 that $A$ has the same characteristic polynomial as
$$C = P\begin{bmatrix} \lambda_0 I_k & 0 \\ 0 & Y \end{bmatrix}$$
Use this fact and Exercise 40(d) of Section 5.2 to prove that the algebraic multiplicity of $\lambda_0$ is the same as the geometric multiplicity of $\lambda_0$. This establishes that $A$ is diagonalizable.

(c) Use Theorem 7.2.2(b) and the fact that $A$ is diagonalizable to prove that $A$ is orthogonally diagonalizable.

## Hint

For (a) compute the entries of $X$ as $\mathbf{u}_i^T A \mathbf{u}_j$ and use symmetry. For (c) repeat the argument that pairwise orthogonal eigenspaces give an orthonormal eigenbasis.

## Solution

(a) The columns of $P$ are orthonormal, so $P^TP = I$. From $AP = P\begin{bmatrix} \lambda_0 I_k & X \\ 0 & Y \end{bmatrix}$ we get
$$P^TAP = \begin{bmatrix} \lambda_0 I_k & X \\ 0 & Y \end{bmatrix}.$$
The off-diagonal block is $X_{ij} = \mathbf{u}_i^T A \mathbf{u}_j$ for $1 \le i \le k < j \le n$. Since $A$ is symmetric and $A\mathbf{u}_i = \lambda_0\mathbf{u}_i$,
$$X_{ij} = \mathbf{u}_i^T A \mathbf{u}_j = (A\mathbf{u}_i)^T\mathbf{u}_j = \lambda_0\mathbf{u}_i^T\mathbf{u}_j = 0,$$
because $\mathbf{u}_i$ and $\mathbf{u}_j$ are orthogonal. Hence $X = \mathbf{0}$.

(b) With $X = \mathbf{0}$, $P^TAP = C = \begin{bmatrix} \lambda_0 I_k & 0 \\ 0 & Y \end{bmatrix}$, so $A$ and $C$ are similar and have the same characteristic polynomial:
$$\det(\lambda I - A) = \det(\lambda I - C) = (\lambda - \lambda_0)^k\det(\lambda I - Y).$$
The eigenspace for $\lambda_0$ was extended to a basis, so $\lambda_0$ is not an eigenvalue of $Y$ (otherwise $A$ would have an eigenvector for $\lambda_0$ outside the eigenspace). Hence the algebraic multiplicity of $\lambda_0$ in $\det(\lambda I - A)$ equals $k$, the geometric multiplicity. Therefore $A$ is diagonalizable.

(c) Since $A$ is diagonalizable, $R^n$ is the direct sum of its eigenspaces. By Theorem 7.2.2(b) eigenvectors from distinct eigenspaces are orthogonal, so the eigenspaces are mutually orthogonal. Choose an orthonormal basis in each eigenspace. Their union is an orthonormal set of $n$ eigenvectors, so by Theorem 7.2.1 $A$ is orthogonally diagonalizable.
