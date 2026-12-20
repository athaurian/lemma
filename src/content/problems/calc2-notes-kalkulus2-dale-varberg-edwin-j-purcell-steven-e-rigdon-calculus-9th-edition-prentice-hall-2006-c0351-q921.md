---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q921
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Review and Preview Problems (Chapter 7)'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ch7-preview
question_number: 21
question_label: '21'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q921.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 391 / book p. 382)
has_diagram: false
---
## Problem

Evaluate $\sqrt{x^{2} - a^{2}}$ when $x = a \sec t$, if $0 \le t \le \pi$ and $t \ne \pi/2$.

## Hint

Substitute and use $\sec^{2} t - 1 = \tan^{2} t$. The square root is $|\tan t|$, and the sign of $\tan t$ changes at $\pi/2$.

## Solution

Substituting $x = a\sec t$ (with $a > 0$),

$$\sqrt{x^{2} - a^{2}} = \sqrt{a^{2}\sec^{2} t - a^{2}} = \sqrt{a^{2}\tan^{2} t} = a|\tan t|.$$

On the stated range $\tan t \ge 0$ for $0 \le t < \pi/2$, while $\tan t \le 0$ for $\pi/2 < t \le \pi$. Therefore

$$\sqrt{x^{2} - a^{2}} = \begin{cases} a\tan t, & 0 \le t < \pi/2, \\ -a\tan t, & \pi/2 < t \le \pi. \end{cases}$$

Many texts restrict to $0 \le t < \pi/2$ and simply write $a\tan t$.
