---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q809
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Chapter 6 Review: Sample Test Problems'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ch6-sample
question_number: 9
question_label: '9'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q809.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 389 / book p. 380)
has_diagram: false
---
## Problem

In Problems 1-24, differentiate each function.

$$\sinh^{-1}(\tan x)$$

## Hint

Use $\frac{d}{dx}\sinh^{-1}u = \frac{u'}{\sqrt{1+u^{2}}}$.

## Solution

With $u = \tan x$, $u' = \sec^{2}x$ and $\sqrt{1+u^{2}} = \sqrt{1+\tan^{2}x} = |\sec x|$:
$$\frac{d}{dx}\sinh^{-1}(\tan x) = \frac{\sec^{2}x}{|\sec x|} = |\sec x|,$$
which equals $\sec x$ on intervals where $\sec x > 0$, for example $(-\pi/2,\pi/2)$.
