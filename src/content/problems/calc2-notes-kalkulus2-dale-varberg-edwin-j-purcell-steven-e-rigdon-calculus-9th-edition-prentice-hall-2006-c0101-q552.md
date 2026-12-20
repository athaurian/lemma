---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q552
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.5"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps25
question_number: 52
question_label: '52'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q552.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 133 / book p. 124)"
has_diagram: false
---

## Problem

In Problems 47-58, express the indicated derivative in terms of the function $F(x)$. Assume that $F$ is differentiable.

$$\frac{d}{dy}\left(y^2 + \frac{1}{F(y^2)}\right)$$

## Hint

Differentiate term by term. For the second term rewrite $\dfrac{1}{F(y^2)}$ as $(F(y^2))^{-1}$ and apply the Chain Rule twice.

## Solution

The first term gives $\dfrac{d}{dy}(y^2) = 2y$.

For the second term, write $(F(y^2))^{-1}$. With $u = F(y^2)$ the outer derivative is $-u^{-2}$, and $\dfrac{du}{dy} = F'(y^2) \cdot 2y$. Hence

$$\frac{d}{dy}\left(\frac{1}{F(y^2)}\right) = -(F(y^2))^{-2} \cdot 2yF'(y^2) = -\frac{2yF'(y^2)}{(F(y^2))^2}.$$

Adding the two terms,

$$\frac{d}{dy}\left(y^2 + \frac{1}{F(y^2)}\right) = 2y - \frac{2yF'(y^2)}{(F(y^2))^2}.$$
