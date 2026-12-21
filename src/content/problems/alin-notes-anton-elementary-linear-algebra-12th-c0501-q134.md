---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q134"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.2, Exercise Set 9.2"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es92"
question_number: 15
question_label: "15"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "inner-product-spaces"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 541)"
rubric_files: []
has_diagram: false
---

## Problem

Working with Proofs.

Prove: If $A$ is a nonzero $n \times n$ matrix, then $A^TA$ and $AA^T$ have positive dominant eigenvalues.

## Hint

Both matrices are symmetric positive semidefinite, and their largest eigenvalue equals the maximum of $\|Ax\|^2$ over unit vectors.

## Solution

For any vector $x$,

$$x^T(A^TA)x = (Ax)^T(Ax) = \|Ax\|^2 \ge 0,$$

so $A^TA$ is positive semidefinite, and it is symmetric because $(A^TA)^T = A^TA$. Hence its eigenvalues are real and nonnegative. Since $A \neq 0$, there is a unit vector $x$ with $Ax \neq 0$, so the quadratic form is positive somewhere and the largest eigenvalue $\lambda_1$ of $A^TA$ is positive. Because all eigenvalues are nonnegative, $\lambda_1$ has the largest absolute value, so it is a dominant eigenvalue and it is positive. The same argument applies to $AA^T$.

(If $\lambda_1$ is repeated, it is still of maximal modulus. In that case the power method converges to some vector in the dominant eigenspace.)
