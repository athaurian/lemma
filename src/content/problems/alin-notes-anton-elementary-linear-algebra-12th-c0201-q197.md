---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q197"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.3 (Spanning Sets)"
paper_slug: "alin-anton-12e-es43"
question_number: 197
question_label: "21"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 241)"
rubric_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 582, Answers to Exercises)"
has_diagram: false
---

## Problem

Let $V$ and $W$ be subspaces of $\mathbb{R}^2$ that are spanned by $(3, 1)$ and $(2, 1)$, respectively. Find a vector $\mathbf{v}$ in $V$ and a vector $\mathbf{w}$ in $W$ for which $\mathbf{v} + \mathbf{w} = (3, 5)$.

## Hint

Write $\mathbf{v} = a(3, 1)$ and $\mathbf{w} = b(2, 1)$ and solve the two coordinate equations.

## Solution

From $a(3, 1) + b(2, 1) = (3, 5)$ we get $3a + 2b = 3$ and $a + b = 5$. Then $a = 5 - b$ and $15 - 3b + 2b = 3$, so $b = 12$ and $a = -7$. Hence
$$\mathbf{v} = -7(3, 1) = (-21, -7), \qquad \mathbf{w} = 12(2, 1) = (24, 12).$$

## Rubric Notes

Official answer (Answers to Exercises, p. A24): $\mathbf{v} = (-21, -7)$, $\mathbf{w} = (24, 12)$
