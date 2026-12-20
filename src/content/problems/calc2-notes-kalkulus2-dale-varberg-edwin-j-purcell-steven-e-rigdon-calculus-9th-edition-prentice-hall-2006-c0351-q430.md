---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q430
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.8'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps68
question_number: 30
question_label: '30'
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

30. $\sin\left(\tan^{-1} x\right) = \dfrac{x}{\sqrt{1+x^2}}$

## Hint

Name $\theta = \tan^{-1} x$ and use a right triangle with opposite $x$ and adjacent $1$.

## Solution

Let $\theta = \tan^{-1} x$, so $\theta \in \left(-\frac{\pi}{2},\frac{\pi}{2}\right)$ and $\tan\theta = x$. In a right triangle with angle $\theta$, take the opposite side as $x$ and the adjacent side as $1$. The hypotenuse is then $\sqrt{1+x^2}$, and since $\theta$ is acute in this triangle,

$$\sin\left(\tan^{-1} x\right) = \sin\theta = \frac{\text{opposite}}{\text{hypotenuse}} = \frac{x}{\sqrt{1+x^2}}.$$

Algebraically, $\sec^2\theta = 1+\tan^2\theta = 1+x^2$ with $\sec\theta > 0$, so $\sec\theta = \sqrt{1+x^2}$ and $\sin\theta = \frac{\tan\theta}{\sec\theta} = \frac{x}{\sqrt{1+x^2}}$.
