---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q66"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.6, Exercise Set 8.6"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es86"
question_number: 32
question_label: "32"
language: "en"
topics:
  - "linear-transformations"
  - "inner-product-spaces"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0501-q66.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 520)"
rubric_files: []
has_diagram: false
---

## Problem

Euler's Axis of Rotation Theorem states: If $A$ is an orthogonal $3 \times 3$ matrix for which $\det(A) = 1$, then multiplication by $A$ is a rotation about a line through the origin in $R^3$. Moreover, if $u$ is a unit vector along this line, then $Au = u$.

(a) Confirm that the following matrix $A$ is orthogonal, that $\det(A) = 1$, and that there is a unit vector $u$ for which $Au = u$.

$$A = \begin{bmatrix} \frac{2}{7} & \frac{3}{7} & \frac{6}{7} \\ \frac{3}{7} & -\frac{6}{7} & \frac{2}{7} \\ \frac{6}{7} & \frac{2}{7} & -\frac{3}{7} \end{bmatrix}$$

(b) Use Formula (3) to prove that if $A$ is a $3 \times 3$ orthogonal matrix for which $\det(A) = 1$, then the angle of rotation resulting from multiplication by $A$ satisfies the equation $\cos \theta = \frac{1}{2}[\operatorname{tr}(A) - 1]$. Use this result to find the angle of rotation for the rotation matrix in part (a).

## Hint

For (a) check $AA^T = I_3$ and compute the eigenvector for $\lambda = 1$. For (b) compare the trace of Formula (3) with $\cos \theta$.

## Solution

(a) Direct computation gives $AA^T = I_3$ and $\det(A) = 1$. Solving $(A - I)u = 0$ gives the eigenspace for $\lambda = 1$ spanned by $(3, 1, 2)$, so the unit vector is

$$u = \frac{1}{\sqrt{14}}(3, 1, 2), \quad \text{and } Au = u.$$

(b) The trace of the matrix in Formula (3) is

$$[a^2(1 - \cos\theta) + \cos\theta] + [b^2(1 - \cos\theta) + \cos\theta] + [c^2(1 - \cos\theta) + \cos\theta] = (a^2 + b^2 + c^2)(1 - \cos\theta) + 3\cos\theta.$$

Since $a^2 + b^2 + c^2 = 1$ (the axis vector is a unit vector), the trace equals $1 + 2\cos\theta$, hence

$$\cos\theta = \frac{\operatorname{tr}(A) - 1}{2}.$$

For the matrix in (a), $\operatorname{tr}(A) = \frac{2}{7} - \frac{6}{7} - \frac{3}{7} = -1$, so $\cos\theta = \frac{-1 - 1}{2} = -1$ and $\theta = 180^\circ$.
