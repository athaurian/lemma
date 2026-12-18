---
id: "dm1-notes-rosen-discrete-math-8e-c0194-q36"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 194-218)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0194"
question_number: 36
question_label: "2.4 #36"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0194-q36.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 202)"
references:
  - kind: problem
    id: dm1-notes-rosen-discrete-math-8e-c0194-q35
has_diagram: false
---

## Problem

Use the identity $1/(k(k + 1)) = 1/k - 1/(k + 1)$ and Exercise 35 to compute $\sum_{k=1}^{n} 1/(k(k + 1))$.

## Hint

The summand is already a difference of consecutive terms of the sequence $a_k = -1/k$ (or $a_k = 1/k$ with the sign reversed), so it telescopes.

## Solution

By the identity,

$$
\sum_{k=1}^{n} \frac{1}{k(k+1)} = \sum_{k=1}^{n} \left(\frac{1}{k} - \frac{1}{k+1}\right).
$$

This is a telescoping sum with $a_k = 1/k$ and $a_{k-1} = 1/(k+1)$ shifted, so Exercise 35 gives

$$
\sum_{k=1}^{n} \left(\frac{1}{k} - \frac{1}{k+1}\right) = 1 - \frac{1}{n+1} = \boxed{\frac{n}{n+1}}.
$$
