---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q02"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.5 (Dynamical Systems and Markov Chains)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 2
question_label: "5.5 Exercise 2"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q02.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 351 / book p. 337)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 1–2, determine whether $A$ is a stochastic matrix. If $A$ is not stochastic, then explain why not.

a. $A = \begin{bmatrix} 0.2 & 0.9 \\ 0.8 & 0.1 \end{bmatrix}$

b. $A = \begin{bmatrix} 0.2 & 0.8 \\ 0.9 & 0.1 \end{bmatrix}$

c. $A = \begin{bmatrix} 1/12 & 1/9 & 1/6 \\ 1/2 & 0 & 5/6 \\ 5/12 & 8/9 & 0 \end{bmatrix}$

d. $A = \begin{bmatrix} -1 & 1/3 & 1/2 \\ 0 & 1/3 & 1/2 \\ 2 & 1/3 & 0 \end{bmatrix}$

## Hint

Check both conditions of the definition separately: every entry must be nonnegative, and each column must add up to 1.

## Solution

a. All entries are nonnegative and the columns sum to $0.2+0.8=1$ and $0.9+0.1=1$. Stochastic.

b. The columns sum to $0.2+0.9=1.1$ and $0.8+0.1=0.9$. Not stochastic.

c. All entries are nonnegative and the columns sum to $1/12+1/2+5/12=1$, $1/9+0+8/9=1$, and $1/6+5/6+0=1$. Stochastic.

d. The entries $-1$ (and $2$ is outside $[0,1]$ as well) violate nonnegativity. Not stochastic.

## Verification

The column sums and entry signs are checked by `pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q02.py`.
