---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q85"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.1 (Inner Products)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 85
question_label: "6.1 Exercise 42"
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

Prove parts (c) and (d) of Theorem 6.1.1: if $u$ and $v$ are vectors in a real inner product space $V$, then

(c) $d(u, v) = d(v, u)$.

(d) $d(u, v) \ge 0$ with equality if and only if $u = v$.

## Hint

Use $d(u,v) = \|u-v\|$ and part (b) with $k = -1$.

## Solution

(c) $d(u,v) = \|u-v\| = \|(-1)(v-u)\| = |-1|\,\|v-u\| = d(v,u)$ by Theorem 6.1.1(b).

(d) $d(u,v) = \|u-v\| \ge 0$ by part (a), with equality if and only if $u-v = 0$, that is, $u = v$.
