---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q137"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.2, Exercise Set 6.2"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es62"
question_number: 27
question_label: "27"
language: "en"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q137.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 376 / book p. 362)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 27–28, find a basis for the orthogonal complement of the subspace of $R^n$ spanned by the vectors.

27. $v_1 = (1, 4, 5, 2)$, $v_2 = (2, 1, 3, 0)$, $v_3 = (-1, 3, 2, 2)$

## Hint

The orthogonal complement of the span of the rows is the null space of the matrix with those rows. Find a basis for that null space.

## Solution

We need all $x$ with $v_1\cdot x = v_2\cdot x = v_3\cdot x = 0$. Row reduce the matrix with rows $v_1, v_2, v_3$:
$$\begin{bmatrix} 1 & 4 & 5 & 2 \\ 2 & 1 & 3 & 0 \\ -1 & 3 & 2 & 2 \end{bmatrix} \longrightarrow \begin{bmatrix} 1 & 4 & 5 & 2 \\ 0 & -7 & -7 & -4 \\ 0 & 7 & 7 & 4 \end{bmatrix} \longrightarrow \begin{bmatrix} 1 & 4 & 5 & 2 \\ 0 & 1 & 1 & 4/7 \end{bmatrix}.$$
The rank is $2$, so the null space has dimension $2$. From the reduced form, $x_2 + x_3 + \frac{4}{7}x_4 = 0$ and $x_1 + 4x_2 + 5x_3 + 2x_4 = 0$. Taking $x_3 = 1, x_4 = 0$ gives $x_2 = -1$ and $x_1 = -1$. Taking $x_3 = 0, x_4 = 7$ gives $x_2 = -4$ and $x_1 = -4 + 14 = 2$. A basis is therefore
$$\{(-1, -1, 1, 0), \quad (2, -4, 0, 7)\}.$$
