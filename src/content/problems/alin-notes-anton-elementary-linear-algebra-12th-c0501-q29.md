---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q29"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.5, Exercise Set 8.5"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es85"
question_number: 29
question_label: "29"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 507)"
rubric_files: []
has_diagram: false
---

## Problem

Let $\lambda$ be an eigenvalue of a linear operator $T : V \to V$. Prove that the eigenvectors of $T$ corresponding to $\lambda$ are the nonzero vectors in the kernel of $\lambda I - T$.

## Hint

An eigenvector satisfies $T(x) = \lambda x$. Rewrite this as $(\lambda I - T)(x) = 0$.

## Solution

By definition, $x$ is an eigenvector of $T$ corresponding to $\lambda$ exactly when $x \neq 0$ and $T(x) = \lambda x$. Since $(\lambda I)(x) = \lambda x$,

$$T(x) = \lambda x \iff \lambda x - T(x) = 0 \iff (\lambda I - T)(x) = 0 \iff x \in \ker(\lambda I - T).$$

Therefore the eigenvectors for $\lambda$ are precisely the nonzero vectors in $\ker(\lambda I - T)$.
