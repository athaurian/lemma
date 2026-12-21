---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q66"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.8 (Rank, Nullity, and the Fundamental Matrix Spaces)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 66
question_label: "4.8 Exercise T1"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q66.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 272 / book p. 258)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

It can be proved that a nonzero matrix $A$ has rank $k$ if and only if some $k \times k$ submatrix has a nonzero determinant and all square submatrices of larger size have determinant zero. Use this fact to find the rank of

$$A = \begin{bmatrix} 3 & -1 & 3 & 2 & 5 \\ 5 & -3 & 2 & 3 & 4 \\ 1 & -3 & -5 & 0 & -7 \\ 7 & -5 & 1 & 4 & 1 \end{bmatrix}$$

Check your result by computing the rank of $A$ in a different way.

## Hint

Compute the $4 \times 4$ determinants first. If they all vanish, look for a nonzero $3 \times 3$ determinant.

## Solution

Every $4 \times 4$ submatrix has determinant zero, so the rank is at most 3. The submatrix formed by rows 1, 2, 4 and columns 1, 2, 5 has

$\begin{vmatrix} 3 & -1 & 5 \\ 5 & -3 & 4 \\ 7 & -5 & 1 \end{vmatrix} = 8 \neq 0,$

so the rank is exactly 3. As a check, row reduction gives

$$A \longrightarrow \begin{bmatrix} 1 & 0 & 7/4 & 3/4 & 0 \\ 0 & 1 & 9/4 & 1/4 & 0 \\ 0 & 0 & 0 & 0 & 1 \\ 0 & 0 & 0 & 0 & 0 \end{bmatrix},$$

which also shows $\operatorname{rank}(A) = 3$.
