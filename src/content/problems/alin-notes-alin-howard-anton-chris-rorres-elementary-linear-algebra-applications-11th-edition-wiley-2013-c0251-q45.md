---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q45"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.8 (Rank, Nullity, and the Fundamental Matrix Spaces)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 45
question_label: "4.8 Exercise 14"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q45.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 271 / book p. 257)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Discuss how the rank of $A$ varies with $t$.

(a) $A = \begin{bmatrix} 1 & 1 & t \\ 1 & t & 1 \\ t & 1 & 1 \end{bmatrix}$

(b) $A = \begin{bmatrix} t & 3 & -1 \\ 3 & 6 & -2 \\ -1 & -3 & t \end{bmatrix}$

## Hint

The rank drops below 3 exactly where $\det(A) = 0$. Factor the determinant and examine each root.

## Solution

**(a)** $\det(A) = -(t - 1)^2(t + 2)$.

- If $t \neq 1$ and $t \neq -2$, then $\det(A) \neq 0$ and $\operatorname{rank}(A) = 3$.
- If $t = -2$, then $\det(A) = 0$ but the matrix still has a nonzero $2 \times 2$ minor, so $\operatorname{rank}(A) = 2$.
- If $t = 1$, all rows equal $(1, 1, 1)$, so $\operatorname{rank}(A) = 1$.

**(b)** $\det(A) = 3(t - 1)(2t - 3)$.

- If $t \neq 1$ and $t \neq \tfrac{3}{2}$, then $\operatorname{rank}(A) = 3$.
- If $t = 1$, the first row is $(1, 3, -1) = \tfrac{1}{2}(2, 6, -2)$, so rows 1 and 2 are dependent while row 3 is independent of them: $\operatorname{rank}(A) = 2$.
- If $t = \tfrac{3}{2}$, the first row is $\tfrac{1}{2}(3, 6, -2)$, the second row, so again $\operatorname{rank}(A) = 2$.
