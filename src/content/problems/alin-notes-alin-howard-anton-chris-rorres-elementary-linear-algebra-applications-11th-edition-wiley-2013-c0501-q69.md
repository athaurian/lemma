---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q69"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-es92"
question_number: 4
question_label: "4"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q69.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 522 / book p. 508)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 3-4, apply the power method with Euclidean scaling to the matrix $A$, starting with $\mathbf{x}_0$ and stopping at $\mathbf{x}_4$. Compare the resulting approximations to the exact values of the dominant eigenvalue and the corresponding unit eigenvector.
$$A = \begin{bmatrix} 7 & -2 & 0 \\ -2 & 6 & -2 \\ 0 & -2 & 5 \end{bmatrix}, \qquad \mathbf{x}_0 = \begin{bmatrix} 1 \\ 0 \\ 0 \end{bmatrix}$$

## Hint

Iterate $\mathbf{x}_k = A\mathbf{x}_{k-1}/\lVert A\mathbf{x}_{k-1}\rVert$. The eigenvalues here are $9$, $6$, and $3$.

## Solution

The iterates, rounded to five decimals:

| $k$ | $\mathbf{x}_k$ | $\lambda^{(k)}$ |
| --- | --- | --- |
| 1 | $(0.96152, -0.27472, 0)$ | 7.98113 |
| 2 | $(0.89574, -0.43942, 0.06760)$ | 8.49100 |
| 3 | $(0.83438, -0.53258, 0.14202)$ | 8.75607 |
| 4 | $(0.78522, -0.58539, 0.20186)$ | 8.88712 |

The exact dominant eigenvalue is $\lambda = 9$, with unit eigenvector $\mathbf{x} = \frac{1}{3}(2, -2, 1) \approx (0.66667, -0.66667, 0.33333)$.

The approximation after four iterations is still far from the exact values, because the ratio $|\lambda_2|/|\lambda_1| = 6/9 = 2/3$ is close to $1$, so the power method converges slowly here.
