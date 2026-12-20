---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q031
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.4'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps64
question_number: 31
question_label: '31'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q031.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 355 / book p. 346)
has_diagram: false
---
## Problem

In Problems 27-32, find $dy/dx$. Note: You must distinguish among problems of the type $a^x$, $x^a$, and $x^x$ as in Examples 5-7.

31. $y = (x^2 + 1)^{\ln x}$

## Hint

Both the base and the exponent depend on $x$, so use logarithmic differentiation.

## Solution

Take $\ln$ of both sides:

$$\ln y = \ln x \cdot \ln(x^2+1).$$

Differentiate implicitly, with the product rule on the right:

$$\frac{y'}{y} = \frac{1}{x}\ln(x^2+1) + \ln x \cdot \frac{2x}{x^2+1}.$$

$$\frac{dy}{dx} = (x^2+1)^{\ln x}\left[\frac{\ln(x^2+1)}{x} + \frac{2x\ln x}{x^2+1}\right].$$
