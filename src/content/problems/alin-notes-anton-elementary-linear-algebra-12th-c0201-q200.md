---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q200"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.3 (Spanning Sets)"
paper_slug: "alin-anton-12e-es43"
question_number: 200
question_label: "24"
language: "en"
topics:
  - "vector-spaces"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 241)"
rubric_files: []
has_diagram: false
---

## Problem

Prove Theorem 4.3.2: If $S = \{\mathbf{v}_1, \mathbf{v}_2, \ldots, \mathbf{v}_r\}$ and $S' = \{\mathbf{w}_1, \mathbf{w}_2, \ldots, \mathbf{w}_k\}$ are nonempty sets of vectors in a vector space $V$, then
$$\operatorname{span}\{\mathbf{v}_1, \mathbf{v}_2, \ldots, \mathbf{v}_r\} = \operatorname{span}\{\mathbf{w}_1, \mathbf{w}_2, \ldots, \mathbf{w}_k\}$$
if and only if each vector in $S$ is a linear combination of those in $S'$, and each vector in $S'$ is a linear combination of those in $S$.

## Hint

One direction: if the spans are equal, each $\mathbf{v}_i$ lies in the span of $S'$. Conversely, use that a span contains every linear combination of its vectors and is the smallest subspace containing them.

## Solution

($\Rightarrow$) Suppose the two spans are equal. Each $\mathbf{v}_i$ belongs to the left span, hence to the right span, so it is a linear combination of the vectors of $S'$. Symmetrically each $\mathbf{w}_j$ is a linear combination of the vectors of $S$.

($\Leftarrow$) Suppose each vector of $S$ is a combination of vectors of $S'$ and conversely. Let $\mathbf{x} \in \operatorname{span}(S)$, say $\mathbf{x} = \sum_i c_i\mathbf{v}_i$. Each $\mathbf{v}_i$ is a combination of the $\mathbf{w}_j$, so by substituting, $\mathbf{x}$ is a combination of the $\mathbf{w}_j$, that is, $\mathbf{x} \in \operatorname{span}(S')$. Hence $\operatorname{span}(S) \subseteq \operatorname{span}(S')$. The reverse inclusion follows symmetrically, so the spans are equal.
