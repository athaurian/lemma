---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q806"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 6
question_label: "8.2 Exercise 6"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q806.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 441)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

*Find each limit in Problems 1-40. Be sure you have an indeterminate form before applying l'Hôpital's Rule.*

$$\lim_{x \to 0^+} \frac{\ln \sin^2 x}{3 \ln \tan x}$$

## Hint

Write $\ln \sin^2 x = 2\ln \sin x$ and $\ln \tan x = \ln \sin x - \ln \cos x$, then divide by $\ln \sin x$.

## Solution

Use logarithm laws:

$$\frac{\ln \sin^2 x}{3\ln \tan x} = \frac{2\ln \sin x}{3(\ln \sin x - \ln \cos x)} = \frac{2}{3\left(1 - \dfrac{\ln \cos x}{\ln \sin x}\right)}$$

As $x \to 0^+$, $\ln \cos x \to 0$ while $\ln \sin x \to -\infty$, so $\dfrac{\ln \cos x}{\ln \sin x} \to 0$. Hence

$$\lim_{x \to 0^+} \frac{\ln \sin^2 x}{3\ln \tan x} = \frac{2}{3(1 - 0)} = \frac{2}{3}$$

$$\boxed{\frac{2}{3}}$$
