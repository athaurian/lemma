---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q556
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.5"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps25
question_number: 56
question_label: '56'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q556.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 133 / book p. 124)"
has_diagram: false
---

## Problem

In Problems 47-58, express the indicated derivative in terms of the function $F(x)$. Assume that $F$ is differentiable.

$$\frac{d}{dx}g(\tan 2x)$$

## Hint

Use the Chain Rule with outer function $g$ and inner function $\tan 2x$, then differentiate $\tan 2x$.

## Solution

Let $u = \tan 2x$. Then

$$\frac{d}{dx}g(\tan 2x) = g'(\tan 2x) \cdot \frac{du}{dx}.$$

Since $\dfrac{d}{dx}\tan 2x = 2\sec^2 2x$,

$$\frac{d}{dx}g(\tan 2x) = 2\sec^2(2x) \, g'(\tan 2x).$$
