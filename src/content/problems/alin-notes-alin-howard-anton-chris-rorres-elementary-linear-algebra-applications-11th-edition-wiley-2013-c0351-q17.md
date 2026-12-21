---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q17"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.5, Exercise Set 5.5"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es55"
question_number: 17
question_label: "17"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q17.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 355 / book p. 341)"
rubric_files: []
has_diagram: false
---

## Problem

Fill in the missing entries of the stochastic matrix

$$P = \begin{bmatrix} 7/10 & * & 1/5 \\ * & 3/10 & * \\ 1/10 & 3/5 & 3/10 \end{bmatrix}$$

and find its steady-state vector.

## Hint

Every column of a stochastic matrix sums to $1$, which determines the three missing entries. Then solve $(I - P)\mathbf{q} = \mathbf{0}$ with $q_1 + q_2 + q_3 = 1$.

## Solution

Since each column sums to $1$:
- column 1: $\frac{7}{10} + * + \frac{1}{10} = 1$, so the missing entry is $\frac{1}{5}$.
- column 2: $* + \frac{3}{10} + \frac{3}{5} = 1$, so the missing entry is $\frac{1}{10}$.
- column 3: $\frac{1}{5} + * + \frac{3}{10} = 1$, so the missing entry is $\frac{1}{2}$.

Hence
$$P = \begin{bmatrix} 7/10 & 1/10 & 1/5 \\ 1/5 & 3/10 & 1/2 \\ 1/10 & 3/5 & 3/10 \end{bmatrix}.$$

For the steady-state vector solve $(I - P)\mathbf{q} = \mathbf{0}$:
$$\begin{bmatrix} 3/10 & -1/10 & -1/5 \\ -1/5 & 7/10 & -1/2 \\ -1/10 & -3/5 & 7/10 \end{bmatrix}\begin{bmatrix} q_1 \\ q_2 \\ q_3 \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \\ 0 \end{bmatrix}.$$
The first row gives $3q_1 = q_2 + 2q_3$ and the second gives $7q_2 = 2q_1 + 5q_3$. Substituting $q_1 = \frac{q_2 + 2q_3}{3}$ into the second,
$$7q_2 = \frac{2q_2 + 4q_3}{3} + 5q_3 \implies 21q_2 = 2q_2 + 4q_3 + 15q_3 \implies 19q_2 = 19q_3,$$
so $q_2 = q_3$ and then $q_1 = q_2$. With $q_1 + q_2 + q_3 = 1$,
$$\mathbf{q} = \begin{bmatrix} 1/3 \\ 1/3 \\ 1/3 \end{bmatrix}.$$
