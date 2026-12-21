---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0001-q66"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra 12th Edition - Section 1.2 Exercise Set"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0001-ex12"
question_number: 38
question_label: "38"
language: "en"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0001-q66.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 38)"
rubric_files: []
has_diagram: true
---

## Problem

Find the coefficients $a$, $b$, $c$, and $d$ so that the circle shown in the accompanying figure is given by the equation $ax^2 + ay^2 + bx + cy + d = 0$.

![Circle through (-2, 7), (-4, 5) and (4, -3)](/diagrams/alin-notes-anton-elementary-linear-algebra-12th-c0001-q66-fig1.svg)

## Hint

Substitute each labeled point into $ax^2 + ay^2 + bx + cy + d = 0$. There are three points and four unknowns, so the coefficients are determined only up to a common scale factor.

## Solution

For $(-2, 7)$: $53a - 2b + 7c + d = 0$.

For $(-4, 5)$: $41a - 4b + 5c + d = 0$.

For $(4, -3)$: $25a + 4b - 3c + d = 0$.

Subtracting the second equation from the first gives $12a + 2b + 2c = 0$, that is $6a + b + c = 0$. Subtracting the second from the third gives $-16a + 8b - 8c = 0$, that is $-2a + b - c = 0$. Adding these two relations: $4a + 2b = 0$, so $b = -2a$, and then $c = -6a - b = -4a$. Finally $d = -53a + 2b - 7c = -53a - 4a + 28a = -29a$.

With $a = 1$: $b = -2$, $c = -4$, $d = -29$, so the circle is
$$x^2 + y^2 - 2x - 4y - 29 = 0.$$
(Any nonzero multiple of $(1, -2, -4, -29)$ gives the same circle.)
