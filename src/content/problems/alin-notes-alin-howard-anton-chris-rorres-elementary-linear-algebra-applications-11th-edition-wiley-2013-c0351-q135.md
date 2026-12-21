---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q135"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.2, Exercise Set 6.2"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es62"
question_number: 25
question_label: "25"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q135.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 376 / book p. 362)"
rubric_files: []
has_diagram: false
---

## Problem

Let $R^4$ have the Euclidean inner product, and let $u = (-1, 1, 0, 2)$. Determine whether the vector $u$ is orthogonal to the subspace spanned by the vectors $w_1 = (1, -1, 3, 0)$ and $w_2 = (4, 0, 9, 2)$.

## Hint

A vector is orthogonal to a subspace exactly when it is orthogonal to every vector in a spanning set. Test $u$ against $w_1$ and $w_2$.

## Solution

Compute
$$u\cdot w_1 = (-1)(1) + 1(-1) + 0\cdot 3 + 2\cdot 0 = -2 \neq 0.$$
Since $w_1$ lies in the subspace but $u$ is not orthogonal to $w_1$, the vector $u$ is not orthogonal to the subspace. (Also $u\cdot w_2 = -4 + 0 + 0 + 4 = 0$, so $u$ is orthogonal to $w_2$ but not to the whole subspace.)
