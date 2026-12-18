---
id: "dm1-notes-rosen-discrete-math-8e-c0478-q65"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.5 Exercises (pp. 478-480)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0478"
question_number: 65
question_label: "65"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 480)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Starred exercise in the source."
---

## Problem

Prove the Multinomial Theorem: If $n$ is a positive integer, then

$$(x_1 + x_2 + \cdots + x_m)^n = \sum_{n_1 + n_2 + \cdots + n_m = n} C(n; n_1, n_2, \ldots, n_m)\, x_1^{n_1} x_2^{n_2} \cdots x_m^{n_m},$$

where

$$C(n; n_1, n_2, \ldots, n_m) = \frac{n!}{n_1!\,n_2!\cdots n_m!}$$

is a multinomial coefficient.

## Hint

Expand the product of $n$ copies of $(x_1 + \cdots + x_m)$ by choosing one factor from each copy, then count how often each monomial appears.

## Solution

Write $(x_1 + \cdots + x_m)^n$ as the product of $n$ identical factors. Expanding by the distributive law, each term comes from choosing exactly one $x_i$ from each factor, so every term has the form $x_1^{n_1}\cdots x_m^{n_m}$ where $n_i$ is the number of factors from which $x_i$ was chosen, and $n_1 + \cdots + n_m = n$.

Fix a vector $(n_1,\ldots,n_m)$ with sum $n$. The number of ways to choose which $n_1$ factors contribute $x_1$, then which $n_2$ of the remaining factors contribute $x_2$, and so on, is

$$\binom{n}{n_1}\binom{n-n_1}{n_2}\cdots\binom{n_{m-1}}{n_m} = \frac{n!}{n_1!\,n_2!\cdots n_m!} = C(n; n_1, \ldots, n_m).$$

Each such choice gives the monomial $x_1^{n_1}\cdots x_m^{n_m}$, and every occurrence of that monomial arises from exactly one such choice. Summing over all vectors with nonnegative entries and total $n$ gives

$$(x_1 + \cdots + x_m)^n = \sum_{n_1 + \cdots + n_m = n} C(n; n_1, \ldots, n_m)\, x_1^{n_1} \cdots x_m^{n_m}.$$

Setting $x_1 = \cdots = x_m = 1$ gives the companion identity $\sum C(n; n_1, \ldots, n_m) = m^n$.
