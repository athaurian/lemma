---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q99"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.2, Exercise Set 5.2"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es52"
question_number: 10
question_label: "10"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q99.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 325 / book p. 311)"
rubric_files: []
references:
  - kind: problem
    label: "Exercise 9"
    source: "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf"
    page: 325
    excerpt: 'Let $A=\begin{bmatrix}4&0&1\\2&3&2\\1&0&4\end{bmatrix}$. (a) Find the eigenvalues of $A$. (b) For each eigenvalue $\lambda$, find the rank of the matrix $\lambda I-A$. (c) Is $A$ diagonalizable? Justify your conclusion.'
has_diagram: false
---

## Problem

10. Follow the directions in Exercise 9 for the matrix
$$A=\begin{bmatrix}3&0&0\\0&2&0\\0&1&2\end{bmatrix}.$$

## Hint

The matrix is triangular, so its eigenvalues are its diagonal entries. Then compute $\text{rank}(\lambda I-A)$ and compare geometric with algebraic multiplicities.

## Solution

Since $A$ is lower triangular, its characteristic polynomial is
$$\det(\lambda I-A)=(\lambda-3)(\lambda-2)^2.$$

(a) The eigenvalues are $\lambda=3$ with algebraic multiplicity $1$, and $\lambda=2$ with algebraic multiplicity $2$.

(b) For $\lambda=3$:
$$3I-A=\begin{bmatrix}0&0&0\\0&1&0\\0&-1&-1\end{bmatrix},$$
which has rank $2$.

For $\lambda=2$:
$$2I-A=\begin{bmatrix}-1&0&0\\0&0&0\\0&-1&0\end{bmatrix},$$
which also has rank $2$.

(c) No. For $\lambda=2$, the eigenspace has dimension $3-\text{rank}(2I-A)=3-2=1$, which is smaller than the algebraic multiplicity $2$. Hence $A$ does not have $3$ linearly independent eigenvectors and is not diagonalizable.
