---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q034
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.4'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps64
question_number: 34
question_label: '34'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q034.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 355 / book p. 346)
has_diagram: false
---
## Problem

34. Let $f(x) = \pi^x$ and $g(x) = x^\pi$. Which is larger, $f(e)$ or $g(e)$? $f'(e)$ or $g'(e)$?

## Hint

Compare values through $\ln$, and differentiate each function according to its type ($a^x$ versus $x^a$).

## Solution

**Values.** $f(e) = \pi^e$ and $g(e) = e^\pi$. Comparing logarithms,

$$\ln f(e) = e\ln\pi \approx 2.71828 \cdot 1.14473 \approx 3.1115, \qquad \ln g(e) = \pi\ln e = \pi \approx 3.1416.$$

Since $\ln$ is increasing, $g(e) = e^\pi$ is larger ($\pi^e \approx 22.459$, $e^\pi \approx 23.141$).

**Derivatives.** For $f(x) = \pi^x$, $f'(x) = \pi^x\ln\pi$, so $f'(e) = \pi^e\ln\pi \approx 25.710$.
For $g(x) = x^\pi$, $g'(x) = \pi x^{\pi-1}$, so $g'(e) = \pi e^{\pi-1} \approx 26.744$.

Hence $g'(e)$ is larger. This follows from the value comparison: $g'(e) = e^\pi \cdot \frac{\pi}{e}$ and $f'(e) = \pi^e\ln\pi$, and $\frac{\pi}{e} \approx 1.156 > \ln\pi \approx 1.145$.
