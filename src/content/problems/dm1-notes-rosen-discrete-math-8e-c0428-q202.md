---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q202"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.4 - Binomial Coefficients and Identities"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 27
question_label: "6.4 Exercise 27"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
proposed_topics:
  - "binomial-coefficients"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q202.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 467)"
rubric_files: []
has_diagram: false
---

## Problem

Show that if $n$ and $k$ are positive integers, then
$$\binom{n+1}{k} = (n+1)\binom{n}{k-1}/k.$$
Use this identity to construct an inductive definition of the binomial coefficients.

## Hint

Write $\binom{n+1}{k} = \frac{(n+1)!}{k!(n+1-k)!}$ and factor out $(n+1)/k$.

## Solution

$$\binom{n+1}{k} = \frac{(n+1)!}{k!(n+1-k)!} = \frac{n+1}{k}\cdot\frac{n!}{(k-1)!(n+1-k)!} = \frac{n+1}{k}\binom{n}{k-1}.$$
Inductive definition: $\binom{n}{0} = 1$ and, for $k \ge 1$,
$$\binom{n}{k} = \frac{n}{k}\binom{n-1}{k-1}.$$
Each coefficient is obtained from the previous row, so the triangle is built row by row.
