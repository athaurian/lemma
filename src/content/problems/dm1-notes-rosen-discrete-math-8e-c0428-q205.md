---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q205"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.4 - Binomial Coefficients and Identities"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 30
question_label: "6.4 Exercise 30"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
proposed_topics:
  - "binomial-coefficients"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q205.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 467)"
rubric_files: []
has_diagram: false
---

## Problem

Let $n$ and $k$ be integers with $1 \le k \le n$. Show that
$$\sum_{k=1}^{n}\binom{n}{k}\binom{n}{k-1} = \binom{2n+2}{n+1}/2 - \binom{2n}{n}.$$

## Hint

Use Vandermonde's identity to evaluate the sum, and Exercise 29 to rewrite the result.

## Solution

By Vandermonde's identity (and $\binom{n}{k-1} = \binom{n}{n-k+1}$),
$$\sum_{k=1}^{n}\binom{n}{k}\binom{n}{k-1} = \sum_{k=1}^{n}\binom{n}{k}\binom{n}{n-k+1} = \binom{2n}{n+1}.$$
By Exercise 29, $\binom{2n}{n+1} + \binom{2n}{n} = \binom{2n+2}{n+1}/2$, hence
$$\binom{2n}{n+1} = \binom{2n+2}{n+1}/2 - \binom{2n}{n}.$$
