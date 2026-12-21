---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q128"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.1 (Real Vector Spaces)"
paper_slug: "alin-anton-12e-es41"
question_number: 128
question_label: "24"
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

$$-\mathbf{u} = (-1)\mathbf{u}$$

## Hint

Show that $\mathbf{u} + (-1)\mathbf{u} = \mathbf{0}$ and use the uniqueness of the negative.

## Solution

$$
\begin{aligned}
\mathbf{u} + (-1)\mathbf{u} &= 1\mathbf{u} + (-1)\mathbf{u} && \text{Axiom 10} \\
&= (1 + (-1))\mathbf{u} && \text{Axiom 8} \\
&= 0\mathbf{u} && \text{property of the number } 0 \\
&= \mathbf{0} && \text{Theorem 4.1.1(a)}
\end{aligned}
$$
Thus $(-1)\mathbf{u}$ is a vector that, added to $\mathbf{u}$, gives $\mathbf{0}$. Since the negative of $\mathbf{u}$ is unique (if $\mathbf{u} + \mathbf{x} = \mathbf{0} = \mathbf{u} + \mathbf{x}'$, cancellation gives $\mathbf{x} = \mathbf{x}'$), we conclude $(-1)\mathbf{u} = -\mathbf{u}$.
