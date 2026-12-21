---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q110"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.7 (Change of Basis)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 110
question_label: "4.7 Exercise 15"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q110.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 276 / book p. 262)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Consider the matrix
$$P = \begin{bmatrix} 1 & 1 & 0 \\ 1 & 0 & 2 \\ 0 & 2 & 1 \end{bmatrix}.$$

a. $P$ is the transition matrix from what basis $B$ to the standard basis $S = \{\mathbf{e}_1, \mathbf{e}_2, \mathbf{e}_3\}$ for $\mathbb{R}^3$?

b. $P$ is the transition matrix from the standard basis $S = \{\mathbf{e}_1, \mathbf{e}_2, \mathbf{e}_3\}$ to what basis $B$ for $\mathbb{R}^3$?

## Hint

In (a), $P = P_{B \to S}$ has the vectors of $B$ as columns. In (b), $P = P_{S \to B}$, so the columns of $P$ are the coordinate vectors of $\mathbf{e}_i$ relative to $B$.

## Solution

**a.** If $P_{B \to S} = P$, then the columns of $P$ are the coordinate vectors of the basis vectors of $B$ relative to the standard basis, so
$$B = \{(1, 1, 0), (1, 0, 2), (0, 2, 1)\}.$$

**b.** If $P_{S \to B} = P$, then $[\mathbf{e}_i]_B$ is the $i$-th column of $P$, so $\mathbf{e}_i = \sum_j P_{ji}\mathbf{b}_j$. Writing $M = [\mathbf{b}_1 \mid \mathbf{b}_2 \mid \mathbf{b}_3]$, this is $I = MP$, hence $M = P^{-1}$, and
$$B = \left\{\left(\tfrac{4}{5}, \tfrac{1}{5}, -\tfrac{2}{5}\right), \left(\tfrac{1}{5}, -\tfrac{1}{5}, \tfrac{2}{5}\right), \left(-\tfrac{2}{5}, \tfrac{2}{5}, \tfrac{1}{5}\right)\right\}.$$
