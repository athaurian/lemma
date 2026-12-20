---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q124
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Chapter 2 Review: Sample Test Problems'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ch2-sample
question_number: 38
question_label: '38'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q124.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 158 / book p. 149)
has_diagram: false
---

## Problem

An object is projected directly upward from the ground with an initial velocity of 128 feet per second. Its height $s$ at the end of $t$ seconds is $s=128t-16t^2$ feet.

(a) When does it reach its maximum height and what is this height?
(b) When does it hit the ground and with what velocity?

## Hint

Velocity is $v=s'=128-32t$. Maximum height occurs when $v=0$, and the object is on the ground when $s=0$.

## Solution

The velocity is

$$v(t)=s'(t)=128-32t .$$

**(a)** Maximum height occurs when $v=0$: $128-32t=0$, so $t=4$ seconds. The height there is

$$s(4)=128(4)-16(4)^2=512-256=256\ \text{feet}.$$

**(b)** The object is on the ground when $s=0$:

$$128t-16t^2=16t(8-t)=0,$$

so $t=0$ (start) or $t=8$ seconds. The velocity at $t=8$ is

$$v(8)=128-32(8)=-128\ \text{feet per second},$$

that is, it hits the ground at $128$ ft/s downward.

$$\boxed{\text{(a) } t=4\ \text{s, height } 256\ \text{ft} \qquad \text{(b) } t=8\ \text{s, velocity } -128\ \text{ft/s}}$$
