---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q427
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.8'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps68
question_number: 27
question_label: '27'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q427.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 381 / book p. 372)
has_diagram: false
---

## Problem

In Problems 25-28, find each value without using a calculator (see Example 4).

27. $\sin\left[\cos^{-1}\left(\frac{3}{5}\right) + \cos^{-1}\left(\frac{5}{13}\right)\right]$

## Hint

Use $\sin(\alpha+\beta) = \sin\alpha\cos\beta + \cos\alpha\sin\beta$ with right triangles for $\alpha$ and $\beta$.

## Solution

Let $\alpha = \cos^{-1}\left(\frac{3}{5}\right)$ and $\beta = \cos^{-1}\left(\frac{5}{13}\right)$. Then

$$\cos\alpha = \frac{3}{5}, \quad \sin\alpha = \frac{4}{5}, \qquad \cos\beta = \frac{5}{13}, \quad \sin\beta = \frac{12}{13},$$

using $\sin^2 = 1-\cos^2$ with both angles in $(0,\pi)$ and positive sine (they are acute since the cosines are positive). By the addition formula,

$$\sin(\alpha+\beta) = \sin\alpha\cos\beta + \cos\alpha\sin\beta = \frac{4}{5}\cdot\frac{5}{13} + \frac{3}{5}\cdot\frac{12}{13} = \frac{20}{65} + \frac{36}{65} = \frac{56}{65}.$$
