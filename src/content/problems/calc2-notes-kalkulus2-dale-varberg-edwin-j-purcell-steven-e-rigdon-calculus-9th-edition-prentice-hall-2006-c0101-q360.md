---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q360
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.3"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps23
question_number: 60
question_label: '60'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q360.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 123 / book p. 114)"
has_diagram: false
---

## Problem

Let $P(a, b)$ be a point on the first quadrant portion of the curve $y = 1/x$ and let the tangent line at $P$ intersect the $x$-axis at $A$. Show that triangle $AOP$ is isosceles and determine its area.

## Hint

Here $b = 1/a$ with $a > 0$. Find the tangent line at $P$ and its $x$-intercept $A$, then compare the side lengths.

## Solution

Let $P = (a, b)$ with $a > 0$ and $b = 1/a$. The slope of the tangent at $P$ is $-1/a^2$, so the tangent line is

$$y - \frac{1}{a} = -\frac{1}{a^2}(x - a), \quad \text{that is,} \quad y = -\frac{x}{a^2} + \frac{2}{a}.$$

Setting $y = 0$ gives $x = 2a$, so $A = (2a, 0)$. Now

$$OA = 2a, \quad OP = \sqrt{a^2 + \frac{1}{a^2}}, \quad AP = \sqrt{(2a - a)^2 + \left(0 - \frac{1}{a}\right)^2} = \sqrt{a^2 + \frac{1}{a^2}}.$$

Since $OP = AP$, triangle $AOP$ is isosceles with apex at $P$. Its area, with base $OA$ and height $b = 1/a$, is

$$[AOP] = \frac{1}{2}(2a)\left(\frac{1}{a}\right) = 1.$$
