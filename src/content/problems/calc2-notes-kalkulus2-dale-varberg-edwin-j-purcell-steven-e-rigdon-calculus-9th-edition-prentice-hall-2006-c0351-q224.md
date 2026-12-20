---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q224
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.6'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps66
question_number: 24
question_label: '24'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: self-derived
verification_script: null
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 368 / book p. 359)
has_diagram: false
---

## Problem

24. The differential equation for a falling body near the earth's surface with air resistance proportional to the velocity $v$ is $dv/dt = -g - av$, where $g = 32$ feet per second per second is the acceleration of gravity and $a > 0$ is the drag coefficient. Show each of the following:

(a) $v(t) = (v_0 - v_\infty)e^{-at} + v_\infty$, where $v_0 = v(0)$, and

$$v_\infty = -g/a = \lim_{t\to\infty} v(t)$$

the so-called terminal velocity.

(b) If $y(t)$ denotes the altitude, then

$$y(t) = y_0 + tv_\infty + (1/a)(v_0 - v_\infty)(1 - e^{-at})$$

## Hint

Both statements follow from separating variables in $dv/dt = -a(v + g/a)$ and then integrating $y' = v$.

## Solution

**(a)** Write the equation as

$$\frac{dv}{dt} = -g - av = -a\left(v + \frac{g}{a}\right).$$

Let $v_\infty = -g/a$, so that $\frac{dv}{dt} = -a(v - v_\infty)$. Put $u = v - v_\infty$. Then $u' = -au$, whose solution is $u = u_0e^{-at}$ with $u_0 = v(0) - v_\infty = v_0 - v_\infty$. Hence

$$v(t) = v_\infty + (v_0 - v_\infty)e^{-at}.$$

Because $a > 0$, $e^{-at} \to 0$ as $t \to \infty$, so

$$\lim_{t\to\infty} v(t) = v_\infty = -\frac{g}{a},$$

which is the terminal velocity.

**(b)** The altitude satisfies $y'(t) = v(t)$ and $y(0) = y_0$, so

$$y(t) = y_0 + \int_0^t v(s)\,ds = y_0 + \int_0^t\left(v_\infty + (v_0 - v_\infty)e^{-as}\right)ds.$$

Since $\int_0^t e^{-as}ds = \frac{1 - e^{-at}}{a}$,

$$y(t) = y_0 + tv_\infty + \frac{v_0 - v_\infty}{a}\left(1 - e^{-at}\right).$$
