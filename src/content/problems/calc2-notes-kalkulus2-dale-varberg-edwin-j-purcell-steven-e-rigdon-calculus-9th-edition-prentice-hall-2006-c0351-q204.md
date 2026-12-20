---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q204
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.6'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps66
question_number: 4
question_label: '4'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q204.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 367 / book p. 358)
has_diagram: false
---

## Problem

In Problems 1-14, solve each differential equation.

4. $y' + y\tan x = \sec x$

## Hint

The integrating factor is $\sec x$, because $\int \tan x\,dx = -\ln|\cos x|$.

## Solution

With $P(x) = \tan x$ and $\int \tan x\,dx = -\ln|\cos x|$, the integrating factor is $e^{-\ln|\cos x|} = \sec x$. Multiplying both sides,

$$\sec x\, y' + \sec x\tan x\, y = \sec^{2} x,$$

that is,

$$\frac{d}{dx}\left(y\sec x\right) = \sec^{2} x.$$

Since $\int \sec^{2}x\,dx = \tan x$, we get $y\sec x = \tan x + C$, hence

$$y = \sin x + C\cos x.$$

Check: $y' = \cos x - C\sin x$ and $y\tan x = \sin^{2}x/\cos x + C\sin x$, so $y' + y\tan x = \frac{\cos^{2}x + \sin^{2}x}{\cos x} = \sec x$ on any interval where $\cos x \ne 0$.
