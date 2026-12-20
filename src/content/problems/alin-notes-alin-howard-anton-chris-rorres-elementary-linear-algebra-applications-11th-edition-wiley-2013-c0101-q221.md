---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q221"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 2.3 (Properties of Determinants; Cramer's Rule)"
paper_slug: "alin-anton-11e-es23"
question_number: 0
question_label: "T3"
language: "en"
topics:
  - "determinants"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 142)"
rubric_files: []
has_diagram: false
---
## Problem

The French mathematician Jacques Hadamard (1865–1963) proved that if $A$ is an $n \times n$ matrix each of whose entries satisfies the condition $|a_{ij}| \le M$, then
$$|\det(A)| \le (\sqrt{n})^{n} M^{n}$$
(Hadamard’s inequality). For the following matrix $A$, use this result to find an interval of possible values for $\det(A)$, and then use your technology utility to show that the value of $\det(A)$ falls within this interval.
$$A = \begin{bmatrix} 0.3 & -2.4 & -1.7 & 2.5 \\ 0.2 & -0.3 & -1.2 & 1.4 \\ 2.5 & 2.3 & 0.0 & 1.8 \\ 1.7 & 1.0 & -2.1 & 2.3 \end{bmatrix}$$

## Hint

Here $n = 4$ and $M$ is the largest absolute value among the entries. Evaluate $A$ numerically afterwards and compare with the bound.

## Solution

The matrix is $4 \times 4$, so $n = 4$, and the largest absolute entry is $M = 2.5$. Hadamard’s inequality gives
$$|\det(A)| \le (\sqrt{4})^{4} (2.5)^{4} = 16 \cdot 39.0625 = 625,$$
so $-625 \le \det(A) \le 625$.

Evaluating the determinant (for example by row reduction in double precision, or exactly with rational arithmetic) gives
$$\det(A) = -6.271,$$
which lies well inside the interval. Exactly, all entries are multiples of $0.1$, and $\det(10A)/10^{4} = -62710/10000 = -6.271$.

A sharper form of Hadamard’s inequality, $|\det(A)| \le \prod_{i=1}^{n} \lVert \text{row } i \rVert$, gives $|\det(A)| \le 3.8717 \cdot 1.8788 \cdot 3.8445 \cdot 3.6865 \approx 103.09$, which the computed value also satisfies.
