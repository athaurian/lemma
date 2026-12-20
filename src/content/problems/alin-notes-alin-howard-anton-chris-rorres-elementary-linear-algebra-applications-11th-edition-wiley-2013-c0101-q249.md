---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q249"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Chapter 2 Supplementary Exercises"
paper_slug: "alin-anton-11e-ch2sup"
question_number: 28
question_label: "28"
language: "en"
topics:
  - "determinants"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q249.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 143)"
rubric_files: []
has_diagram: false
---

## Problem

Let $A$ be a $3 \times 3$ matrix, each of whose entries is $1$ or $0$. What is the largest possible value for $\det(A)$?

## Hint

Subtract the first row from the other two, then bound a $2 \times 2$ determinant whose entries are $-1$, $0$ or $1$.

## Solution

The largest possible value is $2$.

For the bound, subtract row 1 from rows 2 and 3. This does not change the determinant, and the resulting matrix has the form

$$\begin{bmatrix} a_{11} & a_{12} & a_{13} \\ 0 & b_{11} & b_{12} \\ 0 & b_{21} & b_{22} \end{bmatrix},$$

where $a_{11} \in \{0,1\}$ and each $b_{ij}$ is a difference of two entries from $\{0,1\}$, hence lies in $\{-1,0,1\}$. Expanding along the first column,

$$\det(A) = a_{11}(b_{11}b_{22} - b_{12}b_{21}),$$

so

$$|\det(A)| \le |b_{11}b_{22}| + |b_{12}b_{21}| \le 1 + 1 = 2.$$

The bound is attained, for example by

$$A = \begin{bmatrix} 1 & 0 & 1 \\ 1 & 1 & 0 \\ 0 & 1 & 1 \end{bmatrix}, \qquad \det(A) = 1(1 - 0) - 0 + 1(1 - 0) = 2.$$
