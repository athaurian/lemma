---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q129
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.1"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps21
question_number: 29
question_label: '29'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q129.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 108 / book p. 99)"
has_diagram: false
---

## Problem

The radius of a circular oil spill is growing at a constant rate of 2 kilometers per day. At what rate is the area of the spill growing 3 days after it began?

## Hint

Write the radius as $r = 2t$, so the area is $A = \pi r^2 = 4\pi t^2$. The answer is the derivative of $A$ at $t = 3$.

## Solution

The radius after $t$ days is $r = 2t$ kilometers, so the area is
$$A = \pi r^2 = 4\pi t^2.$$
The rate of growth of the area is
$$\lim_{h \to 0} \frac{4\pi(t + h)^2 - 4\pi t^2}{h} = \lim_{h \to 0} 4\pi(2t + h) = 8\pi t.$$
At $t = 3$ days this is $24\pi \approx 75.4$ square kilometers per day.
