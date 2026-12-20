---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q423
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.8'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps68
question_number: 23
question_label: '23'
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

23.

Figure description: A right triangle with angle $\theta$ at the lower-left vertex, horizontal leg $x$, vertical leg $2$, and an interior segment from the $\theta$ vertex to the point on the vertical leg at height $1$, with $\theta$ between the base and this interior segment.

## Hint

Use the small right triangle that contains $\theta$: its adjacent side is $x$ and its opposite side is $1$.

## Solution

The interior segment ends at height $1$ on the vertical leg, so together with the base it forms a right triangle with adjacent side $x$ and opposite side $1$. Therefore

$$\tan\theta = \frac{1}{x},$$

and since $\theta$ is acute,

$$\theta = \tan^{-1}\left(\frac{1}{x}\right), \qquad x > 0.$$

Equivalently, the hypotenuse of that small triangle is $\sqrt{x^2+1}$, so also $\theta = \sin^{-1}\left(\frac{1}{\sqrt{x^2+1}}\right) = \cos^{-1}\left(\frac{x}{\sqrt{x^2+1}}\right) = \sec^{-1}\left(\frac{\sqrt{x^2+1}}{x}\right)$.
