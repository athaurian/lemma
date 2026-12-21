---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q98"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.2, Exercise Set 5.2"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es52"
question_number: 9
question_label: "9"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q98.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 325 / book p. 311)"
rubric_files: []
has_diagram: false
---

## Problem

9. Let $A=\begin{bmatrix}4&0&1\\2&3&2\\1&0&4\end{bmatrix}$.

(a) Find the eigenvalues of $A$.

(b) For each eigenvalue $\lambda$, find the rank of the matrix $\lambda I-A$.

(c) Is $A$ diagonalizable? Justify your conclusion.

## Hint

Compute the characteristic polynomial, then use rank-nullity: $\dim E_\lambda=3-\text{rank}(\lambda I-A)$.

## Solution

The characteristic polynomial is
$$\det(\lambda I-A)=\begin{vmatrix}\lambda-4&0&-1\\-2&\lambda-3&-2\\-1&0&\lambda-4\end{vmatrix}=(\lambda-3)\left((\lambda-4)^2-1\right)=(\lambda-3)^2(\lambda-5).$$

(a) The eigenvalues are $\lambda=3$ with algebraic multiplicity $2$, and $\lambda=5$ with algebraic multiplicity $1$.

(b) For $\lambda=3$:
$$3I-A=\begin{bmatrix}-1&0&-1\\-2&0&-2\\-1&0&-1\end{bmatrix}.$$
Every row is a multiple of $[1,0,1]$, so $\text{rank}(3I-A)=1$.

For $\lambda=5$:
$$5I-A=\begin{bmatrix}1&0&-1\\-2&2&-2\\-1&0&1\end{bmatrix}.$$
The first and third rows are opposites, and the second row is not a multiple of them, so $\text{rank}(5I-A)=2$.

(c) Yes. By rank-nullity, $\dim E_3=3-1=2$ and $\dim E_5=3-2=1$, so the geometric multiplicity of each eigenvalue equals its algebraic multiplicity. Equivalently, $A$ has $2+1=3$ linearly independent eigenvectors, for example the columns of
$$P=\begin{bmatrix}-1&0&1\\0&1&2\\1&0&1\end{bmatrix},$$
and indeed $P^{-1}AP=\text{diag}(3,3,5)$.
