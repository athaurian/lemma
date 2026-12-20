---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q432
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.8'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps68
question_number: 32
question_label: '32'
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

In Problems 29-32, show that each equation is an identity.

32. $\tan\left(2\tan^{-1} x\right) = \dfrac{2x}{1-x^2}$

## Hint

Use the double-angle identity for tangent.

## Solution

Let $\theta = \tan^{-1} x$ with $|x| < 1$, so $\theta \in \left(-\frac{\pi}{4},\frac{\pi}{4}\right)$ and $\tan\theta = x$. By the double-angle identity, whenever $\tan\theta$ and $\tan 2\theta$ are defined,

$$\tan\left(2\tan^{-1} x\right) = \tan(2\theta) = \frac{2\tan\theta}{1-\tan^2\theta} = \frac{2x}{1-x^2}.$$

For $|x| < 1$ both sides are defined. At $x = \pm 1$ the right side is undefined and $2\theta = \pm\frac{\pi}{2}$, where tangent is also undefined. The identity is valid exactly on $|x| < 1$.
