---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q212
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.6'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps66
question_number: 12
question_label: '12'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q212.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 367 / book p. 358)
has_diagram: false
---

## Problem

In Problems 1-14, solve each differential equation.

12. $y' = e^{2x} - 3y$; $y = 1$ when $x = 0$.

## Hint

Rewrite as $y' + 3y = e^{2x}$ and multiply by $e^{3x}$.

## Solution

Write the equation as $y' + 3y = e^{2x}$, with integrating factor $e^{3x}$:

$$e^{3x}y' + 3e^{3x}y = e^{5x},$$

that is,

$$\frac{d}{dx}\left(ye^{3x}\right) = e^{5x}.$$

Integrating,

$$ye^{3x} = \frac{e^{5x}}{5} + C,$$

so

$$y = \frac{e^{2x}}{5} + Ce^{-3x}.$$

The initial condition $y(0) = 1$ gives $\frac{1}{5} + C = 1$, so $C = \frac{4}{5}$ and

$$y = \frac{e^{2x}}{5} + \frac{4e^{-3x}}{5}.$$

Check: $y(0) = \frac{1}{5} + \frac{4}{5} = 1$ and $y' + 3y = \left(\frac{2e^{2x}}{5} - \frac{12e^{-3x}}{5}\right) + \left(\frac{3e^{2x}}{5} + \frac{12e^{-3x}}{5}\right) = e^{2x}$.
