---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q152"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.2 (Compositions and Inverse Transformations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 152
question_label: "8.2 Exercise 48"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 3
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

Working with Proofs. Add parts (t), (u), and (v) to Equivalence Theorem 8.2.4 by proving that each of those statements is equivalent to the invertibility of $A$.

## Hint

Use Theorem 8.2.3 and the dimension theorem.

## Solution

The statements are:

- (t) The kernel of $T_A$ is $\{0\}$.
- (u) The range of $T_A$ is $\mathbb{R}^{n}$.
- (v) $T_A$ is one-to-one.

**$(t) \Leftrightarrow (a)$:** $\ker(T_A) = \{0\}$ iff the null space of $A$ is $\{0\}$ iff $A\mathbf{x} = \mathbf{0}$ has only the trivial solution, which is (b), equivalent to (a) by the given theorem.

**$(u) \Leftrightarrow (a)$:** The range of $T_A$ is the column space of $A$. It equals $\mathbb{R}^{n}$ iff the columns of $A$ span $\mathbb{R}^{n}$, which is (j), equivalent to (a).

**$(v) \Leftrightarrow (a)$:** $T_A$ is one-to-one iff its kernel is $\{0\}$ (Theorem 8.2.1), which we just showed is equivalent to (a). Alternatively, for an $n \times n$ matrix, $T_A$ is one-to-one iff the columns of $A$ are linearly independent, which is (h).
