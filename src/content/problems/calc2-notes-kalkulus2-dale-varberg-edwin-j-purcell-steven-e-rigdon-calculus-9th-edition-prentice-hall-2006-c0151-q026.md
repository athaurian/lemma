---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q026
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 2.9
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps29
question_number: 26
question_label: '26'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q026.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 155 / book p. 146)
has_diagram: false
---

## Problem

The period of a simple pendulum of length $L$ feet is given by $T = 2\pi\sqrt{L/g}$ seconds. We assume that $g$, the acceleration due to gravity on (or very near) the surface of the earth, is 32 feet per second per second. If the pendulum is that of a clock that keeps good time when $L = 4$ feet, how much time will the clock gain in 24 hours if the length of the pendulum is decreased to 3.97 feet?

## Hint

Compute $dT = \frac{\pi}{\sqrt{gL}}\,dL$ at $L = 4$ with $dL = -0.03$. A shorter period makes the clock run fast by the relative amount $-dT/T$.

## Solution

With $g = 32$ and $L = 4$,

$$T = 2\pi\sqrt{\frac{4}{32}} = \frac{\pi}{\sqrt{2}} \approx 2.2214 \text{ s}.$$

Differentiating $T = 2\pi L^{1/2} g^{-1/2}$,

$$dT = \pi L^{-1/2} g^{-1/2}\,dL = \frac{\pi}{\sqrt{32\cdot 4}}(-0.03) = -\frac{0.03\pi}{8\sqrt{2}} \approx -0.00833.$$

The period shortens, so the clock gains the fraction

$$\frac{|dT|}{T} = \frac{0.03\pi/(8\sqrt{2})}{\pi/\sqrt{2}} = \frac{0.03}{8} = 0.00375.$$

In 24 hours $= 86400$ seconds,

$$\text{gain} \approx 86400(0.00375) = \boxed{324}$$

seconds, that is 5.4 minutes.
