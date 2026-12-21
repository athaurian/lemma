---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q039"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.9 (Rank, Nullity, and the Fundamental Matrix Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 39
question_label: "4.9 Exercise 39"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 302 / book p. 288)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

39. Prove: If $k \ne 0$, then $A$ and $kA$ have the same rank.

## Hint

Compare the row spaces. Multiplying every row by the same nonzero scalar does not change the span of the rows.

## Solution

Let $k \ne 0$. The rows of $kA$ are $k$ times the rows of $A$, so every row of $kA$ lies in the row space of $A$, and hence the row space of $kA$ is contained in the row space of $A$.

Conversely, each row of $A$ is $\frac{1}{k}$ times the corresponding row of $kA$, and $\frac{1}{k}$ is defined because $k \ne 0$. So the row space of $A$ is contained in the row space of $kA$.

The two row spaces are therefore equal, and
$$\operatorname{rank}(kA) = \dim(\text{row space of } kA) = \dim(\text{row space of } A) = \operatorname{rank}(A).$$
