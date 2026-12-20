---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q583
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.5"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps25
question_number: 83
question_label: '83'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: self-derived
verification_script: null
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 134 / book p. 125)"
has_diagram: false
---

## Problem

Give a second proof of the Quotient Rule. Write

$$D_x\left(\frac{f(x)}{g(x)}\right) = D_x\left(f(x)\frac{1}{g(x)}\right)$$

and use the Product Rule and the Chain Rule.

## Hint

Apply the Product Rule to $f(x) \cdot (g(x))^{-1}$, then differentiate $(g(x))^{-1}$ with the Chain Rule.

## Solution

Write the quotient as a product:

$$D_x\left(\frac{f(x)}{g(x)}\right) = D_x\left(f(x) \cdot \frac{1}{g(x)}\right) = f'(x)\cdot\frac{1}{g(x)} + f(x) \cdot D_x\left((g(x))^{-1}\right),$$

by the Product Rule. By the Chain Rule, with outer function $u^{-1}$ and $u = g(x)$,

$$D_x\left((g(x))^{-1}\right) = -(g(x))^{-2} \cdot g'(x) = -\frac{g'(x)}{(g(x))^2}.$$

Substituting:

$$D_x\left(\frac{f(x)}{g(x)}\right) = \frac{f'(x)}{g(x)} - \frac{f(x)g'(x)}{(g(x))^2} = \frac{f'(x)g(x) - f(x)g'(x)}{(g(x))^2}.$$
