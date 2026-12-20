---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q035
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 2.9
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps29
question_number: 35
question_label: '35'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q035.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 156 / book p. 147)
has_diagram: false
---

## Problem

A tank has the shape of a cylinder with hemispherical ends. If the cylindrical part is 100 centimeters long and has an outside diameter of 20 centimeters, about how much paint is required to coat the outside of the tank to a thickness of 1 millimeter?

## Hint

The surface is the lateral cylinder $2\pi r(100)$ plus two hemispheres, that is a full sphere $4\pi r^2$, with $r = 10$. Multiply the area by $0.1$ cm.

## Solution

With $r = 10$ cm, the outside surface area is

$$S = 2\pi r(100) + 4\pi r^2 = 2000\pi + 400\pi = 2400\pi$$

square centimeters. A coat of $1$ mm $= 0.1$ cm has volume

$$dV = S\,dr = 2400\pi(0.1) = 240\pi \approx \boxed{754}$$

cubic centimeters of paint.
