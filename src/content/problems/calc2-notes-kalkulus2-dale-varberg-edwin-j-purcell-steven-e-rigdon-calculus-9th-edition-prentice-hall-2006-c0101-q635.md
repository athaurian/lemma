---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q635
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.6"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps26
question_number: 35
question_label: '35'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q635.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 138 / book p. 129)"
has_diagram: false
---

## Problem

A projectile is fired directly upward from the ground with an initial velocity of $v_0$ feet per second. Its height in $t$ seconds is given by $s = v_0t - 16t^2$ feet. What must its initial velocity be for the projectile to reach a maximum height of 1 mile?

## Hint

Find the maximum height as a function of $v_0$, then set it equal to $5280$ feet.

## Solution

$$v(t) = v_0 - 32t = 0 \quad\Rightarrow\quad t = \dfrac{v_0}{32}$$

The maximum height is

$$s\left(\dfrac{v_0}{32}\right) = \dfrac{v_0^2}{32} - 16\cdot\dfrac{v_0^2}{1024} = \dfrac{v_0^2}{32} - \dfrac{v_0^2}{64} = \dfrac{v_0^2}{64}$$

One mile is $5280$ feet, so

$$\dfrac{v_0^2}{64} = 5280 \quad\Rightarrow\quad v_0^2 = 337920 \quad\Rightarrow\quad v_0 = 32\sqrt{330} \approx 581.3$$

The initial velocity must be $32\sqrt{330} \approx 581$ feet per second.
