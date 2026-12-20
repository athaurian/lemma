---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q435
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.8'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps68
question_number: 35
question_label: '35'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q435.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 381 / book p. 372)
has_diagram: false
---

## Problem

35. Find each limit.

(a) $\lim_{x\to1^-} \sin^{-1} x$

(b) $\lim_{x\to-1^+} \sin^{-1} x$

## Hint

$\sin^{-1}$ is continuous on $(-1,1)$, so evaluate at the endpoints using its range $\left[-\frac{\pi}{2},\frac{\pi}{2}\right]$.

## Solution

The function $\sin^{-1}$ is continuous on $(-1,1)$, with $\sin^{-1}(1) = \frac{\pi}{2}$ and $\sin^{-1}(-1) = -\frac{\pi}{2}$.

(a) As $x\to 1^{-}$, $\sin^{-1} x \to \frac{\pi}{2}$.

(b) As $x\to -1^{+}$, $\sin^{-1} x \to -\frac{\pi}{2}$.

Hence

(a) $\lim_{x\to1^-} \sin^{-1} x = \frac{\pi}{2}$,

(b) $\lim_{x\to-1^+} \sin^{-1} x = -\frac{\pi}{2}$.
