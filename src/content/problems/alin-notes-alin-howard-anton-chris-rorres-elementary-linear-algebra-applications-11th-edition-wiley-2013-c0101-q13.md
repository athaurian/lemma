---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q13"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 1.9 (Applications of Linear Systems)"
paper_slug: "alin-anton-11e-es19"
question_number: 13
question_label: "13"
language: "en"
topics:
  - "linear-systems"
difficulty: 1
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 109)"
rubric_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 747, Answers to Exercises)"
has_diagram: false
---
## Problem

Find the quadratic polynomial whose graph passes through the points $(1, 1)$, $(2, 2)$, and $(3, 5)$.

## Hint

Write $p(x) = ax^2 + bx + c$ and substitute the three points to get a linear system in $a$, $b$, $c$.

## Solution

Let $p(x) = ax^2 + bx + c$. Substituting the points gives

$$\begin{aligned} a + b + c &= 1 \\ 4a + 2b + c &= 2 \\ 9a + 3b + c &= 5 \end{aligned}$$

Subtracting the first equation from the second and the second from the third gives $3a + b = 1$ and $5a + b = 3$. Hence $2a = 2$, so $a = 1$, $b = -2$, and $c = 2$:

$$p(x) = x^2 - 2x + 2.$$

Check: $p(1) = 1$, $p(2) = 2$, $p(3) = 5$.

## Rubric Notes

Official answer key: $2 - 2x + x^2$.
