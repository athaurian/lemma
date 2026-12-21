---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q104"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.7 (Change of Basis)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 104
question_label: "4.7 Exercise 9"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q104.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 276 / book p. 262)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $S$ be the standard basis for $\mathbb{R}^3$, and let $B = \{\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3\}$ be the basis in which $\mathbf{v}_1 = (1, 2, 1)$, $\mathbf{v}_2 = (2, 5, 0)$, and $\mathbf{v}_3 = (3, 3, 8)$.

a. Find the transition matrix $P_{B \to S}$ by inspection.

b. Use Formula (14) to find the transition matrix $P_{S \to B}$.

c. Confirm that $P_{B \to S}$ and $P_{S \to B}$ are inverses of one another.

d. Let $\mathbf{w} = (5, -3, 1)$. Find $[\mathbf{w}]_B$ and then use Formula (12) to compute $[\mathbf{w}]_S$.

e. Let $\mathbf{w} = (3, -5, 0)$. Find $[\mathbf{w}]_S$ and then use Formula (11) to compute $[\mathbf{w}]_B$.

## Hint

$P_{B \to S}$ has the vectors of $B$ as columns. For the rest use $P_{S \to B} = P_{B \to S}^{-1}$ and the two coordinate formulas.

## Solution

Let $B_M = \begin{bmatrix} 1 & 2 & 3 \\ 2 & 5 & 3 \\ 1 & 0 & 8 \end{bmatrix}$.

**a.** $P_{B \to S} = B_M$.

**b.** $P_{S \to B} = B_M^{-1} = \begin{bmatrix} -40 & 16 & 9 \\ 13 & -5 & -3 \\ 5 & -2 & -1 \end{bmatrix}$.

**c.** $B_M B_M^{-1} = I$.

**d.** $[\mathbf{w}]_B = B_M^{-1}(5, -3, 1) = (-239, 77, 30)$, and $[\mathbf{w}]_S = P_{B \to S}[\mathbf{w}]_B = (5, -3, 1)$ as expected.

**e.** $[\mathbf{w}]_S = (3, -5, 0)$, and $[\mathbf{w}]_B = P_{S \to B}(3, -5, 0) = (-200, 64, 25)$.
