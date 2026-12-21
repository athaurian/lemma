---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q71"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-es92"
question_number: 6
question_label: "6"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q71.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 522 / book p. 508)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 5-6, apply the power method with maximum entry scaling to the matrix $A$, starting with $\mathbf{x}_0$ and stopping at $\mathbf{x}_4$. Compare the resulting approximations to the exact values of the dominant eigenvalue and the corresponding scaled eigenvector.
$$A = \begin{bmatrix} 3 & 2 & 2 \\ 2 & 2 & 0 \\ 2 & 0 & 4 \end{bmatrix}, \qquad \mathbf{x}_0 = \begin{bmatrix} 1 \\ 1 \\ 1 \end{bmatrix}$$

## Hint

Divide each $A\mathbf{x}_{k-1}$ by its largest absolute entry, then form the Rayleigh quotient. The eigenvalues are $6$, $3$, and $0$.

## Solution

The iterates, with the largest entry scaled to $1$:

| $k$ | $\mathbf{x}_k$ | $\lambda^{(k)}$ |
| --- | --- | --- |
| 1 | $(1, 0.57143, 0.85714)$ | 5.97030 |
| 2 | $(1, 0.53659, 0.92683)$ | 5.99252 |
| 3 | $(1, 0.51852, 0.96296)$ | 5.99813 |
| 4 | $(1, 0.50932, 0.98137)$ | 5.99953 |

The exact dominant eigenvalue is $\lambda = 6$, with scaled eigenvector $\mathbf{x} = (1, 0.5, 1)$. The fourth iterate is already close, and the Rayleigh quotient approximates $6$ to four decimals.
