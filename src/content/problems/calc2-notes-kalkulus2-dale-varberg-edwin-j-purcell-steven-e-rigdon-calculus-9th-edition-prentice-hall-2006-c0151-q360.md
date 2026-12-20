---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q360
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.4
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps34
question_number: 64
question_label: '64'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q360.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 186 / book p. 177)
has_diagram: false
---

## Problem

A riverboat company offers a fraternal organization a Fourth of July excursion with the understanding that there will be at least 400 passengers. The price of each ticket will be 12.00 dollars, and the company agrees to discount the price by 0.20 dollars for each 10 passengers in excess of 400. Write an expression for the price function $p(x)$ and find the number $x_{1}$ of passengers that makes the total revenue a maximum.

## Hint

For $x \ge 400$ passengers, $p(x) = 12 - 0.2\cdot\frac{x - 400}{10}$.

## Solution

For $x \ge 400$ passengers,

$$p(x) = 12 - 0.20\,\frac{x - 400}{10} = 12 - 0.02(x - 400) = 20 - 0.02x.$$

The revenue is

$$R(x) = x\,p(x) = 20x - 0.02x^{2}.$$

$$R'(x) = 20 - 0.04x = 0 \implies x = 500,$$

and $R''(x) = -0.04 < 0$, so this is the maximum. Therefore

$$\boxed{p(x) = 20 - 0.02x, \qquad x_{1} = 500},$$

with maximum revenue $R(500) = 5000$ dollars.
