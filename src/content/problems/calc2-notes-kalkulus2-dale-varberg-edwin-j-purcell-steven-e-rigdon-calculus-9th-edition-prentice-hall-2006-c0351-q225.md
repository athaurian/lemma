---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q225
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.6'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps66
question_number: 25
question_label: '25'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q225.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 368 / book p. 359)
has_diagram: false
---

## Problem

25. A ball is thrown straight up from ground level with an initial velocity $v_0 = 120$ feet per second. Assuming a drag coefficient of $a = 0.05$, determine each of the following:

(a) the maximum altitude

(b) an equation for $T$, the time when the ball hits the ground

## Hint

Use Problem 24 with $g = 32$, $a = 0.05$ and $v_0 = 120$. The top of the flight is where $v(t) = 0$, and the ball lands when $y(T) = 0$.

## Solution

From Problem 24, with $v_\infty = -\frac{32}{0.05} = -640$ and $v_0 - v_\infty = 760$,

$$v(t) = -640 + 760e^{-0.05t}$$

and

$$y(t) = -640t + \frac{760}{0.05}\left(1 - e^{-0.05t}\right) = -640t + 15200\left(1 - e^{-0.05t}\right),$$

starting from ground level $y_0 = 0$.

**(a)** At the top, $v(t) = 0$:

$$760e^{-0.05t} = 640 \quad\Rightarrow\quad e^{-0.05t} = \frac{16}{19} \quad\Rightarrow\quad t = 20\ln\frac{19}{16} \approx 3.437 \text{ s}.$$

The maximum altitude is

$$y_{\max} = -640 \cdot 20\ln\frac{19}{16} + 15200\left(1 - \frac{16}{19}\right) = 2400 - 12800\ln\frac{19}{16} \approx 200.32 \text{ feet}.$$

**(b)** At landing time $T$, $y(T) = 0$:

$$15200\left(1 - e^{-0.05T}\right) = 640T,$$

or, dividing by 640,

$$23.75\left(1 - e^{-0.05T}\right) = T,$$

which is the equation for $T$. Numerically $T \approx 7.08$ seconds.
