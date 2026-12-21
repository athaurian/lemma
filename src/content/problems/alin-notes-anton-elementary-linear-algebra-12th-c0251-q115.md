---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q115"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.7 (Change of Basis)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 115
question_label: "4.7 Exercise 20"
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

Let $B$ be a basis for $\mathbb{R}^n$. Prove that the vectors $\mathbf{v}_1, \mathbf{v}_2, \ldots, \mathbf{v}_k$ span $\mathbb{R}^n$ if and only if the vectors $[\mathbf{v}_1]_B, [\mathbf{v}_2]_B, \ldots, [\mathbf{v}_k]_B$ span $\mathbb{R}^n$.

## Hint

Use the linearity of the coordinate map and the fact that it is a one-to-one correspondence between $\mathbb{R}^n$ and itself.

## Solution

The coordinate map $\mathbf{v} \mapsto [\mathbf{v}]_B$ is linear, one-to-one, and onto $\mathbb{R}^n$.

**Forward.** Suppose the $\mathbf{v}_i$ span $\mathbb{R}^n$ and let $\mathbf{x} \in \mathbb{R}^n$. Then $\mathbf{x} = [\mathbf{v}]_B$ for some $\mathbf{v}$, and $\mathbf{v} = c_1\mathbf{v}_1 + \cdots + c_k\mathbf{v}_k$. Hence
$$\mathbf{x} = [\mathbf{v}]_B = c_1[\mathbf{v}_1]_B + \cdots + c_k[\mathbf{v}_k]_B.$$

**Converse.** Suppose the coordinate vectors span $\mathbb{R}^n$ and let $\mathbf{v} \in \mathbb{R}^n$. Then $[\mathbf{v}]_B = c_1[\mathbf{v}_1]_B + \cdots + c_k[\mathbf{v}_k]_B = [c_1\mathbf{v}_1 + \cdots + c_k\mathbf{v}_k]_B$. Since coordinate vectors are unique, $\mathbf{v} = c_1\mathbf{v}_1 + \cdots + c_k\mathbf{v}_k$.
