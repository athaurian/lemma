---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q43"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.3 (Properties of Determinants; Cramer's Rule)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es23"
question_number: 43
question_label: "T3"
language: "en"
topics:
  - "determinants"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q43.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 158 / book p. 144)"
rubric_files: []
has_diagram: false
---

## Problem

T3. The French mathematician Jacques Hadamard (1865-1963) proved that if $A$ is an $n \times n$ matrix each of whose entries satisfies the condition $|a_{ij}| \leq M$, then

$$|\det(A)| \leq \sqrt{n}^{n}M^{n}$$

(Hadamard's inequality). For the following matrix $A$, use this result to find an interval of possible values for $\det(A)$, and then use your technology utility to show that the value of $\det(A)$ falls within this interval.

$$A = \begin{bmatrix} 0.3 & -2.4 & -1.7 & 2.5 \\ 0.2 & -0.3 & -1.2 & 1.4 \\ 2.5 & 2.3 & 0.0 & 1.8 \\ 1.7 & 1.0 & -2.1 & 2.3 \end{bmatrix}$$

## Hint

Read off $M$ as the largest absolute entry of $A$, and use $n = 4$.

## Solution

The largest absolute entry is $M = 2.5$ and $n = 4$, so Hadamard's inequality gives

$$|\det(A)| \leq (\sqrt{4})^{4}(2.5)^{4} = 4^{2} \cdot 39.0625 = 625.$$

Thus $-625 \leq \det(A) \leq 625$. Computing the determinant exactly (all entries are multiples of $0.1$) gives

$$\det(A) = -\frac{6271}{1000} = -6.271,$$

which indeed lies inside the interval.
