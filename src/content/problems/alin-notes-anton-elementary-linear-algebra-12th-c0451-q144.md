---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q144"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.2 (Compositions and Inverse Transformations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 144
question_label: "8.2 Exercise 40"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 484 / book p. 470)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

(Calculus required) Let $D : P_n \to P_{n-1}$ be the differentiation transformation $D(p(x)) = p'(x)$. Determine whether $D$ is onto, and justify your answer.

## Hint

Given $q \in P_{n-1}$, integrate it.

## Solution

$D$ is onto. Given $q(x) = b_0 + b_1x + \cdots + b_{n-1}x^{n-1} \in P_{n-1}$, define
$$p(x) = b_0x + \frac{b_1}{2}x^{2} + \cdots + \frac{b_{n-1}}{n}x^{n} \in P_n.$$
Then $p'(x) = q(x)$, so every vector in $P_{n-1}$ is in the range. (The kernel is $P_0$, the constants, consistent with rank $n$ and $\dim P_n = n+1$.)
