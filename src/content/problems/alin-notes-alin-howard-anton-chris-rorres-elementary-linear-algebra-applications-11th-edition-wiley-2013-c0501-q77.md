---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q77"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-es92"
question_number: 12
question_label: "12"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q77.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 523 / book p. 509)"
rubric_files: []
has_diagram: false
---

## Problem

Use the power method with Euclidean scaling to approximate the dominant eigenvalue and a corresponding eigenvector of $A$. Choose your own starting vector, and stop when the estimated percentage error in the eigenvalue approximation is less than $0.1\%$.

(a) $A = \begin{bmatrix} 1 & 3 & 3 \\ 3 & 4 & -1 \\ 3 & -1 & 10 \end{bmatrix}$

(b) $A = \begin{bmatrix} 1 & 0 & 1 & 1 \\ 0 & 2 & -1 & 1 \\ 1 & -1 & 4 & 1 \\ 1 & 1 & 1 & 8 \end{bmatrix}$

## Hint

The estimated relative error is $|\lambda^{(k)} - \lambda^{(k-1)}|/|\lambda^{(k)}|$. Start with the vector of all ones.

## Solution

Take $\mathbf{x}_0 = (1, 1, 1)$ in (a) and $\mathbf{x}_0 = (1, 1, 1, 1)$ in (b). Iterate
$$\mathbf{x}_k = \frac{A\mathbf{x}_{k-1}}{\lVert A\mathbf{x}_{k-1} \rVert}, \qquad \lambda^{(k)} = (A\mathbf{x}_k) \cdot \mathbf{x}_k.$$

(a) Rounded iterates:

| $k$ | $\mathbf{x}_k$ | $\lambda^{(k)}$ |
| --- | --- | --- |
| 1 | $(0.46257, 0.39649, 0.79298)$ | 9.80349 |
| 2 | $(0.40192, 0.21743, 0.88949)$ | 10.54504 |
| 3 | $(0.35029, 0.11160, 0.92997)$ | 10.80249 |
| 4 | $(0.32094, 0.05239, 0.94565)$ | 10.87929 |
| 5 | $(0.30451, 0.02083, 0.95228)$ | 10.90112 |
| 6 | $(0.29568, 0.00409, 0.95528)$ | 10.90724 |

At $k = 6$ the estimated percentage error is $|10.90724 - 10.90112|/10.90724 \approx 0.056\% < 0.1\%$, while at $k = 5$ it was about $0.2\%$. So the method stops at $k = 6$ with $\lambda \approx 10.907$ and $\mathbf{x} \approx (0.29568, 0.00409, 0.95528)$.

(b) Rounded iterates:

| $k$ | $\mathbf{x}_k$ | $\lambda^{(k)}$ |
| --- | --- | --- |
| 1 | $(0.23792, 0.15861, 0.39653, 0.87236)$ | 8.27044 |
| 2 | $(0.18043, 0.09496, 0.30388, 0.93064)$ | 8.47876 |
| 3 | $(0.16671, 0.09622, 0.26293, 0.94542)$ | 8.50476 |
| 4 | $(0.16164, 0.10285, 0.24305, 0.95091)$ | 8.51117 |

At $k = 4$ the estimated percentage error is about $0.075\% < 0.1\%$, while at $k = 3$ it was about $0.3\%$. So the method stops at $k = 4$ with $\lambda \approx 8.511$ and $\mathbf{x} \approx (0.16164, 0.10285, 0.24305, 0.95091)$.
