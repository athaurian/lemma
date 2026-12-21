---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q05"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.5, Exercise Set 5.5"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es55"
question_number: 5
question_label: "5"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q05.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 354 / book p. 340)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 5-6, determine whether $P$ is a regular stochastic matrix.

(a) $P = \begin{bmatrix} 1/5 & 1/7 \\ 4/5 & 6/7 \end{bmatrix}$

(b) $P = \begin{bmatrix} 1/5 & 0 \\ 4/5 & 1 \end{bmatrix}$

(c) $P = \begin{bmatrix} 1/5 & 1 \\ 4/5 & 0 \end{bmatrix}$

## Hint

A stochastic matrix is regular when some power of it, possibly the first, has all entries positive. If a column keeps a zero entry in every power, the matrix is not regular.

## Solution

Each of the three matrices is stochastic, since all entries are nonnegative and each column sums to $1$.

(a) Every entry of $P$ is positive, so $P$ itself is a positive power and $P$ is regular.

(b) Here
$$P^k = \begin{bmatrix} (1/5)^k & 0 \\ 1 - (1/5)^k & 1 \end{bmatrix},$$
so the second column is $\begin{bmatrix} 0 \\ 1 \end{bmatrix}$ for every $k$. No power is positive and $P$ is not regular.

(c) Compute
$$P^2 = \begin{bmatrix} (1/5)^2 + 4/5 & 1/5 \\ 4/25 & 4/5 \end{bmatrix} = \begin{bmatrix} 21/25 & 1/5 \\ 4/25 & 4/5 \end{bmatrix},$$
which is positive, so $P$ is regular.
