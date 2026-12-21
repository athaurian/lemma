---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q179"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.5 (Dimension)"
paper_slug: "alin-anton-11e-es45"
question_number: 179
question_label: "27"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 229)"
rubric_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. A24, Answers to Exercises)"
has_diagram: false
---

## Problem

In each part, let $S$ be the standard basis for $P_2$. Use the results proved in Exercises 22 and 23 to find a basis for the subspace of $P_2$ spanned by the given vectors.

(a) $-1 + x - 2x^2$, $3 + 3x + 6x^2$, $9$

(b) $1 + x$, $x^2$, $2 + 2x + 3x^2$

(c) $1 + x - 3x^2$, $2 + 2x - 6x^2$, $3 + 3x - 9x^2$

## Hint

With $S$ the standard basis the coordinate vectors are just the coefficient vectors. Find a basis of their span.

## Solution

(a) The coefficient vectors are $(-1, 1, -2)$, $(3, 3, 6)$, $(0, 0, 9)$. They are linearly independent (determinant $9(-3 - 6) = -54 \neq 0$), so a basis is $\{-1 + x - 2x^2, 3 + 3x + 6x^2, 9\}$.

(b) The coefficient vectors are $(1, 1, 0)$, $(0, 0, 1)$, $(2, 2, 3)$. Since $(2, 2, 3) = 2(1, 1, 0) + 3(0, 0, 1)$, a basis is $\{1 + x, x^2\}$.

(c) The vectors are $(1, 1, -3)$, $(2, 2, -6)$, $(3, 3, -9)$, all multiples of $(1, 1, -3)$, so a basis is $\{1 + x - 3x^2\}$.

## Rubric Notes

Official answer (Answers to Exercises, p. A24): 27. (a) $\{-1 + x - 2x^2, 3 + 3x + 6x^2, 9\}$ (the answer is not unique) (b) $\{1 + x, x^2\}$ (the answer is not unique) (c) $\{1 + x - 3x^2\}$ (the answer is not unique)
