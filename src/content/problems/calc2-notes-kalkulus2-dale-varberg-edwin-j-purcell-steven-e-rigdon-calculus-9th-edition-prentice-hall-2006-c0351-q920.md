---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q920
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Review and Preview Problems (Chapter 7)'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ch7-preview
question_number: 20
question_label: '20'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q920.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 391 / book p. 382)
has_diagram: false
---
## Problem

Evaluate $\sqrt{a^{2} + x^{2}}$ when $x = a \tan t$, if $-\pi/2 < t < \pi/2$.

## Hint

Substitute and use $1 + \tan^{2} t = \sec^{2} t$, with $\sec t > 0$ on the given interval.

## Solution

Substituting $x = a\tan t$ (with $a > 0$),

$$\sqrt{a^{2} + x^{2}} = \sqrt{a^{2} + a^{2}\tan^{2} t} = \sqrt{a^{2}\sec^{2} t} = a|\sec t|.$$

For $-\pi/2 < t < \pi/2$ we have $\cos t > 0$, hence $\sec t > 0$ and

$$\sqrt{a^{2} + x^{2}} = a\sec t.$$
