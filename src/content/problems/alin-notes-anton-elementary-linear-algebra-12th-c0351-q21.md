---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q21"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.5 (Dynamical Systems and Markov Chains)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 21
question_label: "5.5 Exercise 21"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 2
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

Prove that the product of two stochastic matrices with the same size is a stochastic matrix. [Hint: Write each column of the product as a linear combination of the columns of the first factor.]

## Hint

For columns: if $B$ is stochastic, then $(AB)e_j = A(Be_j)$ is a convex combination of the columns of $A$.

## Solution

Let $A$ and $B$ be $n \times n$ stochastic matrices. The $j$-th column of $AB$ is

$$(AB)e_j = A(Be_j) = A\begin{bmatrix} b_{1j} \\ \vdots \\ b_{nj} \end{bmatrix} = b_{1j}a_1 + b_{2j}a_2 + \cdots + b_{nj}a_n$$

where $a_i$ is the $i$-th column of $A$. Since $B$ is stochastic, the coefficients $b_{ij}$ are nonnegative and sum to 1. Thus the $j$-th column of $AB$ is a convex combination of probability vectors, so it is nonnegative and its entries sum to

$$\sum_{i=1}^n b_{ij}\left(\sum_{k=1}^n a_{ki}\right) = \sum_{i=1}^n b_{ij} = 1$$

Hence every column of $AB$ is a probability vector, so $AB$ is stochastic.

