---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q050
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.4'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps64
question_number: 50
question_label: '50'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q050.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 356 / book p. 347)
has_diagram: false
---
## Problem

50. Consider $f(x) = \frac{a^x - 1}{a^x + 1}$ for fixed $a$, $a > 0$, $a \neq 1$. Show that $f$ has an inverse and find a formula for $f^{-1}(x)$.

## Hint

$f$ is one-to-one if it is strictly monotonic. Check the sign of $f'$, then solve $y = f(x)$ for $x$.

## Solution

**$f$ has an inverse.** By the quotient rule,

$$f'(x) = \frac{a^x\ln a\,(a^x+1) - (a^x-1)a^x\ln a}{(a^x+1)^2} = \frac{2a^x\ln a}{(a^x+1)^2}.$$

Since $a \neq 1$, $\ln a \neq 0$, so $f'(x) \neq 0$: it is positive for $a > 1$ and negative for $0 < a < 1$. Hence $f$ is strictly monotonic, therefore one-to-one, and it has an inverse.

**Range.** As $x \to \infty$, $a^x \to \infty$ if $a>1$ (and $a^x \to 0$ if $a<1$); as $x \to -\infty$ the reverse happens. In either case $f(x) \to \pm 1$, so the range is $(-1,1)$.

**Formula.** Solve $y = \dfrac{a^x-1}{a^x+1}$:

$$y(a^x+1) = a^x-1 \iff a^x(y-1) = -(y+1) \iff a^x = \frac{1+y}{1-y}.$$

$$f^{-1}(x) = \log_a\left(\frac{1+x}{1-x}\right), \qquad -1 < x < 1.$$
