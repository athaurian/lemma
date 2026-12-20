---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q125
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Chapter 2 Review: Sample Test Problems'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ch2-sample
question_number: 39
question_label: '39'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q125.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 158 / book p. 149)
has_diagram: false
---

## Problem

An object moves on a horizontal coordinate line. Its directed distance $s$ from the origin at the end of $t$ seconds is $s=t^3-6t^2+9t$ feet.

(a) When is the object moving to the left?
(b) What is its acceleration when its velocity is zero?
(c) When is its acceleration positive?

## Hint

$v=s'=3t^2-12t+9$ and $a=v'=6t-12$. Moving left means $v<0$. Factor $v$ to find its sign intervals.

## Solution

Velocity and acceleration:

$$v(t)=3t^2-12t+9=3(t-1)(t-3),\qquad a(t)=6t-12=6(t-2).$$

**(a)** The object moves to the left when $v<0$. The factor $3(t-1)(t-3)$ is negative between the roots, that is for

$$1<t<3 .$$

**(b)** $v=0$ at $t=1$ and $t=3$. There,

$$a(1)=6(1-2)=-6,\qquad a(3)=6(3-2)=6 .$$

**(c)** $a(t)=6(t-2)>0$ exactly when

$$t>2 .$$

$$\boxed{\text{(a) } 1<t<3 \qquad \text{(b) } a=-6\ \text{at } t=1,\ a=6\ \text{at } t=3 \qquad \text{(c) } t>2}$$
