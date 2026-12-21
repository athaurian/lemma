---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q154"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 1 Supplementary Exercises"
paper_slug: "alin-anton-12e-ch1supp"
question_number: 17
question_label: "17"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 130)"
rubric_files: []
has_diagram: false
---

## Problem

Let $J_n$ be the $n \times n$ matrix each of whose entries is 1. Show that if $n > 1$, then
$$(I - J_n)^{-1} = I - \frac{1}{n - 1}J_n.$$

## Hint

Compute $J_n^2$ first: each entry of $J_n^2$ is a sum of $n$ ones. Then multiply $I - J_n$ by the proposed inverse.

## Solution

Each entry of $J_n^2$ is $1 + 1 + \cdots + 1$ with $n$ terms, so $J_n^2 = nJ_n$. Then
$$\begin{aligned} (I - J_n)\left(I - \frac{1}{n - 1}J_n\right) &= I - \frac{1}{n - 1}J_n - J_n + \frac{1}{n - 1}J_n^2 \\ &= I - \frac{1}{n - 1}J_n - J_n + \frac{n}{n - 1}J_n \\ &= I + \left(\frac{n - 1 - n}{n - 1}\right)J_n \\ &= I. \end{aligned}$$
The factors commute (both are polynomials in $J_n$), so also $\left(I - \frac{1}{n - 1}J_n\right)(I - J_n) = I$. Since $n > 1$ means $n - 1 \ne 0$, the proposed matrix is defined, and it is the inverse of $I - J_n$.
