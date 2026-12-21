---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q91"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.6 (Dimension)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 91
question_label: "4.6 Exercise 26"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 269 / book p. 255)"
rubric_files: []
references:
  - kind: theorem
    label: "Theorem 4.6.2"
    source: "textbooks/alin/anton_elementary_linear_algebra_12th.pdf"
    page: 262
    excerpt: "Let $V$ be a finite-dimensional vector space, and let $\\{\\mathbf{v}_1, \\mathbf{v}_2, \\ldots, \\mathbf{v}_n\\}$ be any basis for $V$. (a) If a set in $V$ has more than $n$ vectors, then it is linearly dependent. (b) If a set in $V$ has fewer than $n$ vectors, then it does not span $V$."
has_diagram: false
has_illegible: false
---

## Problem

State the two parts of Theorem 4.6.2 in contrapositive form.

## Hint

The contrapositive of "$P$ implies $Q$" is "not $Q$ implies not $P$".

## Solution

Theorem 4.6.2: let $V$ be a finite-dimensional vector space and let $\{\mathbf{v}_1, \ldots, \mathbf{v}_n\}$ be a basis for $V$.

(a) Original: if a set in $V$ has more than $n$ vectors, then it is linearly dependent. Contrapositive: **if a set in $V$ is linearly independent, then it has at most $n$ vectors.**

(b) Original: if a set in $V$ has fewer than $n$ vectors, then it does not span $V$. Contrapositive: **if a set in $V$ spans $V$, then it has at least $n$ vectors.**
