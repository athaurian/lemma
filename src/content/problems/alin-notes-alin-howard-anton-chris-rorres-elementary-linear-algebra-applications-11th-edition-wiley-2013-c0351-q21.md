---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q21"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.5, Exercise Set 5.5"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es55"
question_number: 21
question_label: "21"
language: "en"
topics:
  - "matrix-algebra"
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 356 / book p. 342)"
rubric_files: []
has_diagram: false
---

## Problem

Prove that the product of two stochastic matrices with the same size is a stochastic matrix. [Hint: Write each column of the product as a linear combination of the columns of the first factor.]

## Hint

A column of $AB$ is $A$ times a column of $B$, and a stochastic matrix has probability vectors as columns. A convex combination of probability vectors is again a probability vector.

## Solution

Let $A$ and $B$ be $n \times n$ stochastic matrices, so every column of $A$ and every column of $B$ is a probability vector: its entries are nonnegative and sum to $1$. Put $C = AB$ and let $\mathbf{b}_j$ be the $j$-th column of $B$. Then the $j$-th column of $C$ is
$$\mathbf{c}_j = C\mathbf{e}_j = A B\mathbf{e}_j = A\mathbf{b}_j = b_{1j}\mathbf{a}_1 + b_{2j}\mathbf{a}_2 + \cdots + b_{nj}\mathbf{a}_n,$$
a linear combination of the columns $\mathbf{a}_i$ of $A$ with coefficients $b_{ij}$. Since $\mathbf{b}_j$ is a probability vector, each $b_{ij} \ge 0$ and $\sum_i b_{ij} = 1$.

The vector $\mathbf{c}_j$ is nonnegative because it is a sum of nonnegative multiples of nonnegative vectors. Its entries sum to
$$\sum_i b_{ij}\left(\text{sum of the entries of } \mathbf{a}_i\right) = \sum_i b_{ij} \cdot 1 = 1,$$
because each column $\mathbf{a}_i$ of $A$ is a probability vector. Hence every column of $C$ is a probability vector, that is, $C = AB$ is stochastic.
