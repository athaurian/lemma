---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q40"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 5 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 40
question_label: "Chapter 5 Supplementary Exercise 17"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 354 / book p. 340)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $A$ be a square matrix such that $A^3 = A$. What can you say about the eigenvalues of $A$?

## Hint

Apply $A^3 = A$ to an eigenvector.

## Solution

If $Av = \lambda v$ with $v \neq 0$, then $A^3v = \lambda^3v$. Since $A^3 = A$, we get $\lambda^3v = \lambda v$, hence $(\lambda^3-\lambda)v = 0$ and

$$\lambda(\lambda-1)(\lambda+1) = 0.$$

So every eigenvalue of $A$ belongs to $\{0, 1, -1\}$. (Conversely, all three values can occur, for example for $A = \operatorname{diag}(0,1,-1)$.)

