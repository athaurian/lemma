---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q529"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 55
question_label: "7.6 Exercise 55"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q529.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 428)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the following derivatives.

(a) $\dfrac{d}{dx}\operatorname{erf}(x)$

(b) $\dfrac{d}{dx}\operatorname{Si}(x)$

## Hint

Differentiate the defining integrals with the Fundamental Theorem of Calculus.

## Solution

(a) Since $\operatorname{erf}(x) = \frac{2}{\sqrt\pi}\int_0^x e^{-t^2}\,dt$,

$$\frac{d}{dx}\operatorname{erf}(x) = \boxed{\frac{2}{\sqrt\pi}e^{-x^2}}$$

(b) Since $\operatorname{Si}(x) = \int_0^x \frac{\sin t}{t}\,dt$,

$$\frac{d}{dx}\operatorname{Si}(x) = \boxed{\frac{\sin x}{x}}$$
