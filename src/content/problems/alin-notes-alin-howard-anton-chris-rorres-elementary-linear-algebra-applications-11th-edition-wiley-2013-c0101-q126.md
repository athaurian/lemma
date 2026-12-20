---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q126"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 2.1 (Determinants by Cofactor Expansion)"
paper_slug: "alin-anton-11e-es21"
question_number: 0
question_label: "T2"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q126.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 126)"
rubric_files: []
has_diagram: false
---

## Problem

T2. Let $A_n$ be the $n \times n$ matrix with 2's along the main diagonal, 1's along the diagonal lines immediately above and below the main diagonal, and zeros everywhere else. Make a conjecture about the relationship between $n$ and $\det(A_n)$.

## Hint

Compute $\det(A_n)$ for $n = 1, 2, 3, 4$ and look for a pattern, then prove it by induction.

## Solution

For $n = 1, 2, 3$ the matrices are
$$A_1 = \begin{bmatrix} 2 \end{bmatrix}, \quad A_2 = \begin{bmatrix} 2 & 1 \\ 1 & 2 \end{bmatrix}, \quad A_3 = \begin{bmatrix} 2 & 1 & 0 \\ 1 & 2 & 1 \\ 0 & 1 & 2 \end{bmatrix},$$
with determinants $2$, $3$ and $4$. The pattern suggests the conjecture
$$\det(A_n) = n + 1.$$

To justify it, expand $\det(A_n)$ along the first row. The first term is $2\det(A_{n-1})$. For the second term, delete row $1$ and column $2$: the remaining matrix has first column $(1, 0, \ldots, 0)^{T}$, and expanding along that column gives $\det(A_{n-2})$. With the sign $(-1)^{1+2} = -1$,
$$\det(A_n) = 2\det(A_{n-1}) - \det(A_{n-2}),$$
where $\det(A_0) = 1$ and $\det(A_1) = 2$. If $\det(A_{n-1}) = n$ and $\det(A_{n-2}) = n-1$, then
$$\det(A_n) = 2n - (n-1) = n+1,$$
so by induction $\det(A_n) = n+1$ for every $n \ge 1$.

Conjecture: $\det(A_n) = n + 1$.
