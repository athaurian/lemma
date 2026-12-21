---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q18"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.5 (Dynamical Systems and Markov Chains)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 18
question_label: "5.5 Exercise 18"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 352 / book p. 338)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

If $P$ is an $n \times n$ stochastic matrix, and if $M$ is a $1 \times n$ matrix whose entries are all 1's, then $MP =$ \_\_\_\_\_.

## Hint

Compute the $j$-th entry of $MP$ as the dot product of $M$ with the $j$-th column of $P$.

## Solution

The $j$-th entry of $MP$ is the sum of the entries of the $j$-th column of $P$. Since $P$ is stochastic, every column of $P$ is a probability vector and sums to 1. Hence every entry of $MP$ equals 1, that is, $MP = M$.

