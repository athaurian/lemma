---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q217"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.4 - Binomial Coefficients and Identities"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 42
question_label: "6.4 Exercise 42"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
proposed_topics:
  - "binomial-coefficients"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q217.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 468)"
rubric_files: []
has_diagram: false
---

## Problem

Give a combinatorial proof that if $n$ is a positive integer then
$$\sum_{k=0}^{n} k^2\binom{n}{k} = n(n+1)2^{n-2}.$$
[Hint: Show that both sides count the ways to select a subset of a set of $n$ elements together with two not necessarily distinct elements from this subset. Furthermore, express the right-hand side as $n(n-1)2^{n-2} + n2^{n-1}$.]

## Hint

Count (subset, ordered pair of not necessarily distinct elements of the subset): either the pair is a single element repeated or two distinct elements.

## Solution

Count triples $(A, x, y)$ where $A$ is a subset of an $n$-element set and $x, y \in A$ are ordered and may be equal. If $|A| = k$ there are $k^2$ choices, so the left side counts them.

On the right: if $x \ne y$, choose them in order ($n(n-1)$ ways) and any subset of the other $n-2$ elements: $n(n-1)2^{n-2}$; if $x = y$, choose it ($n$ ways) and any subset of the other $n-1$: $n2^{n-1}$. Summing gives $n(n-1)2^{n-2} + n2^{n-1} = n2^{n-2}[(n-1) + 2] = n(n+1)2^{n-2}$.
