---
id: "dm1-notes-rosen-discrete-math-8e-c0478-q64"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.5 Exercises (pp. 478-480)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0478"
question_number: 64
question_label: "64"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0478-q64.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 480)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

How many different terms are there in the expansion of $(x_1 + x_2 + \cdots + x_m)^n$ after all terms with identical sets of exponents are added?

## Hint

Each term is determined by its exponent vector $(n_1,\ldots,n_m)$ with $\sum n_i = n$. Count the vectors.

## Solution

Every term of the expansion has the form $x_1^{n_1} x_2^{n_2} \cdots x_m^{n_m}$ with

$$n_1 + n_2 + \cdots + n_m = n, \qquad n_i \ge 0.$$

Distinct exponent vectors give distinct terms, so the number of terms equals the number of nonnegative solutions of this equation:

$$\binom{n + m - 1}{m - 1} = \boxed{\binom{n+m-1}{n}}.$$
