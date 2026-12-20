---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q537
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.5"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps25
question_number: 37
question_label: '37'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q537.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 132 / book p. 123)"
has_diagram: false
---

## Problem

In Problems 33-40, apply the Chain Rule more than once to find the indicated derivative.

$$D_\theta[\cos^{4}(\sin \theta^{2})]$$

## Hint

The outer function is a fourth power, then comes $\cos$, then $\sin$, then $\theta^{2}$.

## Solution

With $y = \cos^{4} w$ and $w = \sin(\theta^{2})$,

$$D_\theta y = 4\cos^{3} w\cdot (-\sin w)\cdot D_\theta[\sin(\theta^{2})].$$

Since $D_\theta[\sin(\theta^{2})] = \cos(\theta^{2})\cdot 2\theta$,

$$D_\theta y = -8\theta\cos(\theta^{2})\sin(\sin \theta^{2})\cos^{3}(\sin \theta^{2}).$$
