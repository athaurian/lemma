---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q732
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.7"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps27
question_number: 32
question_label: '32'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q732.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 143 / book p. 134)"
has_diagram: false
---

## Problem

In Problems 19-32, find $dy/dx$.

32. $y = \sqrt{\tan^2 x + \sin^2 x}$

## Hint

Apply the Chain Rule to the square root, then differentiate $\tan^2 x$ and $\sin^2 x$ with the Chain Rule.

## Solution

Write $y = (\tan^2 x + \sin^2 x)^{1/2}$. By the Chain Rule,

$$\frac{dy}{dx} = \frac{1}{2}(\tan^2 x + \sin^2 x)^{-1/2}\left(2\tan x\sec^2 x + 2\sin x\cos x\right).$$

The factor $2$ cancels, so

$$\frac{dy}{dx} = \frac{\tan x\sec^2 x + \sin x\cos x}{\sqrt{\tan^2 x + \sin^2 x}}.$$
