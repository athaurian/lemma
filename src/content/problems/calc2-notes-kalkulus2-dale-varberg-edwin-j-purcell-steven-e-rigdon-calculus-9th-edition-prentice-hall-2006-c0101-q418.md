---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q418
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.4"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps24
question_number: 18
question_label: '18'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q418.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 126 / book p. 117)"
has_diagram: false
---

## Problem

In Problems 1-18, find $D_x y$.

$$y = \sec^3 x$$

## Hint

Write $\sec^3 x = \sec^2 x \cdot \sec x$ and apply the Product Rule.

## Solution

Since $D_x \sec^2 x = 2\sec x(\sec x\tan x) = 2\sec^2 x\tan x$,

$$D_x y = (2\sec^2 x\tan x)(\sec x) + (\sec^2 x)(\sec x\tan x) = 2\sec^3 x\tan x + \sec^3 x\tan x = 3\sec^3 x\tan x.$$
