---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q028"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.9 (Rank, Nullity, and the Fundamental Matrix Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 28
question_label: "4.9 Exercise 28"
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

28. a. If $A$ is a $3 \times 5$ matrix, then the rank of $A$ is at most $\underline{\qquad}$. Why?

b. If $A$ is a $3 \times 5$ matrix, then the nullity of $A$ is at most $\underline{\qquad}$. Why?

c. If $A$ is a $3 \times 5$ matrix, then the rank of $A^T$ is at most $\underline{\qquad}$. Why?

d. If $A$ is a $3 \times 5$ matrix, then the nullity of $A^T$ is at most $\underline{\qquad}$. Why?

## Hint

The rank cannot exceed either dimension, the nullity is the number of columns minus the rank, and the left nullity is the number of rows minus the rank.

## Solution

**a.** $3$. The rank is the dimension of the column space, which lies in $\mathbb{R}^3$, so $\operatorname{rank}(A) \le \min(3, 5) = 3$.

**b.** $5$. By Formula (4), $\operatorname{nullity}(A) = 5 - \operatorname{rank}(A) \le 5$ (it is at least $2$).

**c.** $3$. $\operatorname{rank}(A^T) = \operatorname{rank}(A) \le 3$ (equivalently, $A^T$ is $5 \times 3$, so its rank is at most 3).

**d.** $3$. $A^T$ is $5 \times 3$, so $\operatorname{nullity}(A^T) = 3 - \operatorname{rank}(A^T) \le 3$ (it is at least $0$).
