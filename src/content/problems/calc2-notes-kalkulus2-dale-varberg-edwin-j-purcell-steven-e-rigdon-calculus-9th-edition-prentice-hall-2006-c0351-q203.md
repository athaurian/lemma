---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q203
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.6'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps66
question_number: 3
question_label: '3'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q203.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 367 / book p. 358)
has_diagram: false
---

## Problem

In Problems 1-14, solve each differential equation.

3. $(1 - x^{2})\dfrac{dy}{dx} + xy = ax$, $|x| < 1$

## Hint

Divide by $1 - x^{2}$ to reach standard form. The integrating factor is $(1 - x^{2})^{-1/2}$.

## Solution

In standard form,

$$y' + \frac{x}{1 - x^{2}}y = \frac{ax}{1 - x^{2}}.$$

Because $\int \frac{x}{1 - x^{2}}\,dx = -\frac{1}{2}\ln(1 - x^{2})$ on $|x| < 1$, the integrating factor is

$$\exp\left(-\frac{1}{2}\ln(1 - x^{2})\right) = \frac{1}{\sqrt{1 - x^{2}}}.$$

Multiplying both sides,

$$\frac{d}{dx}\left(\frac{y}{\sqrt{1 - x^{2}}}\right) = \frac{ax}{(1 - x^{2})^{3/2}}.$$

Since $\frac{d}{dx}\left(\frac{x}{\sqrt{1 - x^{2}}}\right) = \frac{1}{(1 - x^{2})^{3/2}}$, the right side integrates to

$$\frac{ax}{\sqrt{1 - x^{2}}} + C.$$

Therefore

$$\frac{y}{\sqrt{1 - x^{2}}} = \frac{ax}{\sqrt{1 - x^{2}}} + C \quad\Rightarrow\quad y = a + C\sqrt{1 - x^{2}}.$$

Check: $y' = \frac{-Cx}{\sqrt{1 - x^{2}}}$, so $(1 - x^{2})y' + xy = -Cx\sqrt{1 - x^{2}} + ax + Cx\sqrt{1 - x^{2}} = ax$.
