---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q157"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.3, Exercise Set 5.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es53"
question_number: 23
question_label: "23"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q157.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 338 / book p. 324)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 23–26, find an invertible matrix $P$ and a matrix $C$ of form (15) such that $A = PCP^{-1}$.

23. $A = \begin{bmatrix} -1 & -5 \\ 4 & 7 \end{bmatrix}$

## Hint

Find the complex eigenvalues $\lambda = a \pm bi$, take an eigenvector $\mathbf{x}$ for $\lambda = a - bi$, and set $P = [\operatorname{Re}(\mathbf{x}) \mid \operatorname{Im}(\mathbf{x})]$ and $C = \begin{bmatrix} a & -b \\ b & a \end{bmatrix}$, as in Theorem 5.3.8.

## Solution

The characteristic polynomial is $\lambda^2 - 6\lambda + 13$, so the eigenvalues are $\lambda = 3 \pm 2i$, that is, $a = 3$ and $b = 2$.

For $\lambda = 3 - 2i$:

$$A - (3 - 2i)I = \begin{bmatrix} -4 + 2i & -5 \\ 4 & 4 + 2i \end{bmatrix}.$$

The second row gives $4x_1 + (4 + 2i)x_2 = 0$, so $x_1 = \left(-1 - \tfrac{1}{2}i\right)x_2$. Taking $x_2 = 2$ gives $\mathbf{x} = (-2 - i,\ 2)^T$, hence

$$P = \begin{bmatrix} -2 & -1 \\ 2 & 0 \end{bmatrix}, \qquad C = \begin{bmatrix} 3 & -2 \\ 2 & 3 \end{bmatrix}.$$

As a check, $\det(P) = 2$ and

$$PCP^{-1} = \begin{bmatrix} -2 & -1 \\ 2 & 0 \end{bmatrix}\begin{bmatrix} 3 & -2 \\ 2 & 3 \end{bmatrix}\begin{bmatrix} 0 & \tfrac{1}{2} \\ -1 & -1 \end{bmatrix} = \begin{bmatrix} -1 & -5 \\ 4 & 7 \end{bmatrix} = A.$$
