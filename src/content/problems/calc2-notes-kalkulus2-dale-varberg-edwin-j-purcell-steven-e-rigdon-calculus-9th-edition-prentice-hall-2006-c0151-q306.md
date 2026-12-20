---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q306
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.4
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps34
question_number: 10
question_label: '10'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q306.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 183 / book p. 174)
has_diagram: false
---

## Problem

A farmer has 80 feet of fence with which he plans to enclose a rectangular pen along one side of his 100-foot barn, as shown in Figure 18 (the side along the barn needs no fence). What are the dimensions of the pen that has maximum area?

## Hint

If $x$ is the depth of the pen and $y$ the side along the barn, then $2x + y = 80$.

## Solution

Let $x$ be the length of each side perpendicular to the barn and $y$ the side parallel to the barn (Figure 18). Only three sides are fenced:

$$2x + y = 80 \implies y = 80 - 2x, \qquad 0 \le x \le 40.$$

The area is

$$A(x) = xy = x(80 - 2x) = 80x - 2x^{2}.$$

Then $A'(x) = 80 - 4x = 0$ gives $x = 20$, and $A''(x) = -4 < 0$ confirms a maximum. Thus $y = 40$ and

$$A = 20 \cdot 40 = \boxed{800\ \text{ft}^{2}}.$$

The pen should be $40$ feet along the barn by $20$ feet deep.
