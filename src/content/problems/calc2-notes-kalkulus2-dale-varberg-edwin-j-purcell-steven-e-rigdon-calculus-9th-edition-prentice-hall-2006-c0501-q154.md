---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q154"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Chapter Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-review-sample-test"
question_number: 8
question_label: "Sample Test 8"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 514)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-8, determine whether the given sequence converges or diverges, and if it converges, find $\lim_{n \to \infty} a_n$.

$$a_n = \cos\left(\frac{n\pi}{6}\right)$$

## Hint

The values repeat with period $12$. Find two subsequences with different limits.

## Solution

The sequence is periodic in $n$ with period $12$, because adding $12$ to $n$ adds $2\pi$ to the argument. Along the subsequence $n = 12k$,
$$a_{12k} = \cos(2k\pi) = 1,$$
while along $n = 12k + 6$,
$$a_{12k+6} = \cos\left(2k\pi + \pi\right) = -1.$$
Two subsequences of $\{a_n\}$ have different limits ($1$ and $-1$), so the whole sequence has no limit. It diverges.

(The values cycle through $1, \frac{\sqrt{3}}{2}, \frac{1}{2}, 0, -\frac{1}{2}, -\frac{\sqrt{3}}{2}, -1, \ldots$ and never settle.)
