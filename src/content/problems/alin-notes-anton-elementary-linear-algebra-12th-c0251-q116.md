---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q116"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.7 (Change of Basis)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 116
question_label: "4.7 Exercise 21"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 276 / book p. 262)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $B$ be a basis for $\mathbb{R}^n$. Prove that the vectors $\mathbf{v}_1, \mathbf{v}_2, \ldots, \mathbf{v}_k$ form a linearly independent set in $\mathbb{R}^n$ if and only if the vectors $[\mathbf{v}_1]_B, [\mathbf{v}_2]_B, \ldots, [\mathbf{v}_k]_B$ form a linearly independent set in $\mathbb{R}^n$.

## Hint

The coordinate map is linear and one-to-one, and it sends $\mathbf{0}$ to $\mathbf{0}$.

## Solution

The coordinate map is linear and one-to-one, so a combination maps to a combination with the same coefficients and it vanishes only for the zero vector.

**Forward.** Suppose the $\mathbf{v}_i$ are linearly independent and $c_1[\mathbf{v}_1]_B + \cdots + c_k[\mathbf{v}_k]_B = \mathbf{0}$. By linearity, $[c_1\mathbf{v}_1 + \cdots + c_k\mathbf{v}_k]_B = \mathbf{0}$, so $c_1\mathbf{v}_1 + \cdots + c_k\mathbf{v}_k = \mathbf{0}$ and hence all $c_i = 0$.

**Converse.** Suppose the coordinate vectors are linearly independent and $c_1\mathbf{v}_1 + \cdots + c_k\mathbf{v}_k = \mathbf{0}$. Taking coordinates gives $c_1[\mathbf{v}_1]_B + \cdots + c_k[\mathbf{v}_k]_B = \mathbf{0}$, so all $c_i = 0$.
