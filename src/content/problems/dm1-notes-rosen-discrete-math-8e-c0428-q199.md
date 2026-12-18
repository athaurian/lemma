---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q199"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.4 - Binomial Coefficients and Identities"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 24
question_label: "6.4 Exercise 24"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
proposed_topics:
  - "binomial-coefficients"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q199.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 467)"
rubric_files: []
has_diagram: false
---

## Problem

Suppose that $k$ and $n$ are integers with $1 \le k < n$. Prove the hexagon identity
$$\binom{n-1}{k-1}\binom{n}{k+1}\binom{n+1}{k} = \binom{n-1}{k}\binom{n}{k-1}\binom{n+1}{k+1},$$
which relates terms in Pascal's triangle that form a hexagon.

## Hint

Express everything with factorials and cancel common factors.

## Solution

Writing each side with factorials, both sides equal
$$\frac{(n-1)!\,n!\,(n+1)!}{(k-1)!\,k!\,(k+1)!\,(n-k-1)!\,(n-k)!\,(n-k+1)!}.$$
Indeed, on the left the remaining factors are
$1/[(n-k)!\,(n-k-1)!\,(n+1-k)!]$ and on the right
$1/[(n-1-k)!\,(n-k+1)!\,(n-k)!]$, and $(n+1-k)! = (n-k+1)!$, so they coincide.
