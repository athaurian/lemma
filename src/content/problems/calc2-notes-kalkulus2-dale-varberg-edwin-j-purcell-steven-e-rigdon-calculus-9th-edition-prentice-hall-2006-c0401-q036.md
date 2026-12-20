---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q036"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 83
question_label: "7.2 Exercise 83"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 402)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Suppose that $f(t)$ has the property that $f'(a) = f'(b) = 0$ and that $f(t)$ has two continuous derivatives. Use integration by parts to prove that $\int_a^b f''(t)f(t)\,dt \le 0$. *Hint:* Use integration by parts by differentiating $f(t)$ and integrating $f''(t)$. This result has many applications in the field of applied mathematics.

## Hint

Take $u = f(t)$ and $dv = f''(t)dt$, so $v = f'(t)$. Then use $f'(a) = f'(b) = 0$.

## Solution

Integrate by parts with $u = f(t)$ and $dv = f''(t)dt$, so $du = f'(t)dt$ and $v = f'(t)$:

$$\int_a^b f''(t)f(t)\,dt = \left[f(t)f'(t)\right]_a^b - \int_a^b \left(f'(t)\right)^2 dt.$$

Because $f'(a) = f'(b) = 0$, the boundary term is $f(b)\cdot 0 - f(a)\cdot 0 = 0$. Hence

$$\int_a^b f''(t)f(t)\,dt = -\int_a^b \left(f'(t)\right)^2 dt \le 0,$$

since the integral of a square is nonnegative.

$$\boxed{\int_a^b f''(t)f(t)\,dt = -\int_a^b \left(f'(t)\right)^2 dt \le 0}$$

