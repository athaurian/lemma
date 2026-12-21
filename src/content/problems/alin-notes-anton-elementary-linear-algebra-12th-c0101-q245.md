---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q245"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.2 (Evaluating Determinants by Row Reduction)"
paper_slug: "alin-anton-12e-es22"
question_number: 24
question_label: "24"
language: "en"
topics:
  - "determinants"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 146)"
rubric_files: []
has_diagram: false
---

## Problem

Verify the formulas in parts (a) and (b) and then make a conjecture about a general result of which these results are special cases.

(a) $$\det\begin{bmatrix} 0 & 0 & a_{13} \\ 0 & a_{22} & a_{23} \\ a_{31} & a_{32} & a_{33} \end{bmatrix} = -a_{13}a_{22}a_{31}$$

(b) $$\det\begin{bmatrix} 0 & 0 & 0 & a_{14} \\ 0 & 0 & a_{23} & a_{24} \\ 0 & a_{32} & a_{33} & a_{34} \\ a_{41} & a_{42} & a_{43} & a_{44} \end{bmatrix} = a_{14}a_{23}a_{32}a_{41}$$

## Hint

Expand along row 1, where only the entry in the last column is nonzero, and track the cofactor signs.

## Solution

(a) Expand along row 1. The only nonzero entry is $a_{13}$, with cofactor sign $(-1)^{1+3} = +1$:

$$\det = a_{13}\begin{vmatrix} 0 & a_{22} \\ a_{31} & a_{32} \end{vmatrix} = a_{13}(0 - a_{22}a_{31}) = -a_{13}a_{22}a_{31}.$$

(b) Expand along row 1. The only nonzero entry is $a_{14}$, with cofactor sign $(-1)^{1+4} = -1$:

$$\det = -a_{14}\begin{vmatrix} 0 & 0 & a_{23} \\ 0 & a_{32} & a_{33} \\ a_{41} & a_{42} & a_{43} \end{vmatrix}.$$

Expand the $3 \times 3$ minor along its first row. The only nonzero entry is $a_{23}$, with sign $(-1)^{1+3} = +1$ inside the minor:

$$\begin{vmatrix} 0 & 0 & a_{23} \\ 0 & a_{32} & a_{33} \\ a_{41} & a_{42} & a_{43} \end{vmatrix} = a_{23}\begin{vmatrix} 0 & a_{32} \\ a_{41} & a_{42} \end{vmatrix} = a_{23}(0 - a_{32}a_{41}) = -a_{23}a_{32}a_{41}.$$

Therefore $\det = -a_{14}(-a_{23}a_{32}a_{41}) = a_{14}a_{23}a_{32}a_{41}$.

Conjecture: if $A$ is an $n \times n$ matrix whose entries on and above the anti-diagonal are zero, that is $a_{ij} = 0$ whenever $i + j \le n$, then

$$\det(A) = (-1)^{n(n-1)/2}\,a_{1n}a_{2,n-1}\cdots a_{n1}.$$

For $n = 3$ the sign is $(-1)^{3} = -1$ and for $n = 4$ it is $(-1)^{6} = +1$, which are exactly the two cases verified above. The reason is that the only nonzero term in the cofactor expansion must take the entry $a_{1n}$ from row 1, then $a_{2,n-1}$ from row 2, and so on, and the permutation $(n, n-1, \ldots, 2, 1)$ has $n(n-1)/2$ inversions.
