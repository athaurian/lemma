---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q201"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.7, Exercise Set 1.7"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es17"
question_number: 38
question_label: "38"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 89)"
rubric_files: []
has_diagram: false
---

## Problem

38. On the basis of your experience with Exercise 37, devise a general test that can be applied to a formula for $a_{ij}$ to determine whether $A=[a_{ij}]$ is symmetric.

## Hint

Look at what distinguishes the formulas that gave symmetric matrices from those that did not.

## Solution

The test is to interchange the roles of $i$ and $j$ in the formula and compare:

$A$ is symmetric if and only if $a_{ij}=a_{ji}$ for all $i$ and $j$, that is, if and only if the formula for $a_{ij}$ is unchanged when $i$ is replaced by $j$ and $j$ by $i$.

In practice, substitute $i\to j$ and $j\to i$ in the expression and simplify. If the result is identically equal to the original expression, $A$ is symmetric. If not, $A$ is not symmetric, and any pair of indices for which the two values differ (such as $i=1$, $j=2$) gives a counterexample.

For example, in Exercise 37 the formulas $i^2+j^2$ and $2i+2j$ are unchanged by the swap, while $i^2-j^2$ and $2i^2+2j^3$ are not.
