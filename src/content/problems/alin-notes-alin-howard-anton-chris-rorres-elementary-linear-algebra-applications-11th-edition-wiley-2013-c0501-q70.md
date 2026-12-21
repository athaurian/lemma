---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q70"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-es92"
question_number: 5
question_label: "5"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q70.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 522 / book p. 508)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 5-6, apply the power method with maximum entry scaling to the matrix $A$, starting with $\mathbf{x}_0$ and stopping at $\mathbf{x}_4$. Compare the resulting approximations to the exact values of the dominant eigenvalue and the corresponding scaled eigenvector.
$$A = \begin{bmatrix} 1 & -3 \\ -3 & 5 \end{bmatrix}, \qquad \mathbf{x}_0 = \begin{bmatrix} 1 \\ 1 \end{bmatrix}$$

## Hint

Iterate $\mathbf{x}_k = A\mathbf{x}_{k-1}/\max(A\mathbf{x}_{k-1})$ and use the Rayleigh quotient $\lambda^{(k)} = \frac{(A\mathbf{x}_k) \cdot \mathbf{x}_k}{\mathbf{x}_k \cdot \mathbf{x}_k}$.

## Solution

The iterates, with the largest entry scaled to $1$:

| $k$ | $\mathbf{x}_k$ | $\lambda^{(k)}$ |
| --- | --- | --- |
| 1 | $(-1, 1)$ | 6 |
| 2 | $(-0.5, 1)$ | 6.6 |
| 3 | $(-0.53846, 1)$ | 6.60550 |
| 4 | $(-0.53488, 1)$ | 6.60555 |

The exact dominant eigenvalue is
$$\lambda = 3 + \sqrt{13} \approx 6.60555,$$
with scaled eigenvector
$$\mathbf{x} = \begin{bmatrix} -\frac{\sqrt{13} - 2}{3} \\ 1 \end{bmatrix} \approx \begin{bmatrix} -0.53489 \\ 1 \end{bmatrix}.$$
The fourth iterate already matches to four decimals and the Rayleigh quotient matches to five decimals.
