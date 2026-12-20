---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q112
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.1"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps21
question_number: 12
question_label: '12'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q112.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 107 / book p. 98)"
has_diagram: false
---

## Problem

Find the equation of the tangent line to $y = 1/(x - 1)$ at $(0, -1)$.

## Hint

Compute the slope at $x = 0$ from the limit of the difference quotient, then use point-slope form.

## Solution

The slope at $x = 0$ is
$$\lim_{h \to 0} \frac{\dfrac{1}{(0 + h) - 1} - \dfrac{1}{0 - 1}}{h} = \lim_{h \to 0} \frac{\dfrac{1}{h - 1} + 1}{h} = \lim_{h \to 0} \frac{\dfrac{h}{h - 1}}{h} = \lim_{h \to 0} \frac{1}{h - 1} = -1.$$
The tangent line at $(0, -1)$ is therefore
$$y = -x - 1.$$
