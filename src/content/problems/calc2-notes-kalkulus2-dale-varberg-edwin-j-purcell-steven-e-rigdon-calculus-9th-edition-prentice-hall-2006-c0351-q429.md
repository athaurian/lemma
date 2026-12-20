---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q429
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.8'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps68
question_number: 29
question_label: '29'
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

29. $\tan\left(\sin^{-1} x\right) = \dfrac{x}{\sqrt{1-x^2}}$

## Hint

Name $\theta = \sin^{-1} x$ and use $\tan\theta = \frac{\sin\theta}{\cos\theta}$ with a right triangle.

## Solution

Let $\theta = \sin^{-1} x$, where $-1 < x < 1$, so $\theta \in \left(-\frac{\pi}{2},\frac{\pi}{2}\right)$ and $\sin\theta = x$. Since $\theta$ is in that interval, $\cos\theta > 0$, and

$$\cos\theta = \sqrt{1-\sin^2\theta} = \sqrt{1-x^2}.$$

Therefore

$$\tan\left(\sin^{-1} x\right) = \tan\theta = \frac{\sin\theta}{\cos\theta} = \frac{x}{\sqrt{1-x^2}}.$$

At $x = \pm 1$ both sides are undefined, since the right side has a zero denominator and $\pm\frac{\pi}{2}$ is not in the domain of tangent.
