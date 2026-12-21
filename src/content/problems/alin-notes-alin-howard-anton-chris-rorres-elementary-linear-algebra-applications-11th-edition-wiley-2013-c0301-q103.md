---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q103"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.2, Exercise Set 5.2"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es52"
question_number: 14
question_label: "14"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q103.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 325 / book p. 311)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 11–14, find the geometric and algebraic multiplicity of each eigenvalue of the matrix $A$, and determine whether $A$ is diagonalizable. If $A$ is diagonalizable, then find a matrix $P$ that diagonalizes $A$, and find $P^{-1}AP$.

14. $A=\begin{bmatrix}5&0&0\\1&5&0\\0&1&5\end{bmatrix}$

## Hint

The matrix is triangular, so the only eigenvalue is the diagonal entry $5$. Compute $\text{rank}(A-5I)$ to get its geometric multiplicity.

## Solution

Since $A$ is lower triangular, its characteristic polynomial is
$$\det(\lambda I-A)=(\lambda-5)^3,$$
so $\lambda=5$ is the only eigenvalue, with algebraic multiplicity $3$.

Now
$$A-5I=\begin{bmatrix}0&0&0\\1&0&0\\0&1&0\end{bmatrix},$$
which has rank $2$. Hence the geometric multiplicity of $\lambda=5$ is $3-2=1$.

Since $1\ne 3$, the matrix $A$ does not have $3$ linearly independent eigenvectors, so it is not diagonalizable. There is no matrix $P$ with $P^{-1}AP$ diagonal.
