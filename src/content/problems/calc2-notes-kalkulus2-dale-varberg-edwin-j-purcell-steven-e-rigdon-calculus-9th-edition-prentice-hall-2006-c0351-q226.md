---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q226
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.6'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps66
question_number: 26
question_label: '26'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q226.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 368 / book p. 359)
has_diagram: false
---

## Problem

26. Mary bailed out of her plane at an altitude of 8000 feet, fell freely for 15 seconds, and then opened her parachute. Assume that the drag coefficients are $a = 0.10$ for free fall and $a = 1.6$ with the parachute. When did she land?

## Hint

Use Problem 24 twice. First find the velocity and altitude after 15 seconds of free fall, then solve the parachute phase with those as initial values and $a = 1.6$.

## Solution

Take the downward direction as negative, as in Problem 24, with $v_\infty = -g/a$ and $y_0 = 8000$.

**Free fall, $a = 0.1$.** Here $v_\infty = -32/0.1 = -320$ and $v(0) = 0$, so

$$v(t) = -320\left(1 - e^{-0.1t}\right), \qquad y(t) = 8000 - 320t + 3200\left(1 - e^{-0.1t}\right).$$

At $t = 15$, $e^{-1.5} \approx 0.22313$, so

$$v(15) = -320\left(1 - e^{-1.5}\right) \approx -248.60 \text{ ft/s}$$

and

$$y(15) = 3200 + 3200\left(1 - e^{-1.5}\right) \approx 5685.98 \text{ feet}.$$

**Parachute, $a = 1.6$.** Let $\tau$ be the time after the parachute opens, with $v_\infty = -32/1.6 = -20$ and $v_0 = v(15)$. Then

$$v(\tau) = -20 + (v_0 + 20)e^{-1.6\tau}$$

and

$$y(\tau) = y(15) - 20\tau + \frac{v_0 + 20}{1.6}\left(1 - e^{-1.6\tau}\right).$$

She lands at $\tau > 0$ with $y(\tau) = 0$. Solving numerically gives $\tau \approx 277.2$ seconds, so she landed after

$$T = 15 + 277.2 \approx 292.2 \text{ seconds} \approx 4.87 \text{ minutes}.$$
