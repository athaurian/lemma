---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q557
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.5"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps25
question_number: 57
question_label: '57'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q557.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 133 / book p. 124)"
has_diagram: false
---

## Problem

In Problems 47-58, express the indicated derivative in terms of the function $F(x)$. Assume that $F$ is differentiable.

$$D_x(F(x)\sin^2 F(x))$$

## Hint

Use the Product Rule first, then the Chain Rule on $\sin^2 F(x)$, remembering that $\sin^2 F(x) = (\sin F(x))^2$.

## Solution

By the Product Rule,

$$D_x(F(x)\sin^2 F(x)) = F'(x)\sin^2 F(x) + F(x) \cdot D_x(\sin^2 F(x)).$$

For the second factor, $\sin^2 F(x) = (\sin F(x))^2$, so the Chain Rule gives

$$D_x(\sin^2 F(x)) = 2\sin F(x)\cos F(x) \cdot F'(x) = \sin(2F(x)) \, F'(x).$$

Substituting,

$$D_x(F(x)\sin^2 F(x)) = F'(x)\sin^2 F(x) + F(x)F'(x)\sin(2F(x)).$$
