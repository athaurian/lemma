---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q27"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 5 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 27
question_label: "Chapter 5 Supplementary Exercise 4"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 353 / book p. 339)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Given that $A$ and $B$ are similar matrices, in each part determine whether the given matrices are also similar.

a. $A^T$ and $B^T$

b. $A^k$ and $B^k$ ($k$ is a positive integer)

c. $A^{-1}$ and $B^{-1}$ (if $A$ is invertible)

## Hint

Start from $A = P^{-1}BP$ and rewrite each expression in terms of $B$.

## Solution

Since $A$ and $B$ are similar, $A = P^{-1}BP$ for some invertible $P$.

a. Yes. $A^T = (P^{-1}BP)^T = P^TB^T(P^{-1})^T = P^TB^T(P^T)^{-1}$, so $A^T$ is similar to $B^T$.

b. Yes. $A^k = (P^{-1}BP)^k = P^{-1}B^kP$, so $A^k$ is similar to $B^k$.

c. Yes. If $A$ is invertible then so is $B$, and $A^{-1} = (P^{-1}BP)^{-1} = P^{-1}B^{-1}P$, so $A^{-1}$ is similar to $B^{-1}$.

