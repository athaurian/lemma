---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q19"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.5, Exercise Set 8.5"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es85"
question_number: 19
question_label: "19"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0501-q19.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 506)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 19-21, find the determinant and the eigenvalues of the linear operator $T$.

$T : R^2 \to R^2$, where $T(x_1, x_2) = (3x_1 - 4x_2, -x_1 + 7x_2)$.

## Hint

The standard matrix is $\begin{bmatrix} 3 & -4 \\ -1 & 7 \end{bmatrix}$. Its determinant is a product of eigenvalues and its trace is their sum.

## Solution

The standard matrix is

$$A = \begin{bmatrix} 3 & -4 \\ -1 & 7 \end{bmatrix}, \quad \det(A) = 21 - 4 = 17.$$

The characteristic polynomial is

$$\lambda^2 - \operatorname{tr}(A)\lambda + \det(A) = \lambda^2 - 10\lambda + 17,$$

so the eigenvalues are

$$\lambda = \frac{10 \pm \sqrt{100 - 68}}{2} = 5 \pm 2\sqrt{2}.$$

Both eigenvalues are real because the discriminant $32$ is positive.
