---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q73"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-es92"
question_number: 8
question_label: "8"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q73.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 523 / book p. 509)"
rubric_files: []
has_diagram: false
---

## Problem

Repeat the directions of Exercise 7 with
$$A = \begin{bmatrix} 2 & 1 & 0 \\ 1 & 2 & 0 \\ 0 & 0 & 10 \end{bmatrix}, \qquad \mathbf{x}_0 = \begin{bmatrix} 1 \\ 1 \\ 1 \end{bmatrix}.$$

## Hint

Scale each $A\mathbf{x}$ by its largest entry. The eigenvalues of $A$ are $10$, $3$, and $1$.

## Solution

(a) With maximum entry scaling, rounding to three decimals:

| $k$ | $\mathbf{x}_k$ |
| --- | --- |
| 1 | $(0.3, 0.3, 1)$ |
| 2 | $(0.09, 0.09, 1)$ |
| 3 | $(0.027, 0.027, 1)$ |

(b) The Rayleigh quotient at $\mathbf{x}_3$ is
$$\lambda^{(3)} = \frac{(A\mathbf{x}_3) \cdot \mathbf{x}_3}{\mathbf{x}_3 \cdot \mathbf{x}_3} \approx 9.990.$$

(c) Exact: the eigenvalues are $10$, $3$, and $1$, so the dominant eigenvalue is $\lambda = 10$ with eigenvector $\mathbf{x} = (0, 0, 1)$.

(d) The percentage error is
$$\frac{|10 - 9.98981|}{10} \times 100\% \approx 0.10\%.$$
