---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q528
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.5"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps25
question_number: 28
question_label: '28'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q528.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 132 / book p. 123)"
has_diagram: false
---

## Problem

In Problems 21-28, find the indicated derivative.

$$\dfrac{dy}{dt} \text{ where } y = [\sin t\tan(t^{2} + 1)]$$

## Hint

This is a product, so apply the product rule and then the Chain Rule to $\tan(t^{2} + 1)$.

## Solution

By the product rule,

$$\dfrac{dy}{dt} = \cos t\tan(t^{2} + 1) + \sin t\cdot \dfrac{d}{dt}\tan(t^{2} + 1).$$

Since $\dfrac{d}{dt}\tan(t^{2} + 1) = \sec^{2}(t^{2} + 1)\cdot 2t$,

$$\dfrac{dy}{dt} = \cos t\tan(t^{2} + 1) + 2t\sin t\sec^{2}(t^{2} + 1).$$
