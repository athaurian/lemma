---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q133"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.2, Exercise Set 5.2"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es52"
question_number: 44
question_label: "T2"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q133.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 327 / book p. 313)"
rubric_files: []
has_diagram: false
---

## Problem

Working with Technology

T2. (a) Use Theorem 5.2.1 to show that the following matrix is diagonalizable.
$$A=\begin{bmatrix}-13&-60&-60\\10&42&40\\-5&-20&-18\end{bmatrix}$$

(b) Find a matrix $P$ that diagonalizes $A$.

(c) Use the method of Example 6 to compute $A^{10}$, and check your result by computing $A^{10}$ directly.

## Hint

For (a), compare algebraic and geometric multiplicities. For (c), use $A^{10}=PD^{10}P^{-1}$ with $D$ diagonal.

## Solution

The characteristic polynomial is
$$\det(\lambda I-A)=(\lambda-7)(\lambda-2)^2,$$
so the eigenvalues are $\lambda=7$ (algebraic multiplicity $1$) and $\lambda=2$ (algebraic multiplicity $2$).

(a) For $\lambda=2$,
$$2I-A=\begin{bmatrix}15&60&60\\-10&-40&-40\\5&20&20\end{bmatrix}$$
has rank $1$, so the geometric multiplicity of $2$ is $3-1=2$, equal to its algebraic multiplicity. For $\lambda=7$, the geometric multiplicity is $1$, also equal to its algebraic multiplicity. By Theorem 5.2.1, $A$ is diagonalizable.

(b) Eigenvectors are $\begin{bmatrix}-4\\1\\0\end{bmatrix}$ and $\begin{bmatrix}-4\\0\\1\end{bmatrix}$ for $\lambda=2$, and $\begin{bmatrix}3\\-2\\1\end{bmatrix}$ for $\lambda=7$. Hence
$$P=\begin{bmatrix}-4&-4&3\\1&0&-2\\0&1&1\end{bmatrix},\qquad P^{-1}=\begin{bmatrix}-2&-7&-8\\1&4&5\\-1&-4&-4\end{bmatrix},\qquad P^{-1}AP=\begin{bmatrix}2&0&0\\0&2&0\\0&0&7\end{bmatrix}.$$

(c) Therefore
$$A^{10}=P\begin{bmatrix}2^{10}&0&0\\0&2^{10}&0\\0&0&7^{10}\end{bmatrix}P^{-1}=P\begin{bmatrix}1024&0&0\\0&1024&0\\0&0&282475249\end{bmatrix}P^{-1},$$
which equals
$$\begin{bmatrix}-847421651&-3389690700&-3389690700\\564948450&2259794824&2259793800\\-282474225&-1129896900&-1129895876\end{bmatrix}.$$
Computing $A^{10}$ directly by repeated squaring ($A^{2}$, $A^{4}=(A^{2})^{2}$, $A^{8}=(A^{4})^{2}$, $A^{10}=A^{8}A^{2}$) gives the same matrix.
