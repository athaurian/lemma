---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q72"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-es92"
question_number: 7
question_label: "7"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q72.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 522-523 / book p. 508-509)"
rubric_files: []
has_diagram: false
---

## Problem

Let
$$A = \begin{bmatrix} 2 & -1 \\ -1 & 2 \end{bmatrix}, \qquad \mathbf{x}_0 = \begin{bmatrix} 1 \\ 0 \end{bmatrix}.$$

(a) Use the power method with maximum entry scaling to approximate a dominant eigenvector of $A$. Start with $\mathbf{x}_0$, round off all computations to three decimal places, and stop after three iterations.

(b) Use the result in part (a) and the Rayleigh quotient to approximate the dominant eigenvalue of $A$.

(c) Find the exact values of the eigenvector and eigenvalue approximated in parts (a) and (b).

(d) Find the percentage error in the approximation of the dominant eigenvalue.

## Hint

Scale each $A\mathbf{x}$ by its largest entry, and use $\lambda = \frac{(A\mathbf{x}) \cdot \mathbf{x}}{\mathbf{x} \cdot \mathbf{x}}$. The eigenvalues of $A$ are $3$ and $1$.

## Solution

(a) With maximum entry scaling, rounding to three decimals:

| $k$ | $\mathbf{x}_k$ |
| --- | --- |
| 1 | $(1, -0.5)$ |
| 2 | $(1, -0.8)$ |
| 3 | $(1, -0.929)$ |

(b) Using the Rayleigh quotient at $\mathbf{x}_3 = (1, -0.928571\ldots)$:
$$\lambda^{(3)} = \frac{(A\mathbf{x}_3) \cdot \mathbf{x}_3}{\mathbf{x}_3 \cdot \mathbf{x}_3} \approx 2.997.$$

(c) Exact: the eigenvalues of $A$ are $3$ and $1$, so the dominant eigenvalue is $\lambda = 3$ with eigenvector $\mathbf{x} = (1, -1)$.

(d) The percentage error is
$$\frac{|3 - 2.99726|}{3} \times 100\% \approx 0.09\%.$$
