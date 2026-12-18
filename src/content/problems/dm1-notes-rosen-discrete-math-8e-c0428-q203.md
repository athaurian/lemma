---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q203"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.4 - Binomial Coefficients and Identities"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 28
question_label: "6.4 Exercise 28"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
proposed_topics:
  - "binomial-coefficients"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q203.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 467)"
rubric_files: []
has_diagram: false
---

## Problem

Show that if $p$ is a prime and $k$ is an integer such that $1 \le k \le p-1$, then $p$ divides $\binom{p}{k}$.

## Hint

Write $\binom{p}{k} = \frac{p}{k}\binom{p-1}{k-1}$ and note $p$ is prime to $k$.

## Solution

By Exercise 27, $k\binom{p}{k} = p\binom{p-1}{k-1}$. Since $p$ is prime and $1 \le k \le p-1$, $p$ does not divide $k$. Hence $p$ divides $\binom{p}{k}$ (Euclid's lemma). Equivalently, $\binom{p}{k} = \frac{p \cdot (p-1)\cdots(p-k+1)}{k!}$ has $p$ in the numerator while $p$ divides no factor of $k!$.
