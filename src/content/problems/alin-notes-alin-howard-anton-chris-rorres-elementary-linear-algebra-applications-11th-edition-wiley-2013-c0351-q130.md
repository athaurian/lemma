---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q130"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.2, Exercise Set 6.2"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es62"
question_number: 20
question_label: "20"
language: "en"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q130.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 375 / book p. 361)"
rubric_files: []
has_diagram: false
---

## Problem

Let $M_{22}$ have the standard inner product. Determine whether the matrix $A$ is in the subspace spanned by the matrices $U$ and $V$.
$$A = \begin{bmatrix} -1 & 1 \\ 0 & 2 \end{bmatrix}, \quad U = \begin{bmatrix} 1 & -1 \\ 3 & 0 \end{bmatrix}, \quad V = \begin{bmatrix} 4 & 0 \\ 9 & 2 \end{bmatrix}$$

## Hint

The matrix $A$ is in the span if $A = c_1U + c_2V$ has a solution. Compare corresponding entries and check whether the four equations are consistent.

## Solution

Comparing entries of $c_1U + c_2V = A$ gives the system
$$c_1 + 4c_2 = -1, \qquad -c_1 = 1, \qquad 3c_1 + 9c_2 = 0, \qquad 2c_2 = 2.$$
The second equation gives $c_1 = -1$ and the fourth gives $c_2 = 1$. Substituting into the first equation yields
$$-1 + 4(1) = 3 \neq -1,$$
and the third equation gives $3(-1) + 9(1) = 6 \neq 0$. The system is inconsistent, so $A$ is not in the subspace spanned by $U$ and $V$.
