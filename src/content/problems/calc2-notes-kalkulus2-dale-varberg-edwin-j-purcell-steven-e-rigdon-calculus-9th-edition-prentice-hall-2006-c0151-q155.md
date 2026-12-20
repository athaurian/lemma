---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q155
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Review and Preview Problems (Chapter 2)
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-rp2
question_number: 19
question_label: '19'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q155.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 159 / book p. 150)
has_diagram: false
---

## Problem

Andy wants to cross a river that is 1 kilometer wide and get to a point 4 kilometers downstream. (See Figure 2.) He can swim at 4 kilometers per hour and run 10 kilometers per hour. Assuming that he begins by swimming and that he swims toward a point $x$ kilometers downstream from his initial starting point $A$, how long will it take him to reach his destination $D$?

## Hint

The swimming leg is the hypotenuse of a right triangle with legs $1$ and $x$; the running leg is the remaining $4-x$ kilometers along the bank.

## Solution

Andy swims from $A$ to a point $x$ km downstream on the opposite bank. That swim covers

$$\sqrt{1 + x^2} \text{ km at } 4 \text{ km/h},$$

and he then runs the remaining $(4-x)$ km at $10$ km/h. The total time is

$$T(x) = \frac{\sqrt{1+x^2}}{4} + \frac{4-x}{10}, \qquad 0 \le x \le 4.$$

$$\boxed{T(x) = \frac{\sqrt{1+x^2}}{4} + \frac{4-x}{10},\quad 0 \le x \le 4}$$
