---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q326
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.4
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps34
question_number: 30
question_label: '30'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q326.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 184 / book p. 175)
has_diagram: false
---

## Problem

A closed box in the form of a rectangular parallelepiped with a square base is to have a given volume. If the material used in the bottom costs 20% more per square inch than the material in the sides, and the material in the top costs 50% more per square inch than that of the sides, find the most economical proportions for the box.

## Hint

With base $x$ by $x$ and height $y$, minimize $2.7x^{2} + 4xy$ subject to $x^{2}y = V$.

## Solution

Let the square base have side $x$ and the box have height $y$, with $V = x^{2}y$ fixed. Taking the cost per square inch of the sides as 1, the bottom costs 1.2 per square inch and the top 1.5. So

$$C = (1.2 + 1.5)x^{2} + 4xy = 2.7x^{2} + 4xy.$$

Substituting $y = \frac{V}{x^{2}}$,

$$C(x) = 2.7x^{2} + \frac{4V}{x}, \qquad C'(x) = 5.4x - \frac{4V}{x^{2}} = 0 \implies x^{3} = \frac{20V}{27}.$$

Since $C''(x) = 5.4 + \frac{8V}{x^{3}} > 0$, this is the minimum. Then

$$\frac{x}{y} = \frac{x^{3}}{V} = \frac{20}{27},$$

so the most economical box has

$$\boxed{\text{base side : height } = 20 : 27},$$

that is, the height is $\frac{27}{20}$ of the base side.
