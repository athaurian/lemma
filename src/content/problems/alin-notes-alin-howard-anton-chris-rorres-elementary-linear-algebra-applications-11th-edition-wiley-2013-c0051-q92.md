---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q92"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.4, Exercise Set 1.4"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es14"
question_number: 60
question_label: "T1"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q92.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 66 / book p. 52)"
rubric_files: []
has_diagram: false
---

## Problem

Let $A$ be the matrix
$$A=\begin{bmatrix}0&\frac12&\frac13\\\frac14&0&\frac15\\\frac16&\frac17&0\end{bmatrix}$$
Discuss the behavior of $A^k$ as $k$ increases indefinitely, that is, as $k\to\infty$.

## Hint

Estimate the size of the rows: every row sum is less than $1$.

## Solution

Every row sum of $A$ is less than $1$: the first is $\frac56$, the second $\frac{9}{20}$, the third $\frac{13}{42}$. Hence, for any vector $\mathbf{v}$, $\lVert A\mathbf{v}\rVert_\infty\le\frac56\lVert\mathbf{v}\rVert_\infty$, and so
$$\lVert A^k\mathbf{v}\rVert_\infty\le\left(\frac56\right)^k\lVert\mathbf{v}\rVert_\infty\to0.$$
Therefore $A^k$ tends to the zero matrix as $k\to\infty$ (equivalently all eigenvalues of $A$ have absolute value less than $1$).
