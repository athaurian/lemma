---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q214
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.6'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps66
question_number: 14
question_label: '14'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q214.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 367 / book p. 358)
has_diagram: false
---

## Problem

In Problems 1-14, solve each differential equation.

14. $\sin x\dfrac{dy}{dx} + 2y\cos x = \sin 2x$; $y = 2$ when $x = \dfrac{\pi}{6}$.

## Hint

Divide by $\sin x$. Since $\int 2\cot x\,dx = 2\ln|\sin x|$, the integrating factor is $\sin^{2}x$.

## Solution

For $\sin x > 0$, divide by $\sin x$ and use $\sin 2x = 2\sin x\cos x$:

$$y' + 2\cot x\,y = 2\cos x.$$

The integrating factor is $e^{2\ln(\sin x)} = \sin^{2}x$. Multiplying both sides,

$$\sin^{2}x\,y' + 2\sin x\cos x\,y = 2\sin^{2}x\cos x,$$

that is,

$$\frac{d}{dx}\left(y\sin^{2}x\right) = 2\sin^{2}x\cos x.$$

Integrating with $u = \sin x$,

$$y\sin^{2}x = \frac{2}{3}\sin^{3}x + C,$$

which gives

$$y = \frac{2}{3}\sin x + \frac{C}{\sin^{2}x}.$$

The initial condition $y(\pi/6) = 2$ reads $\frac{1}{3} + 4C = 2$, so $C = \frac{5}{12}$ and

$$y = \frac{2}{3}\sin x + \frac{5}{12\sin^{2}x}.$$

Check: $y(\pi/6) = \frac{1}{3} + \frac{5}{3} = 2$ and $\sin x\, y' + 2y\cos x = \sin x\left(\frac{2}{3}\cos x - \frac{5\cos x}{6\sin^{3}x}\right) + 2\left(\frac{2}{3}\sin x + \frac{5}{12\sin^{2}x}\right)\cos x = 2\sin x\cos x = \sin 2x$.
