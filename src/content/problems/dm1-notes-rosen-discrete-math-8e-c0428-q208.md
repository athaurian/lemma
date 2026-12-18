---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q208"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.4 - Binomial Coefficients and Identities"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 33
question_label: "6.4 Exercise 33"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
proposed_topics:
  - "binomial-coefficients"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q208.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 467)"
rubric_files: []
has_diagram: false
---

## Problem

Give a combinatorial proof that $\sum_{k=1}^{n} k\binom{n}{k} = n2^{n-1}$. [Hint: Count in two ways the number of ways to select a committee and to then select a leader of the committee.]

## Hint

A committee is any subset of the $n$ people, and its leader is an element of the subset.

## Solution

Count pairs (committee $A \subseteq \{1,\ldots,n\}$, leader $x \in A$). Choosing the committee first: for a committee of size $k$ there are $k$ leaders, so the total is $\sum_k k\binom{n}{k}$. Choosing the leader first: $n$ choices for $x$, then any subset of the other $n-1$ people: $n2^{n-1}$. Hence the identity.
