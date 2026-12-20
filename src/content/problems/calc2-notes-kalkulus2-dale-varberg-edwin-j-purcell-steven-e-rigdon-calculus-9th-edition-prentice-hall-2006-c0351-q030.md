---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q030
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.4'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps64
question_number: 30
question_label: '30'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q030.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 355 / book p. 346)
has_diagram: false
---
## Problem

In Problems 27-32, find $dy/dx$. Note: You must distinguish among problems of the type $a^x$, $x^a$, and $x^x$ as in Examples 5-7.

30. $y = 2^{(e^x)} + (2^e)^x$

## Hint

The first term is $a^u$ with $u = e^x$. For the second, the base $2^e$ is a constant, so it is an exponential $a^x$ with $a = 2^e$.

## Solution

First term, $2^u$ with $u = e^x$:

$$D_x 2^{(e^x)} = 2^{(e^x)}\ln 2 \cdot e^x.$$

Second term, $a^x$ with $a = 2^e$:

$$D_x(2^e)^x = (2^e)^x\ln(2^e) = (2^e)^x \cdot e\ln 2.$$

$$\frac{dy}{dx} = e^x\,2^{(e^x)}\ln 2 + e\ln 2\,(2^e)^x.$$
