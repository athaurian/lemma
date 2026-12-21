---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q125"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.1 (Real Vector Spaces)"
paper_slug: "alin-anton-12e-es41"
question_number: 125
question_label: "21"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 224)"
rubric_files: []
has_diagram: false
---

## Problem

The argument that follows proves that if $\mathbf{u}$, $\mathbf{v}$, and $\mathbf{w}$ are vectors in a vector space $V$ such that $\mathbf{u} + \mathbf{w} = \mathbf{v} + \mathbf{w}$, then $\mathbf{u} = \mathbf{v}$ (the cancellation law for vector addition). Justify the steps by filling in the blanks.

$$
\begin{aligned}
\mathbf{u} + \mathbf{w} &= \mathbf{v} + \mathbf{w} && \text{Hypothesis} \\
(\mathbf{u} + \mathbf{w}) + (-\mathbf{w}) &= (\mathbf{v} + \mathbf{w}) + (-\mathbf{w}) && \text{Add } -\mathbf{w} \text{ to both sides} \\
\mathbf{u} + [\mathbf{w} + (-\mathbf{w})] &= \mathbf{v} + [\mathbf{w} + (-\mathbf{w})] && \text{?} \\
\mathbf{u} + \mathbf{0} &= \mathbf{v} + \mathbf{0} && \text{?} \\
\mathbf{u} &= \mathbf{v} && \text{?}
\end{aligned}
$$

## Hint

Look at which axiom relates a sum of three vectors with and without brackets, which axiom states $\mathbf{w} + (-\mathbf{w}) = \mathbf{0}$, and which states $\mathbf{u} + \mathbf{0} = \mathbf{u}$.

## Solution

- Third line: Axiom 3 (associativity of addition), applied on both sides.
- Fourth line: Axiom 5, since $\mathbf{w} + (-\mathbf{w}) = \mathbf{0}$.
- Fifth line: Axiom 4, since $\mathbf{u} + \mathbf{0} = \mathbf{u}$ and $\mathbf{v} + \mathbf{0} = \mathbf{v}$.
