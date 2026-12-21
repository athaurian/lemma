---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q164"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.2, Exercise Set 6.2"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es62"
question_number: 54
question_label: "T1"
language: "en"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q164.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 377 / book p. 363)"
rubric_files: []
has_diagram: false
---

## Problem

Working with Technology

T1. (a) We know that the row space and null space of a matrix are orthogonal complements relative to the Euclidean inner product. Confirm this fact for the matrix
$$A = \begin{bmatrix} 2 & -1 & 3 & 5 \\ 4 & -3 & 1 & 3 \\ 3 & -2 & 3 & 4 \\ 4 & -1 & 15 & 17 \\ 7 & -6 & -7 & 0 \end{bmatrix}$$

(b) Find a basis for the orthogonal complement of the column space of $A$.

## Hint

For (a), find a basis of the null space and a basis of the row space, check that they are orthogonal, and compare dimensions. For (b), the orthogonal complement of the column space is the left null space, that is, the null space of $A^{T}$.

## Solution

(a) Row reducing $A$ gives $\operatorname{rank}(A) = 3$, and the null space is spanned by
$$n = (-6, -7, 0, 1).$$
A basis for the row space is given by the nonzero rows obtained during the reduction, for example
$$(2, -1, 3, 5), \qquad (0, -2, -10, -14), \qquad (0, 0, -4, 0).$$
Every row of $A$ has dot product zero with $n$: for the five rows of $A$ the products are $0, 0, 0, 0, 0$. Hence the row space is contained in the orthogonal complement of the null space. Since
$$\dim(\text{row space}) + \dim(\text{null space}) = 3 + 1 = 4,$$
which is the dimension of the ambient space $R^4$, the row space and the null space are indeed orthogonal complements.

(b) The orthogonal complement of the column space of $A$ is the null space of $A^{T}$. Solving $A^{T}y = 0$ gives the basis
$$\{(-2, 3, -4, 1, 0), \quad (-1, -5, 5, 0, 1)\}.$$
These vectors have dimension $5 - 3 = 2$, matching the rank-nullity count for $A^{T}$.
