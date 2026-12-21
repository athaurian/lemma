---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q102"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.2 (Orthogonal Diagonalization)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 102
question_label: "7.2 Exercise 21"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 429 / book p. 415)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $A$ be a diagonalizable matrix with the property that eigenvectors corresponding to distinct eigenvalues are orthogonal. Must $A$ be symmetric? Explain your reasoning.

## Hint

A diagonalizable matrix has a basis of eigenvectors. Orthogonalize inside each eigenspace with Gram–Schmidt and see what the resulting factorization $A = QDQ^T$ says about $A^T$.

## Solution

Yes, $A$ must be symmetric.

Since $A$ is diagonalizable, $\mathbb{R}^n = E_{\lambda_1} \oplus \cdots \oplus E_{\lambda_k}$, where $E_{\lambda_i}$ is the eigenspace for the distinct eigenvalue $\lambda_i$. The hypothesis says $E_{\lambda_i}$ is orthogonal to $E_{\lambda_j}$ whenever $i \neq j$.

Choose an orthonormal basis for each eigenspace (possible by the Gram–Schmidt process) and combine them into $\mathcal{B} = \{\mathbf{u}_1, \ldots, \mathbf{u}_n\}$. The vectors of $\mathcal{B}$ are orthonormal eigenvectors of $A$, so with $Q = [\mathbf{u}_1 \, \cdots \, \mathbf{u}_n]$ orthogonal and $D = \operatorname{diag}(\lambda_1, \ldots, \lambda_n)$,
$$A = QDQ^T.$$
Taking transposes,
$$A^T = (QDQ^T)^T = QD^TQ^T = QDQ^T = A.$$
Hence $A$ is symmetric.
