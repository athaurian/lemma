---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q101
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Chapter 2 Review: Sample Test Problems'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ch2-sample
question_number: 15
question_label: '15'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q101.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 157 / book p. 148)
has_diagram: false
---

## Problem

Find the indicated derivative.

$$D_\theta^2(\sin \theta+\cos^3 \theta)$$

## Hint

$D_\theta^2$ means differentiate twice. For $\cos^3\theta$ use the chain rule with outer power $3$.

## Solution

First derivative:

$$D_\theta(\sin \theta+\cos^3 \theta)=\cos \theta+3\cos^2\theta\cdot(-\sin \theta)=\cos \theta-3\sin \theta\cos^2\theta.$$

Differentiate again, using the product rule on $3\sin\theta\cos^2\theta$:

$$D_\theta^2(\sin \theta+\cos^3 \theta)=-\sin \theta-3\left[\cos\theta\cdot\cos^2\theta+\sin\theta\cdot 2\cos\theta\cdot(-\sin\theta)\right]$$

$$=-\sin\theta-3\cos^3\theta+6\sin^2\theta\cos\theta .$$

So

$$\boxed{-\sin\theta-3\cos^3\theta+6\sin^2\theta\cos\theta}.$$
