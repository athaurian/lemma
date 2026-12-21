---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q30"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.5 (Hermitian, Unitary, and Normal Matrices)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 30
question_label: "7.5 Exercise 30"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 457 / book p. 443)"
rubric_files: []
audit_notes:
  - "The printed condition reads λ², but the matrix uses γ, so the intended condition is α² + β² + γ² + δ² = 1."
has_diagram: false
has_illegible: false
---

## Problem

Show that
$$A = \begin{bmatrix} \alpha + i\gamma & -\beta + i\delta \\ \beta + i\delta & \alpha - i\gamma \end{bmatrix}$$
is unitary if $\alpha^{2} + \beta^{2} + \lambda^{2} + \delta^{2} = 1$.

## Hint

Check that the columns are orthonormal in $\mathbb{C}^{2}$, keeping in mind that the matrix uses $\gamma$ even though the printed condition lists $\lambda$.

## Solution

The printed condition contains $\lambda$, but the matrix has no $\lambda$, so the intended condition is $\alpha^{2} + \beta^{2} + \gamma^{2} + \delta^{2} = 1$. Assume it and let the columns be $\mathbf{c}_1 = (\alpha+i\gamma,\ \beta+i\delta)$ and $\mathbf{c}_2 = (-\beta+i\delta,\ \alpha-i\gamma)$. Then
$$\|\mathbf{c}_1\|^{2} = \alpha^{2}+\gamma^{2}+\beta^{2}+\delta^{2} = 1, \qquad \|\mathbf{c}_2\|^{2} = \beta^{2}+\delta^{2}+\alpha^{2}+\gamma^{2} = 1,$$
and
$$\mathbf{c}_1 \cdot \mathbf{c}_2 = (\alpha-i\gamma)(-\beta+i\delta) + (\beta-i\delta)(\alpha-i\gamma) = -\alpha\beta + i\alpha\delta + i\beta\gamma + \gamma\delta + \alpha\beta - i\delta\beta - i\gamma\alpha - \delta\gamma = 0.$$
The columns are orthonormal, so $A$ is unitary.
