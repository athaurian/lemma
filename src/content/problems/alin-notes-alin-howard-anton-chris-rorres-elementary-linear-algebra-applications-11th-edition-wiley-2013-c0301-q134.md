---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q134"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.2, Exercise Set 5.2"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es52"
question_number: 45
question_label: "T3"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q134.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 327 / book p. 313)"
rubric_files: []
has_diagram: false
---

## Problem

Working with Technology

T3. Use Theorem 5.2.1 to show that the following matrix is not diagonalizable.
$$A=\begin{bmatrix}-10&11&-6\\-15&16&-10\\-3&3&-2\end{bmatrix}$$

## Hint

Compute the characteristic polynomial and compare, for the repeated eigenvalue, the algebraic multiplicity with $3-\text{rank}(\lambda I-A)$.

## Solution

The characteristic polynomial is
$$\det(\lambda I-A)=(\lambda-2)(\lambda-1)^2,$$
so the eigenvalues are $\lambda=2$ (algebraic multiplicity $1$) and $\lambda=1$ (algebraic multiplicity $2$).

For $\lambda=1$,
$$A-I=\begin{bmatrix}-11&11&-6\\-15&15&-10\\-3&3&-3\end{bmatrix}$$
has rank $2$, so the geometric multiplicity of $\lambda=1$ is $3-2=1$, which is smaller than its algebraic multiplicity $2$. By Theorem 5.2.1, $A$ is not diagonalizable.
