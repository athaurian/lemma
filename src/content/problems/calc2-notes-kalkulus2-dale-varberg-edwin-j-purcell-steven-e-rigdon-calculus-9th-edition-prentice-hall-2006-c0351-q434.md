---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q434
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.8'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps68
question_number: 34
question_label: '34'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q434.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 381 / book p. 372)
has_diagram: false
---

## Problem

34. Find each limit.

(a) $\lim_{x\to\infty} \sec^{-1} x$

(b) $\lim_{x\to-\infty} \sec^{-1} x$

## Hint

The range of $\sec^{-1}$ is $\left[0,\frac{\pi}{2}\right) \cup \left[\frac{\pi}{2},\pi\right]$, and $\sec^{-1} x = \cos^{-1}(1/x)$.

## Solution

Write $\sec^{-1} x = \cos^{-1}\left(\frac{1}{x}\right)$ for $|x| \ge 1$.

(a) As $x\to\infty$, $\frac{1}{x}\to 0^{+}$, so $\sec^{-1} x \to \cos^{-1}(0) = \frac{\pi}{2}$ from below.

(b) As $x\to-\infty$, $\frac{1}{x}\to 0^{-}$, so $\sec^{-1} x \to \cos^{-1}(0) = \frac{\pi}{2}$, approached from above (the values lie in $\left(\frac{\pi}{2},\pi\right]$ for negative $x$).

Hence both limits equal $\frac{\pi}{2}$:

(a) $\lim_{x\to\infty} \sec^{-1} x = \frac{\pi}{2}$,

(b) $\lim_{x\to-\infty} \sec^{-1} x = \frac{\pi}{2}$.
