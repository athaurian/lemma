---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q307
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.4
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps34
question_number: 11
question_label: '11'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q307.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 183 / book p. 174)
has_diagram: false
---

## Problem

The farmer of Problem 10 decides to make three identical pens with his 80 feet of fence, as shown in Figure 19. What dimensions for the total enclosure make the area of the pens as large as possible?

## Hint

The enclosure is a rectangle against the barn with two internal dividers, so four segments of length $y$ plus one front of length $x$ use the fence.

## Solution

Let $x$ be the front side of the enclosure, parallel to the barn, and $y$ the depth. Figure 19 shows three pens in a row against the barn, so the fence forms the front ($x$), the two outer sides, and two internal dividers, all of length $y$:

$$x + 4y = 80 \implies x = 80 - 4y, \qquad 0 \le y \le 20.$$

The total area is

$$A(y) = xy = (80 - 4y)y = 80y - 4y^{2}.$$

$$A'(y) = 80 - 8y = 0 \implies y = 10, \qquad x = 40.$$

Since $A''(y) = -8 < 0$, this is a maximum, and

$$A = 40 \cdot 10 = \boxed{400\ \text{ft}^{2}}.$$

The enclosure should be $40$ feet along the barn by $10$ feet deep, so each pen is $\frac{40}{3}$ feet wide by $10$ feet deep.
