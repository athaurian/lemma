---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q74"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.3 (Linear Independence)"
paper_slug: "alin-anton-11e-es43"
question_number: 74
question_label: "2"
language: "en"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q74.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 210)"
rubric_files: []
has_diagram: false
---

## Problem

In each part, determine whether the vectors are linearly independent or are linearly dependent in $\mathbb{R}^3$.

(a) $(-3, 0, 4)$, $(5, -1, 2)$, $(1, 1, 3)$

(b) $(-2, 0, 1)$, $(3, 2, 5)$, $(6, -1, 1)$, $(7, 0, -2)$

## Hint

For three vectors in $\mathbb{R}^3$ compute a determinant. For four vectors, remember Theorem 4.3.3.

## Solution

(a) The determinant with these vectors as rows is
$$\begin{vmatrix} -3 & 0 & 4 \\ 5 & -1 & 2 \\ 1 & 1 & 3 \end{vmatrix} = 39 \neq 0,$$
so the vectors are linearly independent.

(b) These are four vectors in $\mathbb{R}^3$. Since $4 > 3$, they are linearly dependent by Theorem 4.3.3.
