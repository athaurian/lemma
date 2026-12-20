---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q534
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.5"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps25
question_number: 34
question_label: '34'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q534.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 132 / book p. 123)"
has_diagram: false
---

## Problem

In Problems 33-40, apply the Chain Rule more than once to find the indicated derivative.

$$D_t[\cos^{5}(4t - 19)]$$

## Hint

The outer function is a fifth power, then comes $\cos$, then the linear function $4t - 19$.

## Solution

With $y = (\cos(4t - 19))^{5}$,

$$D_t y = 5\cos^{4}(4t - 19)\cdot D_t[\cos(4t - 19)].$$

Since $D_t[\cos(4t - 19)] = -\sin(4t - 19)\cdot 4$,

$$D_t y = 5\cos^{4}(4t - 19)\cdot (-4\sin(4t - 19)) = -20\cos^{4}(4t - 19)\sin(4t - 19).$$
