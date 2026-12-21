---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q029"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.9 (Rank, Nullity, and the Fundamental Matrix Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 29
question_label: "4.9 Exercise 29"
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

29. a. If $A$ is a $3 \times 5$ matrix, then the number of leading 1's in the reduced row echelon form of $A$ is at most $\underline{\qquad}$. Why?

b. If $A$ is a $3 \times 5$ matrix, then the number of parameters in the general solution of $A\mathbf{x} = \mathbf{0}$ is at most $\underline{\qquad}$. Why?

c. If $A$ is a $5 \times 3$ matrix, then the number of leading 1's in the reduced row echelon form of $A$ is at most $\underline{\qquad}$. Why?

d. If $A$ is a $5 \times 3$ matrix, then the number of parameters in the general solution of $A\mathbf{x} = \mathbf{0}$ is at most $\underline{\qquad}$. Why?

## Hint

The number of leading 1's is the rank, which cannot exceed either dimension. The number of parameters is the nullity, which equals the number of columns minus the rank.

## Solution

**a.** $3$. The number of leading 1's equals $\operatorname{rank}(A)$, and $\operatorname{rank}(A) \le \min(3, 5) = 3$.

**b.** $5$. The number of parameters equals $\operatorname{nullity}(A) = 5 - \operatorname{rank}(A) \le 5$ (it is at least $2$).

**c.** $3$. The number of leading 1's equals $\operatorname{rank}(A) \le \min(5, 3) = 3$.

**d.** $3$. The number of parameters equals $\operatorname{nullity}(A) = 3 - \operatorname{rank}(A) \le 3$.
