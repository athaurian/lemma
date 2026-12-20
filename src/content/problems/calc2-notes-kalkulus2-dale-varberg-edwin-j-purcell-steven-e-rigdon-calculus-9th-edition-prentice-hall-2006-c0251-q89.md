---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q89"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.4 - The Second Fundamental Theorem of Calculus and the Method of Substitution"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 61
question_label: "4.4 Exercise 61"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q89.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 251)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Water leaks out of a 200-gallon storage tank (initially full) at the rate $V'(t) = 20 - t$, where $t$ is measured in hours and $V$ in gallons. How much water leaked out between 10 and 20 hours? How long will it take the tank to drain completely?

## Hint

The amount leaked is the integral of the rate. The tank is empty when $\int_0^T (20 - t)\,dt = 200$.

## Solution

The amount lost between $t = 10$ and $t = 20$ is
$$\int_{10}^{20} (20 - t)\,dt = \left[20t - \frac{t^2}{2}\right]_{10}^{20} = (400 - 200) - (200 - 50) = \boxed{50 \text{ gallons}}.$$

With the tank initially full, the volume leaked in $T$ hours is $\int_0^T (20 - t)\,dt = 20T - \frac{T^2}{2}$. Draining 200 gallons means
$$20T - \frac{T^2}{2} = 200 \iff T^2 - 40T + 400 = 0 \iff (T - 20)^2 = 0,$$
so the tank drains completely after $\boxed{T = 20 \text{ hours}}$ (exactly when the leak rate reaches zero).
