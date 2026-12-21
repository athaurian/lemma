---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q158"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 1 Supplementary Exercises"
paper_slug: "alin-anton-12e-ch1supp"
question_number: 21
question_label: "21"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 130)"
rubric_files: []
has_diagram: false
---

## Problem

Prove: If $A$ is an $m \times n$ matrix and $B$ is the $n \times 1$ matrix each of whose entries is $1/n$, then
$$AB = \begin{bmatrix} r_1 \\ r_2 \\ \vdots \\ r_m \end{bmatrix}$$
where $r_i$ is the average of the entries in the $i$th row of $A$.

## Hint

Write the $i$th entry of $AB$ as a sum over the columns of $A$ and factor out $1/n$.

## Solution

The $i$th entry of $AB$ is the $i$th row of $A$ times the single column of $B$:
$$(AB)_i = \sum_{j=1}^{n} a_{ij} \cdot \frac{1}{n} = \frac{1}{n}\sum_{j=1}^{n} a_{ij}.$$
The sum $\sum_{j=1}^{n} a_{ij}$ is exactly the sum of the entries in the $i$th row of $A$, so $(AB)_i = r_i$, the average of that row. This holds for every $i = 1, \dots, m$, which proves the claim.
