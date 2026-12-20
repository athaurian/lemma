---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q053
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.4'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps64
question_number: 53
question_label: '53'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q053.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 356 / book p. 347)
has_diagram: false
---
## Problem

53. Find $\lim_{x\to 0^+} x^x$. Also find the coordinates of the minimum point for $f(x) = x^x$ on $[0,4]$.

## Hint

Write $x^x = e^{x\ln x}$ and use $\lim_{x\to0^+} x\ln x = 0$. For the minimum, solve $f'(x) = 0$.

## Solution

**The limit.** $x^x = e^{x\ln x}$. As $x \to 0^+$, with $s = -\ln x \to \infty$,

$$x\ln x = -s e^{-s} \to 0,$$

so $\lim_{x\to0^+} x^x = e^0 = 1$.

**The minimum.** Differentiate by logarithmic differentiation:

$$f'(x) = x^x(1 + \ln x).$$

This vanishes at $x = 1/e$. Since $1 + \ln x < 0$ for $x < 1/e$ and $1 + \ln x > 0$ for $x > 1/e$, the function decreases then increases, so $x = 1/e$ is the minimum. The minimum value is

$$f(1/e) = (1/e)^{1/e} = e^{-1/e}.$$

The minimum point is $\left(\dfrac{1}{e}, e^{-1/e}\right) \approx (0.367879, 0.692201)$. (The endpoint values $f(0^+) = 1$ and $f(4) = 256$ are larger.)
