---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q56"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 7 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-supp7"
question_number: 4
question_label: "4"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q56.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 459 / book p. 445)"
rubric_files: []
has_diagram: false
---

## Problem

4. Find the characteristic polynomial and the dimensions of the eigenspaces of the symmetric matrix
$$A = \begin{bmatrix} 3 & 2 & 2 \\ 2 & 3 & 2 \\ 2 & 2 & 3 \end{bmatrix}.$$

## Hint

Observe that $A = I + 2J$, where $J$ is the matrix all of whose entries are $1$. The eigenvalues of $J$ are $3$ (on the all-ones vector) and $0$ (on the plane $x+y+z = 0$).

## Solution

Write $A = I + 2J$ with $J$ the all-ones matrix. Since $J\mathbf{x}$ is the vector whose every component is $x_1+x_2+x_3$,
- $J(1,1,1)^T = 3(1,1,1)^T$, so $J$ has eigenvalue $3$.
- if $x_1+x_2+x_3 = 0$ then $J\mathbf{x} = 0$, and the plane $x_1+x_2+x_3 = 0$ is $2$-dimensional, so $0$ is an eigenvalue of multiplicity $2$.

Therefore the eigenvalues of $A = I + 2J$ are
$$\lambda_1 = 1 + 2\cdot 3 = 7, \qquad \lambda_2 = \lambda_3 = 1 + 2\cdot 0 = 1,$$
and the characteristic polynomial is
$$p(\lambda) = (\lambda - 7)(\lambda - 1)^2 = \lambda^3 - 9\lambda^2 + 15\lambda - 7.$$

The eigenspace for $\lambda = 7$ is $\operatorname{span}\{(1,1,1)\}$ (dimension $1$), and the eigenspace for $\lambda = 1$ is the plane $x_1+x_2+x_3 = 0$ (dimension $2$).
