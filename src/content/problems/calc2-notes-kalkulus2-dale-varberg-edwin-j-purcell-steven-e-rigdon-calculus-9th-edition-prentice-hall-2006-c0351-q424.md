---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q424
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.8'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps68
question_number: 24
question_label: '24'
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

In Problems 19-24, express $\theta$ in terms of $x$ using the inverse trigonometric functions $\sin^{-1}$, $\cos^{-1}$, $\tan^{-1}$, and $\sec^{-1}$.

24.

Figure description: A right triangle with angle $\theta$ at the lower-left vertex, hypotenuse $x$, and vertical leg divided by an interior segment from the $\theta$ vertex into an upper part $3$ and a lower part $2$, with $\theta$ between the base and this interior segment.

## Hint

First find the base from the large triangle, then use the small triangle containing $\theta$.

## Solution

The large right triangle has hypotenuse $x$ and vertical leg $3$, so its base is

$$b = \sqrt{x^2 - 9}, \qquad x > 3.$$

The interior segment ends at height $2$, so the small right triangle containing $\theta$ has opposite side $2$, adjacent side $b = \sqrt{x^2-9}$, and hypotenuse $\sqrt{x^2-9+4} = \sqrt{x^2-5}$. Hence

$$\tan\theta = \frac{2}{\sqrt{x^2-9}},$$

so

$$\theta = \tan^{-1}\left(\frac{2}{\sqrt{x^2-9}}\right).$$

Equivalently, $\theta = \sin^{-1}\left(\frac{2}{\sqrt{x^2-5}}\right) = \cos^{-1}\left(\frac{\sqrt{x^2-9}}{\sqrt{x^2-5}}\right) = \sec^{-1}\left(\frac{\sqrt{x^2-5}}{\sqrt{x^2-9}}\right)$.
