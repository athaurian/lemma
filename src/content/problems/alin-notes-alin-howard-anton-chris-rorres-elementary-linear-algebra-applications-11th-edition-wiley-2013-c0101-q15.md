---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q15"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 1.9 (Applications of Linear Systems)"
paper_slug: "alin-anton-11e-es19"
question_number: 15
question_label: "15"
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

Find the cubic polynomial whose graph passes through the points $(-1, -1)$, $(0, 1)$, $(1, 3)$, and $(4, -1)$.

## Hint

Write $p(x) = ax^3 + bx^2 + cx + d$ and use $p(0) = 1$ to get $d$ at once.

## Solution

Let $p(x) = ax^3 + bx^2 + cx + d$. From $p(0) = 1$ we get $d = 1$. The remaining points give

$$\begin{aligned} -a + b - c + 1 &= -1 \\ a + b + c + 1 &= 3 \\ 64a + 16b + 4c + 1 &= -1 \end{aligned}$$

Adding the first two equations gives $2b + 2 = 2$, so $b = 0$. Then $a + c = 2$, and the third equation becomes $64a + 4c = -2$. Substituting $c = 2 - a$ gives $60a = -10$, so $a = -1/6$ and $c = 13/6$:

$$p(x) = -\frac{1}{6}x^3 + \frac{13}{6}x + 1.$$

## Rubric Notes

Official answer key: $1 + \frac{13}{6}x - \frac{1}{6}x^3$.
