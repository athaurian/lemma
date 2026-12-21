---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q147"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.3, Exercise Set 9.3"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es93"
question_number: 9
question_label: "9"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 546)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 7-10, suppose $A$ and $B$ are $n \times n$ matrices and $c$ is a real number.

How many flops are required to compute $AB$?

## Hint

Each of the $n^2$ entries of $AB$ is a dot product of a row of $A$ with a column of $B$.

## Solution

Each entry of $AB$ is $\sum_{k=1}^{n} a_{ik}b_{kj}$, which needs $n$ multiplications and $n - 1$ additions. There are $n^2$ entries, so

$$AB \text{ costs } n^3 \text{ multiplications and } n^2(n-1) \text{ additions,}$$

that is, $2n^3 - n^2$ flops. For large $n$ this is about $2n^3$ flops.
