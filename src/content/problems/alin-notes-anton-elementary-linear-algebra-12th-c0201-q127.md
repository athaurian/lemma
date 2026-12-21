---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q127"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.1 (Real Vector Spaces)"
paper_slug: "alin-anton-12e-es41"
question_number: 127
question_label: "23"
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

Let $\mathbf{u}$ be any vector in a vector space $V$. Give a step-by-step proof of the stated result using Exercises 21 and 22 as models for your presentation.

$$0\mathbf{u} = \mathbf{0}$$

## Hint

Begin with $0\mathbf{u} + 0\mathbf{u} = (0 + 0)\mathbf{u}$ and add the negative of $0\mathbf{u}$ to both sides, as in the proof of part (b).

## Solution

$$
\begin{aligned}
0\mathbf{u} + 0\mathbf{u} &= (0 + 0)\mathbf{u} && \text{Axiom 8} \\
&= 0\mathbf{u} && \text{property of the number } 0
\end{aligned}
$$
Since $0\mathbf{u}$ is in $V$ (Axiom 6), it has a negative $-0\mathbf{u}$ in $V$ (Axiom 5). Adding it to both sides:
$$(0\mathbf{u} + 0\mathbf{u}) + (-0\mathbf{u}) = 0\mathbf{u} + (-0\mathbf{u}).$$
Then
$$
\begin{aligned}
0\mathbf{u} + (0\mathbf{u} + (-0\mathbf{u})) &= 0\mathbf{u} + (-0\mathbf{u}) && \text{Axiom 3} \\
0\mathbf{u} + \mathbf{0} &= \mathbf{0} && \text{Axiom 5} \\
0\mathbf{u} &= \mathbf{0} && \text{Axiom 4}
\end{aligned}
$$
