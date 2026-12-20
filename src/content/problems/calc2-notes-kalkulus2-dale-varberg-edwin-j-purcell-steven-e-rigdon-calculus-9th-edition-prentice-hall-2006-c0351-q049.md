---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q049
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.4'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps64
question_number: 49
question_label: '49'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q049.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 356 / book p. 347)
has_diagram: false
---
## Problem

49. Convince yourself that $f(x) = (x^x)^x$ and $g(x) = x^{(x^x)}$ are not the same function. Then find $f'(x)$ and $g'(x)$. Note: When mathematicians write $x^{x^x}$, they mean $x^{(x^x)}$.

## Hint

Simplify $f$ using $(x^a)^b = x^{ab}$. For $g$, the base and exponent both depend on $x$, so use logarithmic differentiation.

## Solution

**They differ.** $f(x) = (x^x)^x = x^{x\cdot x} = x^{x^2}$, while $g(x) = x^{(x^x)}$. For example at $x = 3$, $f(3) = 3^9 = 19683$ but $g(3) = 3^{27} \approx 7.6\times 10^{12}$.

**Derivative of $f$.** This is a power $x^a$ with $a = x^2$:

$$f'(x) = x^{x^2}\cdot D_x(x^2\ln x) = x^{x^2}\left(2x\ln x + x\right) = x^{x^2}\,x(2\ln x + 1).$$

**Derivative of $g$.** Take $\ln$:

$$\ln g(x) = x^x\ln x.$$

Differentiate with the product rule, using $D_x x^x = x^x(1+\ln x)$:

$$\frac{g'(x)}{g(x)} = x^x(1+\ln x)\ln x + x^x\cdot\frac{1}{x}.$$

$$g'(x) = x^{(x^x)}\left[x^x(1+\ln x)\ln x + x^{x-1}\right].$$
