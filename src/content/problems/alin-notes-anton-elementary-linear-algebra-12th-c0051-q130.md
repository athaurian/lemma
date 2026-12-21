---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q130"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.5, Exercise Set 1.5"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es15"
question_number: 29
question_label: "29"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 75)"
rubric_files: []
has_diagram: false
---

## Problem

29. Show that if
$$A=\begin{bmatrix}1&0&0\\0&1&0\\a&b&c\end{bmatrix}$$
is an elementary matrix, then at least one entry in the third row must be zero.

## Hint

An elementary matrix is the identity after a single row operation. Ask which operations can leave the first two rows equal to $e_1$ and $e_2$.

## Solution

$A$ is obtained from $I_3$ by one elementary row operation. Since the first two rows of $A$ are still $e_1$ and $e_2$, the operation cannot be a scaling or interchange involving rows 1 and 2, nor can it add a nonzero multiple of row 3 to them (that would change $e_1$ or $e_2$). So the operation acts on row 3 only. Interchanging row 3 with row 1 or 2 would move $e_1$ or $e_2$ out of the first two rows, which does not happen. The remaining possibilities are:

- multiply row 3 by $c$: the third row is $[0,0,c]$;
- add a multiple of row 1 to row 3: the third row is $[a,0,1]$;
- add a multiple of row 2 to row 3: the third row is $[0,b,1]$.

In every case at least one entry of the third row is zero.
