---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q150"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 2.2 (Evaluating Determinants by Row Reduction)"
paper_slug: "alin-anton-11e-es22"
question_number: 24
question_label: "24"
language: "en"
topics:
  - "determinants"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 131)"
rubric_files: []
has_diagram: false
---

## Problem

Verify the formulas in parts (a) and (b) and then make a conjecture about a general result of which these results are special cases.

(a)
$$\det\begin{bmatrix} 0 & 0 & a_{13} \\ 0 & a_{22} & a_{23} \\ a_{31} & a_{32} & a_{33} \end{bmatrix} = -a_{13}a_{22}a_{31}$$

(b)
$$\det\begin{bmatrix} 0 & 0 & 0 & a_{14} \\ 0 & 0 & a_{23} & a_{24} \\ 0 & a_{32} & a_{33} & a_{34} \\ a_{41} & a_{42} & a_{43} & a_{44} \end{bmatrix} = a_{14}a_{23}a_{32}a_{41}$$

## Hint

Expand along the first row, noting that only the entry in the last column of that row is nonzero, and keep track of the cofactor signs.

## Solution

(a) Expand along row 1. Only $a_{13}$ is nonzero and its cofactor sign is $(-1)^{1+3} = +1$:
$$\det = a_{13}\begin{vmatrix} 0 & a_{22} \\ a_{31} & a_{32} \end{vmatrix} = a_{13}(0 - a_{22}a_{31}) = -a_{13}a_{22}a_{31}.$$

(b) Expand along row 1. Only $a_{14}$ is nonzero and its cofactor sign is $(-1)^{1+4} = -1$:
$$\det = -a_{14}\begin{vmatrix} 0 & 0 & a_{23} \\ 0 & a_{32} & a_{33} \\ a_{41} & a_{42} & a_{43} \end{vmatrix}.$$
Expand the $3 \times 3$ minor along its first row. Only $a_{23}$ is nonzero and its sign inside the minor is $(-1)^{1+3} = +1$:
$$\begin{vmatrix} 0 & 0 & a_{23} \\ 0 & a_{32} & a_{33} \\ a_{41} & a_{42} & a_{43} \end{vmatrix} = a_{23}\begin{vmatrix} 0 & a_{32} \\ a_{41} & a_{42} \end{vmatrix} = a_{23}(0 - a_{32}a_{41}) = -a_{23}a_{32}a_{41}.$$
Therefore $\det = -a_{14}(-a_{23}a_{32}a_{41}) = a_{14}a_{23}a_{32}a_{41}$.

Conjecture: if $A$ is an $n \times n$ matrix whose entries above the anti-diagonal are all zero, that is $a_{ij} = 0$ whenever $i + j < n + 1$, then
$$\det(A) = (-1)^{n(n-1)/2}\,a_{1n}a_{2,n-1}\cdots a_{n1}.$$
For $n = 3$ the sign is $(-1)^3 = -1$ and for $n = 4$ it is $(-1)^6 = +1$, which are exactly the two verified cases.
