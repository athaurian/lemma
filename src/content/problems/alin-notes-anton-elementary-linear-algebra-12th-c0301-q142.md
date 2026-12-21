---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q142"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.2 (Diagonalization)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 142
question_label: "5.2 Exercise 36"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 324 / book p. 310)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Prove that similar matrices have the same trace.

## Hint

Use $\operatorname{tr}(XY) = \operatorname{tr}(YX)$ and write $B = P^{-1}AP$.

## Solution

Let $A$ and $B$ be similar, so $B = P^{-1}AP$ for some invertible $P$.

For matrices $X$ and $Y$ whose product is square,

$$\operatorname{tr}(XY) = \sum_i (XY)_{ii} = \sum_i \sum_j x_{ij}y_{ji} = \sum_j \sum_i y_{ji}x_{ij} = \sum_j (YX)_{jj} = \operatorname{tr}(YX).$$

Apply this with $X = P^{-1}A$ and $Y = P$:

$$\operatorname{tr}(B) = \operatorname{tr}(P^{-1}AP) = \operatorname{tr}\left((P^{-1}A)P\right) = \operatorname{tr}\left(P(P^{-1}A)\right) = \operatorname{tr}(A).$$

Hence similar matrices have the same trace.
