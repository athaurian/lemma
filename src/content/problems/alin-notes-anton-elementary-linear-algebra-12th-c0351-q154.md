---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q154"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.3 (Gram-Schmidt Process; QR-Decomposition)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 154
question_label: "6.3 Exercise 4"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q154.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 388 / book p. 374)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In each part, determine whether the set of vectors is orthogonal with respect to the standard inner product on $M_{22}$ (see Example 6 of Section 6.1).

a. $\begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$, $\begin{bmatrix} 0 & \frac23 \\ \frac13 & -\frac23 \end{bmatrix}$, $\begin{bmatrix} 0 & \frac23 \\ -\frac23 & \frac13 \end{bmatrix}$, $\begin{bmatrix} 0 & \frac13 \\ \frac23 & \frac23 \end{bmatrix}$

b. $\begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$, $\begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}$, $\begin{bmatrix} 0 & 0 \\ 1 & 1 \end{bmatrix}$, $\begin{bmatrix} 0 & 0 \\ 1 & -1 \end{bmatrix}$

## Hint

The standard inner product on $M_{22}$ is the dot product of the four entries.

## Solution

a. Every pair of matrices has zero entrywise dot product, for example
$$\left(0,\tfrac23,\tfrac13,-\tfrac23\right)\cdot\left(0,\tfrac23,-\tfrac23,\tfrac13\right) = \tfrac49-\tfrac29-\tfrac29 = 0.$$
The set is orthogonal.

b. Every pair also has zero dot product, for example $\left(0,0,1,1\right)\cdot\left(0,0,1,-1\right) = 1-1 = 0$. The set is orthogonal.

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q154.py` checks all pairwise inner products.
