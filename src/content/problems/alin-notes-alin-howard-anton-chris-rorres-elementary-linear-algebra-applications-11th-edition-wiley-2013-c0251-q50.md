---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q50"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.8 (Rank, Nullity, and the Fundamental Matrix Spaces)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 50
question_label: "4.8 Exercise 19"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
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

(a) If $A$ is a $3 \times 5$ matrix, then the number of leading 1's in the reduced row echelon form of $A$ is at most \_\_\_\_\_\_. Why?

(b) If $A$ is a $3 \times 5$ matrix, then the number of parameters in the general solution of $A\mathbf{x} = \mathbf{0}$ is at most \_\_\_\_\_\_. Why?

(c) If $A$ is a $5 \times 3$ matrix, then the number of leading 1's in the reduced row echelon form of $A$ is at most \_\_\_\_\_\_. Why?

(d) If $A$ is a $5 \times 3$ matrix, then the number of parameters in the general solution of $A\mathbf{x} = \mathbf{0}$ is at most \_\_\_\_\_\_. Why?

## Hint

The number of leading 1's equals the rank, and the number of parameters equals $n - \operatorname{rank}$.

## Solution

**(a)** $3$. Each leading 1 sits in a different row of the $3 \times 5$ matrix, so there are at most 3.

**(b)** $5$. The number of parameters is $5 - \operatorname{rank}(A) \le 5$.

**(c)** $3$. Each leading 1 sits in a different column of the $5 \times 3$ matrix, so there are at most 3.

**(d)** $3$. The number of parameters is $3 - \operatorname{rank}(A) \le 3$.
