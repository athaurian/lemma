---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q90"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.4 - The Second Fundamental Theorem of Calculus and the Method of Substitution"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 62
question_label: "4.4 Exercise 62"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q90.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 251)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Oil is leaking at the rate of $V'(t) = 1 - t/110$ from a storage tank that is initially full of 55 gallons. How much leaks out during the first hour? During the tenth hour? How long until the entire tank is drained?

## Hint

Integrate the rate over $[0,1]$ and over $[9,10]$, and solve $\int_0^T (1 - t/110)\,dt = 55$.

## Solution

First hour:
$$\int_0^1 \left(1 - \frac{t}{110}\right)dt = \left[t - \frac{t^2}{220}\right]_0^1 = \boxed{\frac{219}{220} \approx 0.996 \text{ gallons}}.$$
Tenth hour (from $t = 9$ to $t = 10$):
$$\int_9^{10} \left(1 - \frac{t}{110}\right)dt = 1 - \frac{100 - 81}{220} = \boxed{\frac{201}{220} \approx 0.914 \text{ gallons}}.$$
Time to drain:
$$\int_0^T \left(1 - \frac{t}{110}\right)dt = T - \frac{T^2}{220} = 55 \iff T^2 - 220T + 12100 = 0 \iff (T - 110)^2 = 0,$$
so the tank is empty after $\boxed{T = 110 \text{ hours}}$ (when the leak stops).
