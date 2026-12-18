---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q207"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.4 - Binomial Coefficients and Identities"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 32
question_label: "6.4 Exercise 32"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
proposed_topics:
  - "binomial-coefficients"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q207.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 467)"
rubric_files: []
has_diagram: false
---

## Problem

Show that if $n$ is a positive integer, then
$$\binom{2n}{2} = 2\binom{n}{2} + n^2.$$

a) using a combinatorial argument.

b) by algebraic manipulation.

## Hint

a) Choose 2 people from $n$ men and $n$ women: both men, both women, or one of each.

## Solution

a) From $n$ men and $n$ women choose 2: both men $\binom{n}{2}$, both women $\binom{n}{2}$, one of each $n \cdot n$. Hence $\binom{2n}{2} = 2\binom{n}{2} + n^2$.

b) $\binom{2n}{2} = \frac{2n(2n-1)}{2} = 2n^2 - n$ and $2\binom{n}{2} + n^2 = n(n-1) + n^2 = 2n^2 - n$.
