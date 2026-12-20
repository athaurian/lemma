---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q205"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 2.3 (Properties of Determinants; Cramer's Rule)"
paper_slug: "alin-anton-11e-es23"
question_number: 38
question_label: "38"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 142)"
rubric_files: []
has_diagram: false
---
## Problem

Let $Ax = b$ be a system of $n$ linear equations in $n$ unknowns with integer coefficients and integer constants. Prove that if $\det(A) = 1$, the solution $x$ has integer entries.

## Hint

Either apply Cramer's rule or write $x = A^{-1}b = \operatorname{adj}(A)b$ and examine the cofactors.

## Solution

Since $\det(A) = 1 \neq 0$, the system has the unique solution $x = A^{-1}b$, and
$$A^{-1} = \frac{1}{\det(A)}\operatorname{adj}(A) = \operatorname{adj}(A).$$
Each cofactor $C_{ij}$ of $A$ is the determinant of an $(n-1) \times (n-1)$ submatrix of $A$. That submatrix has integer entries, and a determinant is a sum of products of entries, so every $C_{ij}$ is an integer. Hence $\operatorname{adj}(A)$ is an integer matrix, and $x = \operatorname{adj}(A)b$ is a product of integer matrices, so every entry of $x$ is an integer.

Equivalently, by Cramer's rule $x_i = \det(A_i)/\det(A) = \det(A_i)$, where $A_i$ is $A$ with column $i$ replaced by $b$. Since $A_i$ has integer entries, $\det(A_i)$ is an integer.
