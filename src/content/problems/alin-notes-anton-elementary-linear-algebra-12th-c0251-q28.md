---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q28"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.4 (Linear Independence)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 28
question_label: "4.4 Exercise 31"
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
    label: "Theorem 4.4.2"
    source: "textbooks/alin/anton_elementary_linear_algebra_12th.pdf"
    page: 245
    excerpt: "(a) A set with finitely many vectors that contains $\\mathbf{0}$ is linearly dependent. (b) A set with exactly two vectors is linearly independent if and only if neither vector is a scalar multiple of the other."
has_diagram: false
has_illegible: false
---

## Problem

Prove part (b) of Theorem 4.4.2.

## Hint

For the forward direction argue by contrapositive: a scalar-multiple relation is a nontrivial dependence. For the converse, solve $c_1\mathbf{v}_1 + c_2\mathbf{v}_2 = \mathbf{0}$ for one vector when a coefficient is nonzero.

## Solution

Let $S = \{\mathbf{v}_1, \mathbf{v}_2\}$.

**Forward direction.** Assume $S$ is linearly independent. If one vector were a scalar multiple of the other, say $\mathbf{v}_1 = c\mathbf{v}_2$, then $1\cdot\mathbf{v}_1 - c\cdot\mathbf{v}_2 = \mathbf{0}$ would be a nontrivial dependence (the coefficient of $\mathbf{v}_1$ is $1$), a contradiction. The same argument applies with the roles reversed. Hence neither vector is a scalar multiple of the other.

**Converse.** Assume neither vector is a scalar multiple of the other, and suppose $c_1\mathbf{v}_1 + c_2\mathbf{v}_2 = \mathbf{0}$. If $c_1 \neq 0$, then $\mathbf{v}_1 = -\frac{c_2}{c_1}\mathbf{v}_2$ is a scalar multiple of $\mathbf{v}_2$, a contradiction. If $c_2 \neq 0$, then $\mathbf{v}_2 = -\frac{c_1}{c_2}\mathbf{v}_1$ is a scalar multiple of $\mathbf{v}_1$, also a contradiction. Hence $c_1 = c_2 = 0$, so $S$ is linearly independent.
