---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q130"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.2, Exercise Set 5.2"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es52"
question_number: 41
question_label: "41"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 326-327 / book p. 312-313)"
rubric_files: []
has_diagram: false
---

## Problem

41. This problem will lead you through a proof of the fact that the algebraic multiplicity of an eigenvalue of an $n\times n$ matrix $A$ is greater than or equal to the geometric multiplicity. For this purpose, assume that $\lambda_0$ is an eigenvalue with geometric multiplicity $k$.

(a) Prove that there is a basis $B=\{\mathbf{u}_1,\mathbf{u}_2,\dots,\mathbf{u}_n\}$ for $\mathbb{R}^n$ in which the first $k$ vectors of $B$ form a basis for the eigenspace corresponding to $\lambda_0$.

(b) Let $P$ be the matrix having the vectors in $B$ as columns. Prove that the product $AP$ can be expressed as
$$AP=P\begin{bmatrix}\lambda_0I_k&X\\0&Y\end{bmatrix}$$
[Hint: Compare the first $k$ column vectors on both sides.]

(c) Use the result in part (b) to prove that $A$ is similar to
$$C=\begin{bmatrix}\lambda_0I_k&X\\0&Y\end{bmatrix}$$
and hence that $A$ and $C$ have the same characteristic polynomial.

(d) By considering $\det(\lambda I-C)$, prove that the characteristic polynomial of $C$ (and hence $A$) contains the factor $(\lambda-\lambda_0)$ at least $k$ times, thereby proving that the algebraic multiplicity of $\lambda_0$ is greater than or equal to the geometric multiplicity $k$.

## Hint

Build the basis by extending a basis of the eigenspace, and read the first $k$ columns of $AP=PC$ to see where the block form comes from.

## Solution

(a) The eigenspace $E_{\lambda_0}$ has dimension $k$, so it has a basis $\mathbf{u}_1,\dots,\mathbf{u}_k$. This linearly independent set can be extended to a basis $B=\{\mathbf{u}_1,\dots,\mathbf{u}_k,\mathbf{u}_{k+1},\dots,\mathbf{u}_n\}$ of $\mathbb{R}^n$ (extension theorem for bases). The first $k$ vectors of $B$ are, by construction, a basis of $E_{\lambda_0}$.

(b) Let $P=\begin{bmatrix}\mathbf{u}_1&\cdots&\mathbf{u}_n\end{bmatrix}$. For $j\le k$ we have $A\mathbf{u}_j=\lambda_0\mathbf{u}_j$. Hence the $j$-th column of $AP$ is
$$A\mathbf{u}_j=\lambda_0\mathbf{u}_j,$$
which is also the $j$-th column of $P\begin{bmatrix}\lambda_0I_k&X\\0&Y\end{bmatrix}$, because the $j$-th column of that block matrix is $\lambda_0\mathbf{e}_j$ for $j\le k$. Comparing the first $k$ columns gives the proposed identity: there exist a $k\times(n-k)$ block $X$ and an $(n-k)\times(n-k)$ block $Y$ such that
$$AP=P\begin{bmatrix}\lambda_0I_k&X\\0&Y\end{bmatrix}.$$


(c) Since $B$ is a basis, $P$ is invertible. Multiplying the identity in (b) on the left by $P^{-1}$ gives
$$P^{-1}AP=C=\begin{bmatrix}\lambda_0I_k&X\\0&Y\end{bmatrix},$$
so $A$ is similar to $C$. Similar matrices have the same characteristic polynomial, since
$$\det(\lambda I-A)=\det\big(P(\lambda I-C)P^{-1}\big)=\det(\lambda I-C).$$

(d) Since $C$ is block triangular,
$$\det(\lambda I-C)=\det\begin{bmatrix}(\lambda-\lambda_0)I_k&-X\\0&\lambda I_{n-k}-Y\end{bmatrix}=(\lambda-\lambda_0)^k\det(\lambda I_{n-k}-Y).$$
So $(\lambda-\lambda_0)^k$ divides the characteristic polynomial of $C$, and hence that of $A$. Therefore the algebraic multiplicity of $\lambda_0$ is at least $k$, its geometric multiplicity.
