---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q101"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.1 (Vectors in 2-Space, 3-Space, and n-Space)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es31"
question_number: 21
question_label: "21"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 171 / book p. -10)"
rubric_files: []
has_diagram: false
---

## Problem

21. Show that there do not exist scalars $c_1$, $c_2$, and $c_3$ such that

$$c_1(-2, 9, 6) + c_2(-3, 2, 1) + c_3(1, 7, 5) = (0, 5, 4).$$

## Hint

Equate components and look for a contradiction between two of the resulting equations.

## Solution

Equating components gives

$$-2c_1 - 3c_2 + c_3 = 0, \quad 9c_1 + 2c_2 + 7c_3 = 5, \quad 6c_1 + c_2 + 5c_3 = 4.$$

From the first equation $c_3 = 2c_1 + 3c_2$. Substituting into the second and third:

$$9c_1 + 2c_2 + 7(2c_1 + 3c_2) = 23(c_1 + c_2) = 5, \qquad 6c_1 + c_2 + 5(2c_1 + 3c_2) = 16(c_1 + c_2) = 4.$$

The first gives $c_1 + c_2 = \frac{5}{23}$ and the second gives $c_1 + c_2 = \frac{1}{4}$. These cannot both hold, so no such scalars exist.
