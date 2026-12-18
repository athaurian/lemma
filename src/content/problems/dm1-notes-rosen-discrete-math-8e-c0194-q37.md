---
id: "dm1-notes-rosen-discrete-math-8e-c0194-q37"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 194-218)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0194"
question_number: 37
question_label: "2.4 #37"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0194-q37.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 202)"
references:
  - kind: problem
    id: dm1-notes-rosen-discrete-math-8e-c0194-q35
has_diagram: false
---

## Problem

Sum both sides of the identity $k^2 - (k - 1)^2 = 2k - 1$ from $k = 1$ to $k = n$ and use Exercise 35 to find

a) a formula for $\sum_{k=1}^{n} (2k - 1)$ (the sum of the first $n$ odd natural numbers).

b) a formula for $\sum_{k=1}^{n} k$.

## Hint

The left side telescopes to $n^2$. Then solve the resulting relation for the desired sum.

## Solution

Summing from $k = 1$ to $n$ and using Exercise 35 with $a_k = k^2$:

$$
\sum_{k=1}^{n} \left(k^2 - (k-1)^2\right) = n^2 - 0 = n^2.
$$

On the right side, $\sum_{k=1}^{n} (2k - 1) = 2\sum_{k=1}^{n} k - n$.

a) Hence $\sum_{k=1}^{n} (2k - 1) = \boxed{n^2}$.

b) From $2\sum_{k=1}^{n} k - n = n^2$ we obtain $\sum_{k=1}^{n} k = \dfrac{n^2 + n}{2} = \boxed{\dfrac{n(n+1)}{2}}$.
