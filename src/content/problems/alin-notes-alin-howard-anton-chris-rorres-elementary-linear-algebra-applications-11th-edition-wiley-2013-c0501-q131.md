---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q131"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 9 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-ch9sup"
question_number: 5
question_label: "5"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q131.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 538 / book p. 524)"
rubric_files: []
has_diagram: false
---

## Problem

Let $A = \begin{bmatrix} 2 & 1 \\ 1 & 2 \end{bmatrix}$ and $\mathbf{x}_0 = \begin{bmatrix} 1 \\ 0 \end{bmatrix}$.

(a) Identify the dominant eigenvalue of $A$ and then find the corresponding dominant unit eigenvector $\mathbf{v}$ with positive entries.

(b) Apply the power method with Euclidean scaling to $A$ and $\mathbf{x}_0$, stopping at $\mathbf{x}_5$. Compare your value of $\mathbf{x}_5$ to the eigenvector $\mathbf{v}$ found in part (a).

(c) Apply the power method with maximum entry scaling to $A$ and $\mathbf{x}_0$, stopping at $\mathbf{x}_5$. Compare your result with the eigenvector $\begin{bmatrix} 1 \\ 1 \end{bmatrix}$.

## Hint

The eigenvalues of $A$ are $3$ and $1$. Iterate and normalize.

## Solution

(a) The eigenvalues are $3$ and $1$, so the dominant eigenvalue is $3$. Solving $(A - 3I)\mathbf{x} = \mathbf{0}$ gives $\mathbf{x} = t(1,1)$, and the unit eigenvector with positive entries is
\[\mathbf{v} = \frac{1}{\sqrt{2}}\begin{bmatrix} 1 \\ 1 \end{bmatrix} \approx \begin{bmatrix} 0.7071 \\ 0.7071 \end{bmatrix}.\]

(b) With Euclidean scaling:

| $k$ | $\mathbf{x}_k$ |
| --- | --- |
| 1 | $(0.8944, 0.4472)$ |
| 2 | $(0.7809, 0.6247)$ |
| 3 | $(0.7328, 0.6805)$ |
| 4 | $(0.7158, 0.6983)$ |
| 5 | $(0.7100, 0.7042)$ |

The iterates approach $\mathbf{v} \approx (0.7071, 0.7071)$, and $\mathbf{x}_5$ already agrees to two decimal places.

(c) With maximum entry scaling:

| $k$ | $\mathbf{x}_k$ |
| --- | --- |
| 1 | $(1, 0.5)$ |
| 2 | $(1, 0.8)$ |
| 3 | $(1, 0.9286)$ |
| 4 | $(1, 0.9756)$ |
| 5 | $(1, 0.9918)$ |

The iterates approach $(1,1)$, the eigenvector scaled to have maximum entry $1$.
