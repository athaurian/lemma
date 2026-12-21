---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q81"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 8 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-ch8supp"
question_number: 10
question_label: "10"
language: "en"
topics:
  - "linear-transformations"
  - "linear-systems"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 521)"
rubric_files: []
has_diagram: false
---

## Problem

(Fredholm Alternative Theorem) Let $T : V \to V$ be a linear operator on an $n$-dimensional vector space. Prove that exactly one of the following statements holds:

i. The equation $T(x) = b$ has a solution for all vectors $b$ in $V$.

ii. Nullity of $T > 0$.

## Hint

Use the dimension theorem: an operator on a finite-dimensional space is onto if and only if it is one-to-one, that is, if and only if its nullity is zero.

## Solution

By the dimension theorem for a linear operator on an $n$-dimensional space,

$$n = \operatorname{rank}(T) + \operatorname{nullity}(T).$$

First, statement i is equivalent to $T$ being onto, hence $\operatorname{rank}(T) = n$, hence $\operatorname{nullity}(T) = 0$. So i holds if and only if ii fails. Second, if i fails, then $T$ is not onto, so $\operatorname{rank}(T) < n$ and $\operatorname{nullity}(T) = n - \operatorname{rank}(T) > 0$, which is ii.

Therefore exactly one of i and ii holds: i when $T$ is invertible, ii when $T$ is singular.
