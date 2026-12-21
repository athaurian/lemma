---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q36"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 5 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 36
question_label: "Chapter 5 Supplementary Exercise 13"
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

A square matrix $A$ is called nilpotent if $A^n = 0$ for some positive integer $n$. What can you say about the eigenvalues of a nilpotent matrix?

## Hint

Apply $A^n$ to an eigenvector.

## Solution

Let $\lambda$ be an eigenvalue of $A$ with eigenvector $v \neq 0$. Then $Av = \lambda v$, so by induction $A^nv = \lambda^n v$. Since $A^n = 0$ for some $n$, we get $\lambda^n v = 0$, and $v \neq 0$ forces $\lambda^n = 0$, hence $\lambda = 0$.

So a nilpotent matrix has only $\lambda = 0$ as eigenvalue. (Conversely, if all eigenvalues of $A$ are zero and $A$ is, for instance, triangular, then $A$ is nilpotent.)

