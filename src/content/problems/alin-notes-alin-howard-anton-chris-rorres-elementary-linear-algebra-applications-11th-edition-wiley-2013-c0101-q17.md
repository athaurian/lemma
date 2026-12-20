---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q17"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 1.9 (Applications of Linear Systems)"
paper_slug: "alin-anton-11e-es19"
question_number: 17
question_label: "17"
language: "en"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 109)"
rubric_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 747, Answers to Exercises)"
has_diagram: false
---
## Problem

(a) Find an equation that represents the family of all second-degree polynomials that pass through the points $(0, 1)$ and $(1, 2)$. [Hint: The equation will involve one arbitrary parameter that produces the members of the family when varied.]

(b) By hand, or with the help of a graphing utility, sketch four curves in the family.

## Hint

Write $p(x) = ax^2 + bx + c$. The two points determine $c$ and one relation between $a$ and $b$, leaving one parameter free.

## Solution

(a) Let $p(x) = ax^2 + bx + c$. The condition $p(0) = 1$ gives $c = 1$, and $p(1) = 2$ gives $a + b + 1 = 2$, so $b = 1 - a$. Writing the free parameter as $t = a$,

$$p(x) = 1 + (1 - t)x + t x^2.$$

Every member passes through $(0,1)$ and $(1,2)$.

(b) Four members are, for example,

- $t = -1$: $p(x) = 1 + 2x - x^2$
- $t = 0$: $p(x) = 1 + x$
- $t = 1$: $p(x) = 1 + x^2$
- $t = 2$: $p(x) = 1 - x + 2x^2$

For $t \ne 0$ each is a parabola through the two fixed points, opening upward when $t > 0$ and downward when $t < 0$, and the case $t = 0$ is the line through them.

## Rubric Notes

Official answer key: (a) $p_t(x) = 1 + (1 - t)x + tx^2$.
