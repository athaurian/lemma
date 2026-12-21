---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q151"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 1 Supplementary Exercises"
paper_slug: "alin-anton-12e-ch1supp"
question_number: 14
question_label: "14"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 130)"
rubric_files: []
has_diagram: false
---

## Problem

Let $A$ be a square matrix.

(a) Show that $(I - A)^{-1} = I + A + A^2 + A^3$ if $A^4 = 0$.
(b) Show that $(I - A)^{-1} = I + A + A^2 + \cdots + A^n$ if $A^{n+1} = 0$.

## Hint

Multiply $I + A + A^2 + \cdots + A^n$ by $I - A$. The product telescopes to $I - A^{n+1}$.

## Solution

(a) By distributivity,
$$(I - A)(I + A + A^2 + A^3) = I + A + A^2 + A^3 - A - A^2 - A^3 - A^4 = I - A^4.$$
The same computation in the other order gives $(I + A + A^2 + A^3)(I - A) = I - A^4$. If $A^4 = 0$, both products equal $I$, so $I - A$ is invertible and its inverse is $I + A + A^2 + A^3$.

(b) In the same way, the powers telescope:
$$(I - A)(I + A + A^2 + \cdots + A^n) = I - A^{n+1} = (I + A + A^2 + \cdots + A^n)(I - A).$$
If $A^{n+1} = 0$, both products equal $I$, hence $I - A$ is invertible with inverse $I + A + A^2 + \cdots + A^n$.
