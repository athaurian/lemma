---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q554
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.5"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps25
question_number: 54
question_label: '54'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q554.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 133 / book p. 124)"
has_diagram: false
---

## Problem

In Problems 47-58, express the indicated derivative in terms of the function $F(x)$. Assume that $F$ is differentiable.

$$\frac{d}{dx}\cos F(x)$$

## Hint

The outer function is cosine and the inner function is $F(x)$.

## Solution

Let $u = F(x)$. Since $\dfrac{d}{du}\cos u = -\sin u$ and $\dfrac{du}{dx} = F'(x)$, the Chain Rule gives

$$\frac{d}{dx}\cos F(x) = -\sin F(x) \cdot F'(x).$$

Therefore

$$\frac{d}{dx}\cos F(x) = -F'(x)\sin F(x).$$
