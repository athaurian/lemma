---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q211"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.4 - Binomial Coefficients and Identities"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 36
question_label: "6.4 Exercise 36"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
  - "mathematical-induction"
proposed_topics:
  - "binomial-coefficients"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 467)"
rubric_files: []
has_diagram: false
---

## Problem

Prove the binomial theorem using mathematical induction.

## Hint

In the inductive step multiply by $(x+y)$ and use Pascal's identity.

## Solution

Base case $n = 0$: $(x+y)^0 = 1 = \binom{0}{0}x^0y^0$.

Inductive step: assume $(x+y)^n = \sum_{j=0}^{n}\binom{n}{j}x^{n-j}y^j$. Then
$$
\begin{aligned}
(x+y)^{n+1} &= (x+y)\sum_{j=0}^{n}\binom{n}{j}x^{n-j}y^j\\
&= \sum_{j=0}^{n}\binom{n}{j}x^{n+1-j}y^j + \sum_{j=0}^{n}\binom{n}{j}x^{n-j}y^{j+1}\\
&= x^{n+1} + \sum_{j=1}^{n}\left[\binom{n}{j} + \binom{n}{j-1}\right]x^{n+1-j}y^j + y^{n+1}\\
&= \sum_{j=0}^{n+1}\binom{n+1}{j}x^{n+1-j}y^j,
\end{aligned}
$$
using Pascal's identity. This proves the theorem for all $n \ge 0$.
