---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0001-q50"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra 12th Edition - Section 1.2 Exercise Set"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0001-ex12"
question_number: 22
question_label: "22"
language: "en"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0001-q50.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 37)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 15–22, solve the given linear system by any method.

$$\begin{aligned} Z_3 + Z_4 + Z_5 &= 0 \\ -Z_1 - Z_2 + 2Z_3 - 3Z_4 + Z_5 &= 0 \\ Z_1 + Z_2 - 2Z_3 - Z_5 &= 0 \\ 2Z_1 + 2Z_2 - Z_3 + Z_5 &= 0 \end{aligned}$$

## Hint

This is homogeneous, and the second and third equations almost cancel. Add them first, then use the first equation.

## Solution

Adding the second and third equations gives $-Z_4 = 0$, so $Z_4 = 0$. The first equation then gives $Z_3 = -Z_5$, and the third gives $Z_1 + Z_2 - 2(-Z_5) - Z_5 = 0$, that is $Z_1 = -Z_2 - Z_5$. The fourth equation is satisfied automatically:
$$2(-Z_2 - Z_5) + 2Z_2 - (-Z_5) + Z_5 = 0.$$

With $Z_2 = s$ and $Z_5 = t$: $Z_1 = -s - t$, $Z_2 = s$, $Z_3 = -t$, $Z_4 = 0$, $Z_5 = t$.
