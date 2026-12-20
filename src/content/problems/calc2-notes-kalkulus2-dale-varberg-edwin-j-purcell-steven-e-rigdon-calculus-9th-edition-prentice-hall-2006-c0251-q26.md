---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q26"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.3 - The First Fundamental Theorem of Calculus"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 62
question_label: "4.3 Exercise 62"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q26.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 243)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

The velocity of an object is
$$v(t) = \begin{cases} 5 & \text{if } 0 \le t \le 100, \\ 6 - t/100 & \text{if } 100 < t \le 700, \\ -1 & \text{if } t > 700. \end{cases}$$

(a) Assuming that the object is at the origin at time $0$, find a formula for its position at time $t$ $(t \ge 0)$.

(b) What is the farthest to the right of the origin that this object ever gets?

(c) When, if ever, does the object return to the origin?

## Hint

Integrate $v$ piece by piece, carrying the position at each breakpoint forward. Then maximize the middle quadratic and solve for a return time.

## Solution

Let $s(t) = \int_0^t v(u)\,du$, with $s(0) = 0$.

**(a)** For $0 \le t \le 100$: $s = 5t$, so $s(100) = 500$.

For $100 \le t \le 700$:
$$s(t) = 500 + \int_{100}^t \left(6 - \frac{u}{100}\right)du = 500 + \left[6u - \frac{u^2}{200}\right]_{100}^t = 6t - \frac{t^2}{200} - 50.$$
At $t = 700$: $s = 4200 - 2450 - 50 = 1700$.

For $t \ge 700$: $s(t) = 1700 - (t - 700) = 2400 - t$. Hence
$$s(t) = \begin{cases} 5t, & 0 \le t \le 100, \\ 6t - \dfrac{t^2}{200} - 50, & 100 \le t \le 700, \\ 2400 - t, & t \ge 700. \end{cases}$$

**(b)** On $[100, 700]$ the derivative of $6t - t^2/200 - 50$ is $6 - t/100$, which vanishes at $t = 600$, giving
$$s(600) = 3600 - 1800 - 50 = 1750.$$
This exceeds $s(100) = 500$ and $s(700) = 1700$, and for $t \ge 700$ the position only decreases. The farthest right is $\boxed{1750}$ at $t = 600$.

**(c)** For $t \ge 700$, $s(t) = 2400 - t = 0$ at $t = 2400$. Earlier, $s > 0$ throughout (the first piece is positive except at $t = 0$, and the quadratic stays between $500$ and $1750$). So the object returns to the origin at $\boxed{t = 2400}$.
