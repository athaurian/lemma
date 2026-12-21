---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q80"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-es92"
question_number: 15
question_label: "15"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "inner-product-spaces"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 523 / book p. 509)"
rubric_files: []
has_diagram: false
---

## Problem

Prove: If $A$ is a nonzero $n \times n$ matrix, then $A^TA$ and $AA^T$ have positive dominant eigenvalues.

## Hint

$A^TA$ and $AA^T$ are symmetric positive semidefinite. Show that at least one eigenvalue is positive and that the largest one is strictly larger than the others.

## Solution

First consider $A^TA$. It is symmetric, and for every $\mathbf{x}$,
$$\mathbf{x}^T(A^TA)\mathbf{x} = (A\mathbf{x}) \cdot (A\mathbf{x}) = \lVert A\mathbf{x} \rVert^2 \ge 0,$$
so all its eigenvalues are nonnegative.

Since $A \neq 0$, there is a vector $\mathbf{x}$ with $A\mathbf{x} \neq \mathbf{0}$, so $\mathbf{x}^T(A^TA)\mathbf{x} > 0$ for that $\mathbf{x}$. Hence $A^TA$ is not the zero matrix of quadratic form, and it has at least one positive eigenvalue. Let $\lambda_1$ be its largest eigenvalue. Then $\lambda_1 > 0$. All eigenvalues are nonnegative, so no eigenvalue can have absolute value larger than $\lambda_1$, and if $\lambda$ is another distinct eigenvalue, then $|\lambda| = \lambda < \lambda_1$. Thus $\lambda_1$ is a positive dominant eigenvalue.

The same argument applies to $AA^T$, since
$$\mathbf{x}^T(AA^T)\mathbf{x} = \lVert A^T\mathbf{x} \rVert^2 \ge 0,$$
and $AA^T \neq 0$ when $A \neq 0$. (Also $A^TA$ and $AA^T$ have the same nonzero eigenvalues, so both dominant eigenvalues are equal.)
