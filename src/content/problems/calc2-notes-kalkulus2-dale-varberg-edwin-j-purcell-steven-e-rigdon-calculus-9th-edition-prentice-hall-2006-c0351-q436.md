---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q436
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.8'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps68
question_number: 36
question_label: '36'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: self-derived
verification_script: null
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 381 / book p. 372)
has_diagram: false
---

## Problem

36. Does $\lim_{x\to1} \sin^{-1} x$ exist? Explain.

## Hint

Compare the one-sided behavior at $x = 1$, and recall the domain of $\sin^{-1}$ is $[-1,1]$.

## Solution

No, not as a two-sided limit. From Problem 35, the left-hand limit is

$$\lim_{x\to1^-} \sin^{-1} x = \frac{\pi}{2},$$

but the right-hand limit does not exist, because $\sin^{-1} x$ is defined only for $x \in [-1,1]$: no interval $(1, 1+\delta)$ lies in the domain. A two-sided limit requires the function to approach the same value from both sides, so $\lim_{x\to1} \sin^{-1} x$ does not exist.

If one takes the limit relative to the domain $[-1,1]$ only, the only approach is from the left and the value is $\frac{\pi}{2}$. The point of the exercise is that the two-sided limit fails.
