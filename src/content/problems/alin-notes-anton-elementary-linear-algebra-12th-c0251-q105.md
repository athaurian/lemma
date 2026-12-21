---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q105"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.7 (Change of Basis)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 105
question_label: "4.7 Exercise 10"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q105.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 276 / book p. 262)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $S = \{\mathbf{e}_1, \mathbf{e}_2\}$ be the standard basis for $\mathbb{R}^2$, and let $B = \{\mathbf{v}_1, \mathbf{v}_2\}$ be the basis that results when the vectors in $S$ are reflected about the line $y = x$.

a. Find the transition matrix $P_{B \to S}$.

b. Let $P = P_{B \to S}$ and show that $P^T = P_{S \to B}$.

## Hint

Reflecting $\mathbf{e}_1$ about $y = x$ gives $\mathbf{e}_2$, and reflecting $\mathbf{e}_2$ gives $\mathbf{e}_1$.

## Solution

**a.** The reflected vectors are $\mathbf{v}_1 = (0, 1)$ and $\mathbf{v}_2 = (1, 0)$, so
$$P_{B \to S} = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}.$$

**b.** $P$ is its own inverse, since $\begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}^2 = I$, hence $P_{S \to B} = P^{-1} = P$. And $P$ is symmetric, so $P^T = P = P_{S \to B}$.
