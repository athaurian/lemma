---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q20"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.5, Exercise Set 8.5"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es85"
question_number: 20
question_label: "20"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0501-q20.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 506)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 19-21, find the determinant and the eigenvalues of the linear operator $T$.

$T : R^3 \to R^3$, where $T(x_1, x_2, x_3) = (x_1 - x_2, x_2 - x_3, x_3 - x_1)$.

## Hint

Every row of the standard matrix sums to zero, and the trace is easy to read off.

## Solution

The standard matrix is

$$A = \begin{bmatrix} 1 & -1 & 0 \\ 0 & 1 & -1 \\ -1 & 0 & 1 \end{bmatrix}.$$

Each row sums to $0$, so $A(1,1,1)^T = 0$ and $\det(A) = 0$ (also, $0$ is an eigenvalue). The characteristic polynomial is

$$\lambda^3 - 3\lambda^2 + 3\lambda = \lambda(\lambda^2 - 3\lambda + 3),$$

using $\operatorname{tr}(A) = 3$ and the sum of the principal minors $1 + 1 + 1 = 3$. Hence the eigenvalues are

$$\lambda = 0, \quad \lambda = \frac{3 \pm i\sqrt{3}}{2}.$$

The two nonreal eigenvalues are complex conjugates.
