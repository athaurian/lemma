---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q84"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.1 (Inner Products)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 84
question_label: "6.1 Exercise 41"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 365 / book p. 351)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Prove parts (a) and (b) of Theorem 6.1.1: if $u$ and $v$ are vectors in a real inner product space $V$ and $k$ is a scalar, then

(a) $\|v\| \ge 0$ with equality if and only if $v = 0$.

(b) $\|kv\| = |k|\,\|v\|$.

## Hint

Both follow from $\|v\| = \sqrt{\langle v,v\rangle}$ and the axioms.

## Solution

(a) By the positivity axiom, $\langle v,v\rangle \ge 0$, so $\|v\| = \sqrt{\langle v,v\rangle} \ge 0$. Also $\|v\| = 0$ if and only if $\langle v,v\rangle = 0$, which by the positivity axiom happens if and only if $v = 0$.

(b) By homogeneity and symmetry,

$$\|kv\|^2 = \langle kv,kv\rangle = k\langle v,kv\rangle = k^2\langle v,v\rangle = (|k|\,\|v\|)^2.$$

Since both $\|kv\|$ and $|k|\,\|v\|$ are nonnegative, taking square roots gives $\|kv\| = |k|\,\|v\|$.
