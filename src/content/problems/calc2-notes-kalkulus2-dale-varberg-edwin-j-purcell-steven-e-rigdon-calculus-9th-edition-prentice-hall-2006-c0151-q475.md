---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q475
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.6
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps36
question_number: 53
question_label: '53'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: self-derived
verification_script: null
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 199 / book p. 190)
has_diagram: false
---

## Problem

A car is stationary at a toll booth. Twenty minutes later at a point 20 miles down the road the car is clocked at 60 miles per hour. Explain why the car must have exceeded 60 miles per hour at some time after leaving the toll booth, but before the car was clocked at 60 miles per hour.

## Hint

Now the average speed equals exactly 60 mph. If the speed never exceeded 60, the car - which starts at speed 0 - would have traveled strictly less than $60 \cdot \tfrac13$ miles.

## Solution

Twenty minutes is $\tfrac13$ hour. The average speed is
$$\frac{20}{1/3} = 60 \text{ mph},$$
exactly the final clocked speed.

Suppose, for contradiction, that $v(t) \le 60$ for all $t \in [0, \tfrac13]$. Since the car leaves the booth from rest, $v(0) = 0$, and by continuity $v(t) < 60$ on some initial interval. Hence the distance traveled,
$$s\left(\tfrac13\right) = \int_0^{1/3} v(t)\,dt < 60 \cdot \frac13 = 20,$$
contradicting the given $20$ miles. Therefore $v(t) > 60$ at some time.

(Equivalently: by the MVT there is $c$ with $v(c) = 60$; but since $v(0) = 0 < 60 = v(c)$, the speed must have risen from $0$ to $60$, and to average exactly $60$ while starting at $0$ it has to go above $60$ somewhere.)

$$\boxed{v(t) > 60 \text{ for some } t \in \left(0, \tfrac13\right)}$$
