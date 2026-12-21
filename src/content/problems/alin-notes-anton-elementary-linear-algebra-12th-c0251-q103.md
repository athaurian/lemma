---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q103"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.7 (Change of Basis)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 103
question_label: "4.7 Exercise 8"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q103.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 276 / book p. 262)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $S$ be the standard basis for $\mathbb{R}^2$, and let $B = \{\mathbf{v}_1, \mathbf{v}_2\}$ be the basis in which $\mathbf{v}_1 = (2, 1)$ and $\mathbf{v}_2 = (-3, 4)$.

a. Find the transition matrix $P_{B \to S}$ by inspection.

b. Use Formula (14) to find the transition matrix $P_{S \to B}$.

c. Confirm that $P_{B \to S}$ and $P_{S \to B}$ are inverses of one another.

d. Let $\mathbf{w} = (5, -3)$. Find $[\mathbf{w}]_B$ and then use Formula (12) to compute $[\mathbf{w}]_S$.

e. Let $\mathbf{w} = (3, -5)$. Find $[\mathbf{w}]_S$ and then use Formula (11) to compute $[\mathbf{w}]_B$.

## Hint

By inspection $P_{B \to S}$ has the basis vectors of $B$ as columns. Formula (14) with $[\text{new} \mid \text{old}] = [S \mid B]$ gives the inverse.

## Solution

Let $B_M = \begin{bmatrix} 2 & -3 \\ 1 & 4 \end{bmatrix}$.

**a.** $P_{B \to S} = B_M = \begin{bmatrix} 2 & -3 \\ 1 & 4 \end{bmatrix}$.

**b.** Row-reducing $[I \mid B_M]$ gives $P_{S \to B} = B_M^{-1} = \begin{bmatrix} \frac{4}{11} & \frac{3}{11} \\ -\frac{1}{11} & \frac{2}{11} \end{bmatrix}$.

**c.** $B_M B_M^{-1} = I$.

**d.** $[\mathbf{w}]_B = B_M^{-1}(5, -3) = (1, -1)$, and $[\mathbf{w}]_S = P_{B \to S}(1, -1) = (5, -3)$ as expected.

**e.** $[\mathbf{w}]_S = (3, -5)$, and $[\mathbf{w}]_B = P_{S \to B}(3, -5) = \left(-\frac{3}{11}, -\frac{13}{11}\right)$.
