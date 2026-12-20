---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q741
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.7"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps27
question_number: 41
question_label: '41'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: self-derived
verification_script: null
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 143 / book p. 134)"
has_diagram: false
---

## Problem

41. Show that the normal line to $x^3 + y^3 = 3xy$ at $\left(\frac{3}{2}, \frac{3}{2}\right)$ passes through the origin.

## Hint

Find the tangent slope implicitly, take its negative reciprocal, and write the normal line through the given point.

## Solution

First check that the point is on the curve:

$$\left(\frac{3}{2}\right)^3 + \left(\frac{3}{2}\right)^3 = \frac{27}{8} + \frac{27}{8} = \frac{27}{4} = 3 \cdot \frac{9}{4} = 3 \cdot \frac{3}{2}\cdot\frac{3}{2}.$$

Differentiate implicitly:

$$3x^2 + 3y^2y' = 3y + 3xy' \iff y'\left(y^2 - x\right) = y - x^2 \iff y' = \frac{y - x^2}{y^2 - x}.$$

At $\left(\frac{3}{2}, \frac{3}{2}\right)$:

$$y' = \frac{\frac{3}{2} - \frac{9}{4}}{\frac{9}{4} - \frac{3}{2}} = \frac{-\frac{3}{4}}{\frac{3}{4}} = -1.$$

So the tangent slope is $-1$ and the normal slope is $1$. The normal line through $\left(\frac{3}{2}, \frac{3}{2}\right)$ is

$$y - \frac{3}{2} = 1\left(x - \frac{3}{2}\right) \iff y = x.$$

This line passes through the origin $(0, 0)$.
