---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q02"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.4 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex74"
question_number: 25
question_label: "T2"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q02.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 451 / book p. 437)"
rubric_files: []
has_diagram: false
---

## Problem

T2. Suppose that the temperature at a point $(x, y)$ on a metal plate is $T(x, y) = 4x^2 - 4xy + y^2$. An ant walking on the plate traverses a circle of radius $5$ centered at the origin. What are the highest and lowest temperatures encountered by the ant?

## Hint

The temperature is a quadratic form, $T = \mathbf{x}^T A\mathbf{x}$ with $A = \begin{bmatrix} 4 & -2 \\ -2 & 1 \end{bmatrix}$, restricted to the circle $\|\mathbf{x}\| = 5$. Its extreme values there are $25$ times the eigenvalues of $A$.

## Solution

The symmetric matrix of the quadratic form is
$$A = \begin{bmatrix} 4 & -2 \\ -2 & 1 \end{bmatrix}, \qquad \det(\lambda I - A) = \lambda^2 - 5\lambda = \lambda(\lambda - 5),$$
so the eigenvalues are $0$ and $5$. On the circle $x^2 + y^2 = 25$ the quadratic form ranges over $25$ times the eigenvalues, hence from $0$ to $125$.

Equivalently, $T = (2x - y)^2 \ge 0$, and $|2x - y| \le \sqrt{5}\sqrt{x^2 + y^2} = 5\sqrt{5}$ by Cauchy-Schwarz, so $T \le 125$.

- Highest temperature $125$: attained where $(x, y)$ is parallel to $(2, -1)$, that is at $\pm(2\sqrt{5}, -\sqrt{5})$ (eigenvector of $\lambda = 5$ scaled to length $5$).
- Lowest temperature $0$: attained where $y = 2x$, that is at $\pm(\sqrt{5}, 2\sqrt{5})$ (eigenvector of $\lambda = 0$ scaled to length $5$).
