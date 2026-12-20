---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q313"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 5 Applications of the Integral - Problem Set 5.1 - The Area of a Plane Region"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 33
question_label: "5.1 Exercise 33"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q313.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 280)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Starting at $s = 0$ when $t = 0$, an object moves along a line so that its velocity at time $t$ is $v(t) = 2t - 4$ centimeters per second. How long will it take to get to $s = 12$? To travel a total distance of 12 centimeters?

## Hint

Here $s(t) = t^2-4t$. For distance, remember the object moves backward until $t = 2$, where $s = -4$.

## Solution

$s(t) = \int_0^t (2u-4)\,du = t^2-4t$.

**Reaching $s = 12$:** $t^2-4t = 12$ gives $(t-6)(t+2) = 0$, so $t = \boxed{6\text{ s}}$.

**Total distance 12:** the velocity is negative for $t < 2$, so $s(2) = -4$ and the object has already traveled $4$ cm backward. For $t \ge 2$ the distance traveled is $4 + (s(t)+4) = t^2-4t+8$. Setting $t^2-4t+8 = 12$ gives $t^2-4t-4 = 0$, so $t = \boxed{2+2\sqrt2 \approx 4.83\text{ s}}$.
