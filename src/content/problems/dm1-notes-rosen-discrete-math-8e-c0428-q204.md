---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q204"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.4 - Binomial Coefficients and Identities"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 29
question_label: "6.4 Exercise 29"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
proposed_topics:
  - "binomial-coefficients"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q204.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 467)"
rubric_files: []
has_diagram: false
---

## Problem

Let $n$ be a positive integer. Show that
$$\binom{2n}{n+1} + \binom{2n}{n} = \binom{2n+2}{n+1}/2.$$

## Hint

Use Pascal's identity twice, or note $\binom{2n+1}{n+1} = \binom{2n+1}{n}$.

## Solution

By Pascal's identity,
$$\binom{2n}{n+1} + \binom{2n}{n} = \binom{2n+1}{n+1}.$$
Also $\binom{2n+1}{n+1} = \binom{2n+1}{n}$, so
$$\binom{2n+2}{n+1} = \binom{2n+1}{n+1} + \binom{2n+1}{n} = 2\binom{2n+1}{n+1}.$$
Hence $\binom{2n+1}{n+1} = \binom{2n+2}{n+1}/2$.
