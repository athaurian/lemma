---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q49"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.8 (Rank, Nullity, and the Fundamental Matrix Spaces)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 49
question_label: "4.8 Exercise 18"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 271 / book p. 257)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

(a) If $A$ is a $3 \times 5$ matrix, then the rank of $A$ is at most \_\_\_\_\_\_. Why?

(b) If $A$ is a $3 \times 5$ matrix, then the nullity of $A$ is at most \_\_\_\_\_\_. Why?

(c) If $A$ is a $3 \times 5$ matrix, then the rank of $A^T$ is at most \_\_\_\_\_\_. Why?

(d) If $A$ is a $3 \times 5$ matrix, then the nullity of $A^T$ is at most \_\_\_\_\_\_. Why?

## Hint

Rank is bounded by both dimensions, $\operatorname{nullity}(A) = n - \operatorname{rank}(A)$, and $A^T$ is $5 \times 3$.

## Solution

**(a)** $3$. The rank is the dimension of the column space, which lies in $\mathbb{R}^3$, and also the dimension of the row space, which lies in $\mathbb{R}^5$. So $\operatorname{rank}(A) \le \min(3, 5) = 3$.

**(b)** $5$. $\operatorname{nullity}(A) = 5 - \operatorname{rank}(A) \le 5$.

**(c)** $3$. $A^T$ is $5 \times 3$ and $\operatorname{rank}(A^T) = \operatorname{rank}(A) \le 3$.

**(d)** $3$. $\operatorname{nullity}(A^T) = 3 - \operatorname{rank}(A^T) \le 3$.
