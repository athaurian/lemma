---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q409
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.4"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps24
question_number: 9
question_label: '9'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q409.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 126 / book p. 117)"
has_diagram: false
---

## Problem

In Problems 1-18, find $D_x y$.

$$y = \frac{\sin x + \cos x}{\cos x}$$

## Hint

Split the fraction into $\tan x + 1$ before differentiating. The Quotient Rule gives the same result directly.

## Solution

Split the fraction:

$$y = \frac{\sin x}{\cos x} + \frac{\cos x}{\cos x} = \tan x + 1,$$

so

$$D_x y = \sec^2 x.$$

The Quotient Rule gives the same answer:

$$D_x y = \frac{(\cos x - \sin x)(\cos x) - (\sin x + \cos x)(-\sin x)}{\cos^2 x} = \frac{\cos^2 x + \sin^2 x}{\cos^2 x} = \sec^2 x.$$
