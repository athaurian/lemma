---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q74"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.1 (Orthogonal Matrices)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 74
question_label: "7.1 Exercise 25"
points: null
language: "en"
topics:
  - "inner-product-spaces"
  - "matrix-algebra"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 420 / book p. 406)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

25. Prove that if $\mathbf{x}$ is an $n \times 1$ matrix, then the matrix
$$A = I_n - \frac{2}{\mathbf{x}^T\mathbf{x}}\mathbf{x}\mathbf{x}^T$$
is both orthogonal and symmetric.

## Hint

Use $(\mathbf{x}\mathbf{x}^T)^T = \mathbf{x}\mathbf{x}^T$ for symmetry and $(\mathbf{x}\mathbf{x}^T)(\mathbf{x}\mathbf{x}^T) = \mathbf{x}(\mathbf{x}^T\mathbf{x})\mathbf{x}^T$ for orthogonality. The scalar $\mathbf{x}^T\mathbf{x}$ is the square of the norm of $\mathbf{x}$.

## Solution

Assume $\mathbf{x} \neq \mathbf{0}$, so that $\mathbf{x}^T\mathbf{x} = \|\mathbf{x}\|^2 \neq 0$.

**Symmetry.** Since $(\mathbf{x}\mathbf{x}^T)^T = \mathbf{x}\mathbf{x}^T$,
$$A^T = I_n - \frac{2}{\mathbf{x}^T\mathbf{x}}\mathbf{x}\mathbf{x}^T = A.$$

**Orthogonality.** Because $\mathbf{x}^T\mathbf{x}$ is a scalar,
$$(\mathbf{x}\mathbf{x}^T)(\mathbf{x}\mathbf{x}^T) = \mathbf{x}(\mathbf{x}^T\mathbf{x})\mathbf{x}^T = (\mathbf{x}^T\mathbf{x})\,\mathbf{x}\mathbf{x}^T.$$
Therefore
$$A^TA = A^2 = I_n - \frac{4}{\mathbf{x}^T\mathbf{x}}\mathbf{x}\mathbf{x}^T + \frac{4}{(\mathbf{x}^T\mathbf{x})^2}\mathbf{x}(\mathbf{x}^T\mathbf{x})\mathbf{x}^T = I_n - \frac{4}{\mathbf{x}^T\mathbf{x}}\mathbf{x}\mathbf{x}^T + \frac{4}{\mathbf{x}^T\mathbf{x}}\mathbf{x}\mathbf{x}^T = I_n.$$
So $A$ is orthogonal and symmetric.
