---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q022
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 2.9
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps29
question_number: 22
question_label: '22'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q022.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 155 / book p. 146)
has_diagram: false
---

## Problem

All six sides of a cubical metal box are 0.25 inch thick, and the volume of the interior of the box is 40 cubic inches. Use differentials to find the approximate volume of metal used to make the box.

## Hint

With interior side $s$, $V = s^3$ and $dV = 3s^2\,ds$, where the exterior side exceeds the interior side by $0.5$ inch.

## Solution

Let $s$ be the interior side length, so $s^3 = 40$ and $s = \sqrt[3]{40}$. The exterior side is larger by $0.25$ inch on each side, so $ds = 0.5$. With $V = s^3$,

$$dV = 3s^2\,ds = 3\left(\sqrt[3]{40}\right)^2(0.5) = \frac{3}{2}\cdot 40^{2/3} \approx \boxed{17.54}.$$

About 17.5 cubic inches of metal are used.
