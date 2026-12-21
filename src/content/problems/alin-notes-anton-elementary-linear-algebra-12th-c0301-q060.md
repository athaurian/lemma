---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q060"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 4 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 60
question_label: "Chapter 4 Supplementary Exercise 13"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 304 / book p. 290)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

a. Find a basis for the vector space of all $3 \times 3$ symmetric matrices.

b. Find a basis for the vector space of all $3 \times 3$ skew-symmetric matrices.

## Hint

A symmetric matrix is determined by its entries on and above the diagonal, and a skew-symmetric matrix by its entries above the diagonal.

## Solution

**a.** A general $3 \times 3$ symmetric matrix has the form
$$\begin{bmatrix} a & b & c \\ b & d & e \\ c & e & f \end{bmatrix} = aE_{11} + dE_{22} + fE_{33} + b(E_{12} + E_{21}) + c(E_{13} + E_{31}) + e(E_{23} + E_{32}),$$
where $E_{ij}$ is the matrix with a $1$ in position $(i, j)$ and $0$'s elsewhere. So
$$\{E_{11},\ E_{22},\ E_{33},\ E_{12} + E_{21},\ E_{13} + E_{31},\ E_{23} + E_{32}\}$$
spans the space, is linearly independent, and hence is a basis (6 matrices).

**b.** A general $3 \times 3$ skew-symmetric matrix has the form
$$\begin{bmatrix} 0 & a & b \\ -a & 0 & c \\ -b & -c & 0 \end{bmatrix} = a(E_{12} - E_{21}) + b(E_{13} - E_{31}) + c(E_{23} - E_{32}),$$
so
$$\{E_{12} - E_{21},\ E_{13} - E_{31},\ E_{23} - E_{32}\}$$
is a basis (3 matrices).
