---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q024
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 2.9
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps29
question_number: 24
question_label: '24'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q024.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 155 / book p. 146)
has_diagram: false
---

## Problem

The interior of an open cylindrical tank is 12 feet in diameter and 8 feet deep. The bottom is copper and the sides are steel. Use differentials to find approximately how many gallons of waterproofing paint are needed to apply a 0.05-inch coat to the steel part of the inside of the tank (1 gallon $\approx$ 231 cubic inches).

## Hint

Only the lateral surface is steel: its area is $2\pi rh$ with $r = 6$ ft and $h = 8$ ft. Multiply by the coat thickness.

## Solution

The steel part is the lateral surface of the cylinder,

$$S = 2\pi rh = 2\pi(6)(8) = 96\pi$$

square feet. The coat is $0.05$ in $= \frac{0.05}{12} = \frac{1}{240}$ ft thick, so the paint volume is approximately

$$dV = S\,dr = 96\pi\cdot\frac{1}{240} = \frac{2\pi}{5}$$

cubic feet, that is $\frac{2\pi}{5}(1728) = 691.2\pi$ cubic inches. At 231 cubic inches per gallon,

$$\frac{691.2\pi}{231} = \frac{1152\pi}{385} \approx \boxed{9.4}$$

gallons.
