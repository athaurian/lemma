---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q527
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.5"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps25
question_number: 27
question_label: '27'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q527.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 132 / book p. 123)"
has_diagram: false
---

## Problem

In Problems 21-28, find the indicated derivative.

$$\dfrac{dy}{dx} \text{ where } y = \left(\dfrac{\sin x}{\cos 2x}\right)^{3}$$

## Hint

Apply the Chain Rule with outer power $3$, then the quotient rule inside.

## Solution

Write $y = u^{3}$ with $u = \dfrac{\sin x}{\cos 2x}$. Then

$$\dfrac{dy}{dx} = 3u^{2}\cdot \dfrac{du}{dx}.$$

By the quotient rule,

$$\dfrac{du}{dx} = \dfrac{\cos x\cos 2x - \sin x\cdot (-2\sin 2x)}{\cos^{2} 2x} = \dfrac{\cos x\cos 2x + 2\sin x\sin 2x}{\cos^{2} 2x}.$$

Therefore

$$\dfrac{dy}{dx} = 3\left(\dfrac{\sin x}{\cos 2x}\right)^{2}\cdot \dfrac{\cos x\cos 2x + 2\sin x\sin 2x}{\cos^{2} 2x}.$$
