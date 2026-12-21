---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q68"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-es92"
question_number: 3
question_label: "3"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q68.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 522 / book p. 508)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 3-4, apply the power method with Euclidean scaling to the matrix $A$, starting with $\mathbf{x}_0$ and stopping at $\mathbf{x}_4$. Compare the resulting approximations to the exact values of the dominant eigenvalue and the corresponding unit eigenvector.
$$A = \begin{bmatrix} 5 & -1 \\ -1 & 1 \end{bmatrix}, \qquad \mathbf{x}_0 = \begin{bmatrix} 1 \\ 0 \end{bmatrix}$$

## Hint

Iterate $\mathbf{x}_k = A\mathbf{x}_{k-1}/\lVert A\mathbf{x}_{k-1}\rVert$ and $\lambda^{(k)} = (A\mathbf{x}_k) \cdot \mathbf{x}_k$. The exact eigenvalues are $3 \pm \sqrt{5}$.

## Solution

The iterates, rounded to five decimals:

| $k$ | $\mathbf{x}_k$ | $\lambda^{(k)}$ |
| --- | --- | --- |
| 1 | $(0.98058, -0.19612)$ | 5.23077 |
| 2 | $(0.97439, -0.22486)$ | 5.23596 |
| 3 | $(0.97342, -0.22904)$ | 5.23607 |
| 4 | $(0.97327, -0.22965)$ | 5.23607 |

The exact dominant eigenvalue is
$$\lambda = 3 + \sqrt{5} \approx 5.23607,$$
with unit eigenvector
$$\mathbf{x} = \frac{1}{\sqrt{10 - 4\sqrt{5}}}\begin{bmatrix} 1 \\ 2 - \sqrt{5} \end{bmatrix} \approx \begin{bmatrix} 0.97325 \\ -0.22975 \end{bmatrix}.$$
The approximation $\mathbf{x}_4 \approx (0.97327, -0.22965)$ already agrees with $\mathbf{x}$ to three decimals, and $\lambda^{(4)}$ agrees with $\lambda$ to five decimals.
