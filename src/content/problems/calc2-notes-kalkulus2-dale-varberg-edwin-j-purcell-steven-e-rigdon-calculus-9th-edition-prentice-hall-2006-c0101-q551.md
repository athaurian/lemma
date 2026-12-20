---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q551
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.5"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps25
question_number: 51
question_label: '51'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q551.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 133 / book p. 124)"
has_diagram: false
---

## Problem

In Problems 47-58, express the indicated derivative in terms of the function $F(x)$. Assume that $F$ is differentiable.

$$\frac{d}{dz}(1 + (F(2z))^2)$$

## Hint

Differentiate the constant to zero, then apply the Chain Rule twice: the outer square and the inner $2z$.

## Solution

The derivative of the constant $1$ is zero, so

$$\frac{d}{dz}(1 + (F(2z))^2) = \frac{d}{dz}((F(2z))^2).$$

With $u = F(2z)$ the outer derivative is $2u$, and by the Chain Rule $\dfrac{du}{dz} = F'(2z) \cdot 2$. Hence

$$\frac{d}{dz}((F(2z))^2) = 2F(2z) \cdot 2F'(2z).$$

Therefore

$$\frac{d}{dz}(1 + (F(2z))^2) = 4F(2z)F'(2z).$$
