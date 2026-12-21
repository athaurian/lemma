---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q111"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.2 (Compositions and Inverse Transformations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 111
question_label: "8.2 Exercise 7"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 483 / book p. 469)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Use the given information to determine whether the linear transformation is one-to-one.

a. $T : V \to W$ and $\operatorname{nullity}(T) = 0$

b. $T : V \to W$ and $\operatorname{rank}(T) = \dim(V)$

c. $T : V \to W$ and $\dim(W) < \dim(V)$

## Hint

Use Theorem 8.2.1 (one-to-one iff the kernel is zero) and the dimension theorem.

## Solution

**a. One-to-one.** Nullity $0$ means the kernel is $\{0\}$.

**b. One-to-one.** $\operatorname{nullity}(T) = \dim(V) - \operatorname{rank}(T) = 0$, so the kernel is $\{0\}$.

**c. Not one-to-one.** By the dimension theorem and $\operatorname{rank}(T) \le \dim(W) < \dim(V)$,
$$\operatorname{nullity}(T) = \dim(V) - \operatorname{rank}(T) \ge \dim(V) - \dim(W) > 0,$$
so the kernel is nonzero.
