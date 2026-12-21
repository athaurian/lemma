---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q153"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.8 (Row Space, Column Space, and Null Space)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 153
question_label: "4.8 Exercise 34"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 289 / book p. 275)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Suppose that $A$ and $B$ are $n \times n$ matrices and $A$ is invertible. Invent and prove a theorem that describes how the row spaces of $AB$ and $B$ are related.

## Hint

$A$ is a product of elementary matrices, and elementary row operations do not change the row space.

## Solution

**Theorem.** If $A$ and $B$ are $n \times n$ matrices and $A$ is invertible, then the row space of $AB$ equals the row space of $B$.

**Proof.** An invertible matrix is a product of elementary matrices, $A = E_k \cdots E_1$. Multiplying $B$ on the left by an elementary matrix performs an elementary row operation on $B$, and by Theorem 4.8.3(a) elementary row operations do not change the row space. Hence
$$\operatorname{row}(AB) = \operatorname{row}(E_k \cdots E_1 B) = \operatorname{row}(B).$$
Equivalently, $AB$ and $B$ are row equivalent, and row equivalent matrices have the same row space.
