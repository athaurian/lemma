---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q02"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.5, Exercise Set 5.5"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es55"
question_number: 2
question_label: "2"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q02.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 354 / book p. 340)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 1-2, determine whether $A$ is a stochastic matrix. If $A$ is not stochastic, then explain why not.

(a) $A = \begin{bmatrix} 0.2 & 0.9 \\ 0.8 & 0.1 \end{bmatrix}$

(b) $A = \begin{bmatrix} 0.2 & 0.8 \\ 0.9 & 0.1 \end{bmatrix}$

(c) $A = \begin{bmatrix} 1/12 & 1/9 & 1/6 \\ 1/2 & 0 & 5/6 \\ 5/12 & 8/9 & 0 \end{bmatrix}$

(d) $A = \begin{bmatrix} -1 & 1/3 & 1/2 \\ 0 & 1/3 & 1/2 \\ 2 & 1/3 & 0 \end{bmatrix}$

## Hint

A stochastic matrix is square, has only nonnegative entries, and has each column summing to $1$. Check the column sums and the signs of the entries of each matrix.

## Solution

A matrix is stochastic when it is square, all entries are nonnegative, and every column adds up to $1$.

(a) The entries are nonnegative and the column sums are $0.2 + 0.8 = 1$ and $0.9 + 0.1 = 1$, so $A$ is stochastic.

(b) The column sums are $0.2 + 0.9 = 1.1$ and $0.8 + 0.1 = 0.9$, so $A$ is not stochastic.

(c) The entries are nonnegative and the column sums are
$$\frac{1}{12} + \frac{1}{2} + \frac{5}{12} = 1, \qquad \frac{1}{9} + 0 + \frac{8}{9} = 1, \qquad \frac{1}{6} + \frac{5}{6} + 0 = 1,$$
so $A$ is stochastic.

(d) Each column sums to $1$, but $A$ has the negative entry $-1$ and the entry $2$, which is greater than $1$. The entries of a stochastic matrix are probabilities, so $A$ is not stochastic.
