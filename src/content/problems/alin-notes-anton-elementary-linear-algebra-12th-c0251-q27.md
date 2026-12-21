---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q27"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.4 (Linear Independence)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 27
question_label: "4.4 Exercise 30"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 252 / book p. 238)"
rubric_files: []
references:
  - kind: theorem
    label: "Theorem 4.4.1"
    source: "textbooks/alin/anton_elementary_linear_algebra_12th.pdf"
    page: 243
    excerpt: "A nonempty set $S = \\{\\mathbf{v}_1, \\mathbf{v}_2, \\ldots, \\mathbf{v}_r\\}$ in a vector space $V$ is linearly independent if and only if the only coefficients satisfying the vector equation $k_1\\mathbf{v}_1 + k_2\\mathbf{v}_2 + \\cdots + k_r\\mathbf{v}_r = \\mathbf{0}$ are $k_1 = 0$, $k_2 = 0$, $\\ldots$, $k_r = 0$."
has_diagram: false
has_illegible: false
---

## Problem

Prove Theorem 4.4.1 in the case where $S$ has only one vector.

## Hint

For $S = \{\mathbf{v}_1\}$ the vector equation is $k_1\mathbf{v}_1 = \mathbf{0}$. Split into the cases $\mathbf{v}_1 \neq \mathbf{0}$ and $\mathbf{v}_1 = \mathbf{0}$.

## Solution

Let $S = \{\mathbf{v}_1\}$. Theorem 4.4.1 asserts that $S$ is linearly independent if and only if $k_1\mathbf{v}_1 = \mathbf{0}$ implies $k_1 = 0$.

If $\mathbf{v}_1 \neq \mathbf{0}$, then at least one component of $\mathbf{v}_1$ is nonzero, so $k_1\mathbf{v}_1 = \mathbf{0}$ forces $k_1 = 0$. The condition holds and $S$ is linearly independent.

If $\mathbf{v}_1 = \mathbf{0}$, then $k_1 = 1$ satisfies $k_1\mathbf{v}_1 = \mathbf{0}$, so the condition fails and $S$ is linearly dependent.

Thus the condition in the theorem holds exactly when $\mathbf{v}_1 \neq \mathbf{0}$, which is exactly when $S$ is linearly independent.
