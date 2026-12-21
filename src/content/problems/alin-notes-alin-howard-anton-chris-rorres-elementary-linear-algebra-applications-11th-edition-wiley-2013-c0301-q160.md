---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q160"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.3, Exercise Set 5.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es53"
question_number: 26
question_label: "26"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q160.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 338 / book p. 324)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 23–26, find an invertible matrix $P$ and a matrix $C$ of form (15) such that $A = PCP^{-1}$.

26. $A = \begin{bmatrix} 5 & -2 \\ 1 & 3 \end{bmatrix}$

## Hint

Find the complex eigenvalues $\lambda = a \pm bi$, take an eigenvector $\mathbf{x}$ for $\lambda = a - bi$, and set $P = [\operatorname{Re}(\mathbf{x}) \mid \operatorname{Im}(\mathbf{x})]$ and $C = \begin{bmatrix} a & -b \\ b & a \end{bmatrix}$, as in Theorem 5.3.8.

## Solution

The characteristic polynomial is $\lambda^2 - 8\lambda + 17$, so the eigenvalues are $\lambda = 4 \pm i$, that is, $a = 4$ and $b = 1$.

For $\lambda = 4 - i$:

$$A - (4 - i)I = \begin{bmatrix} 1 + i & -2 \\ 1 & -1 + i \end{bmatrix}.$$

The second row gives $x_1 + (-1 + i)x_2 = 0$, so $x_1 = (1 - i)x_2$. Taking $x_2 = 1$ gives $\mathbf{x} = (1 - i,\ 1)^T$, hence

$$P = \begin{bmatrix} 1 & -1 \\ 1 & 0 \end{bmatrix}, \qquad C = \begin{bmatrix} 4 & -1 \\ 1 & 4 \end{bmatrix}.$$

As a check, $\det(P) = 1$ and

$$PCP^{-1} = \begin{bmatrix} 1 & -1 \\ 1 & 0 \end{bmatrix}\begin{bmatrix} 4 & -1 \\ 1 & 4 \end{bmatrix}\begin{bmatrix} 0 & 1 \\ -1 & 1 \end{bmatrix} = \begin{bmatrix} 5 & -2 \\ 1 & 3 \end{bmatrix} = A.$$
