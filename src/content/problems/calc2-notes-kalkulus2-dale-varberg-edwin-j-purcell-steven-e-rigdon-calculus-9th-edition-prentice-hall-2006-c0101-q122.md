---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q122
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.1"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps21
question_number: 22
question_label: '22'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q122.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 107 / book p. 98)"
has_diagram: false
---

## Problem

A city is hit by an Asian flu epidemic. Officials estimate that $t$ days after the beginning of the epidemic the number of persons sick with the flu is given by $p(t) = 120t^2 - 2t^3$, when $0 \le t \le 40$. At what rate is the flu spreading at time $t = 10$; $t = 20$; $t = 40$?

## Hint

Differentiate $p(t)$ from the limit definition, then substitute the three times.

## Solution

The rate at which the flu spreads is the derivative of $p(t) = 120t^2 - 2t^3$:
$$\lim_{h \to 0} \frac{p(t + h) - p(t)}{h} = \lim_{h \to 0} \left(240t - 6t^2 + 120h - 6th - 2h^2\right) = 240t - 6t^2$$
persons per day.

At $t = 10$: $2400 - 600 = 1800$.
At $t = 20$: $4800 - 2400 = 2400$.
At $t = 40$: $9600 - 9600 = 0$.
