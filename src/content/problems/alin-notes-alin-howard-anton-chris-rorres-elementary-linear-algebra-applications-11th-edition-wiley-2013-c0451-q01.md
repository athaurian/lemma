---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q01"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.4 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex74"
question_number: 24
question_label: "T1"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q01.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 451 / book p. 437)"
rubric_files: []
has_diagram: false
---

## Problem

T1. Find the maximum and minimum values of the following quadratic form subject to the stated constraint, and specify the points at which those values are attained.
$$w = 2x^2 + y^2 + z^2 + 2xy + 2xz \qquad \text{subject to} \qquad x^2 + y^2 + z^2 = 1$$

## Hint

The constraint is $\|\mathbf{x}\| = 1$, so $w = \mathbf{x}^T A\mathbf{x}$ ranges over the eigenvalues of the symmetric matrix $A$: the maximum is the largest eigenvalue and the minimum is the smallest, each attained on the corresponding unit eigenvectors.

## Solution

Write $w = \mathbf{x}^T A\mathbf{x}$ with
$$A = \begin{bmatrix} 2 & 1 & 1 \\ 1 & 1 & 0 \\ 1 & 0 & 1 \end{bmatrix}.$$
The characteristic polynomial is
$$\det(\lambda I - A) = (\lambda - 1)\left[(\lambda - 2)(\lambda - 1) - 2\right] = \lambda(\lambda - 1)(\lambda - 3),$$
so the eigenvalues are $\lambda = 0, 1, 3$.

Solving $(A - \lambda I)\mathbf{x} = 0$ for each eigenvalue gives:
- $\lambda = 3$: $(A - 3I)\mathbf{x} = 0$ forces $\mathbf{x} = t(2, 1, 1)$, so the unit eigenvectors are $\pm(2,1,1)/\sqrt{6}$.
- $\lambda = 1$: $x = 0$ and $y + z = 0$, so the unit eigenvectors are $\pm(0,1,-1)/\sqrt{2}$.
- $\lambda = 0$: $x = -y = -z$, so the unit eigenvectors are $\pm(1,-1,-1)/\sqrt{3}$.

On the unit sphere the quadratic form takes exactly the eigenvalues as extreme values, so the maximum value is $3$, attained at $\pm(2,1,1)/\sqrt{6}$, and the minimum value is $0$, attained at $\pm(1,-1,-1)/\sqrt{3}$. The intermediate value $1$ is attained at $\pm(0,1,-1)/\sqrt{2}$.
