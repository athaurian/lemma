---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q032
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.4'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps64
question_number: 32
question_label: '32'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q032.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 355 / book p. 346)
has_diagram: false
---
## Problem

In Problems 27-32, find $dy/dx$. Note: You must distinguish among problems of the type $a^x$, $x^a$, and $x^x$ as in Examples 5-7.

32. $y = (\ln x^2)^{2x+3}$

## Hint

Use logarithmic differentiation. Since $\ln x^2 = 2\ln x$, its derivative is $2/x$.

## Solution

Take $\ln$ of both sides:

$$\ln y = (2x+3)\ln(\ln x^2).$$

Differentiate, using the product rule and the chain rule. Since $\ln x^2 = 2\ln x$,

$$\frac{d}{dx}\ln(\ln x^2) = \frac{1}{\ln x^2}\cdot\frac{2}{x} = \frac{1}{x\ln x}.$$

Hence

$$\frac{y'}{y} = 2\ln(\ln x^2) + (2x+3)\cdot\frac{1}{x\ln x},$$

$$\frac{dy}{dx} = (\ln x^2)^{2x+3}\left[2\ln(\ln x^2) + \frac{2x+3}{x\ln x}\right].$$
