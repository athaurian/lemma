---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q271"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Chapter 4 Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 28
question_label: "Sample Test 28"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q271.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 272)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find $G'(x)$ for each function $G$.

(a) $\displaystyle G(x) = \int_1^x \frac{1}{t^2 + 1}\,dt$

(b) $\displaystyle G(x) = \int_1^{x^2} \frac{1}{t^2 + 1}\,dt$

(c) $\displaystyle G(x) = \int_x^{x^3} \frac{1}{t^2 + 1}\,dt$

## Hint

Apply the Fundamental Theorem of Calculus, with the chain rule whenever a limit is a function of $x$.

## Solution

**(a)** $G'(x) = \dfrac{1}{x^2 + 1}$.

**(b)** With $u = x^2$, $G'(x) = \dfrac{1}{u^2 + 1}\cdot 2x = \dfrac{2x}{x^4 + 1}$.

**(c)** Split at a fixed point, or use $\frac{d}{dx}\int_x^{x^3} = \frac{1}{(x^3)^2+1}\cdot 3x^2 - \frac{1}{x^2+1}$:
$$G'(x) = \boxed{\frac{3x^2}{x^6 + 1} - \frac{1}{x^2 + 1}}.$$
