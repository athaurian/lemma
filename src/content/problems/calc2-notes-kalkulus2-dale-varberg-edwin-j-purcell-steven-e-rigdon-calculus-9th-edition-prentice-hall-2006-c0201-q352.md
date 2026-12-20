---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q352"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.2 - The Definite Integral"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 34
question_label: "4.2 Exercise 34"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 240)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Show that $\int_a^b x^2\,dx = \frac13(b^3 - a^3)$ by an argument like that in Problem 33, but using $\bar{x}_i = \left[\frac13\left(x_{i-1}^2 + x_{i-1}x_i + x_i^2\right)\right]^{1/2}$. Assume that $0 \le a < b$.

## Hint

Note $x_i^3 - x_{i-1}^3 = (x_i - x_{i-1})(x_i^2 + x_i x_{i-1} + x_{i-1}^2)$.

## Solution

With $\bar x_i = \left[\frac13\left(x_{i-1}^2 + x_{i-1}x_i + x_i^2\right)\right]^{1/2}$,
$$\bar x_i^2\,\Delta x_i = \frac13\left(x_{i-1}^2 + x_{i-1}x_i + x_i^2\right)(x_i - x_{i-1}) = \frac13\left(x_i^3 - x_{i-1}^3\right).$$
The Riemann sum telescopes:
$$R_P = \frac13\sum_{i=1}^n\left(x_i^3 - x_{i-1}^3\right) = \frac13\left(b^3 - a^3\right),$$
independent of the partition. Taking the limit,
$$\int_a^b x^2\,dx = \frac{b^3 - a^3}{3}.$$
