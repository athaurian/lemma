---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q138"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.2, Exercise Set 6.2"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es62"
question_number: 28
question_label: "28"
language: "en"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q138.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 376 / book p. 362)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 27–28, find a basis for the orthogonal complement of the subspace of $R^n$ spanned by the vectors.

28. $v_1 = (1, 4, 5, 6, 9)$, $v_2 = (3, -2, 1, 4, -1)$, $v_3 = (-1, 0, -1, -2, -1)$, $v_4 = (2, 3, 5, 7, 8)$

## Hint

Find the null space of the $4\times 5$ matrix with these vectors as rows.

## Solution

We need all $x$ in $R^5$ orthogonal to $v_1, v_2, v_3, v_4$. Row reducing the matrix with these rows shows that it has rank $2$, so the null space has dimension $5 - 2 = 3$. Solving the reduced system gives the free variables $x_3, x_4, x_5$ and
$$x_1 = -x_3 - 2x_4 - x_5, \qquad x_2 = -x_3 - x_4 - 2x_5.$$
Taking each free variable equal to $1$ in turn, a basis is
$$\{(-1, -1, 1, 0, 0), \quad (-2, -1, 0, 1, 0), \quad (-1, -2, 0, 0, 1)\}.$$
