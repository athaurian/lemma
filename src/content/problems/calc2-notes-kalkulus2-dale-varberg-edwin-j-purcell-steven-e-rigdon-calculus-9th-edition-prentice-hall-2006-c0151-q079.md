---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q079
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Chapter 2 Review: Concepts Test'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ch2-concepts
question_number: 30
question_label: '30'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: true-false
choices:
- key: 'True'
  text: 'True'
- key: 'False'
  text: 'False'
correct_choice: 'False'
verification: self-derived
verification_script: null
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 157 / book p. 148)
has_diagram: false
---

## Problem

$D_x^{n+3}(\cos x) = -D_x^n(\sin x)$ for every positive integer $n$.

## Hint

Compute the third derivative of cosine.

## Solution

$\cos x \to -\sin x \to -\cos x \to \sin x$, so $D_x^3(\cos x) = \sin x$ and $D_x^{n+3}(\cos x) = D_x^n(\sin x)$, not $-D_x^n(\sin x)$. Check $n = 1$: $D_x^4(\cos x) = \cos x$, while $-D_x(\sin x) = -\cos x$. The assertion is false.

$$\boxed{\text{False}}$$
