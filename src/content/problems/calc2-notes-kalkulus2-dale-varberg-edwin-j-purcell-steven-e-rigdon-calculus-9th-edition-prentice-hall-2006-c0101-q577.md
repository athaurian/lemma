---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q577
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.5"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps25
question_number: 77
question_label: '77'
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
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 134 / book p. 125)"
has_diagram: false
---

## Problem

Show that $D_x|x| = \dfrac{|x|}{x}$, $x \neq 0$. Hint: Write $|x| = \sqrt{x^2}$ and use the Chain Rule with $u = x^2$.

## Hint

Differentiate $\sqrt{u}$ with respect to $u$, multiply by $u' = 2x$, and simplify using $\sqrt{x^2} = |x|$.

## Solution

Write $|x| = \sqrt{u}$ with $u = x^2$. Then

$$\frac{dy}{du} = \frac{1}{2\sqrt{u}}, \qquad \frac{du}{dx} = 2x.$$

By the Chain Rule,

$$D_x|x| = \frac{1}{2\sqrt{x^2}} \cdot 2x = \frac{x}{\sqrt{x^2}} = \frac{x}{|x|}.$$

For $x \neq 0$ the two quotients agree, since

$$\frac{|x|}{x} = \frac{|x| \cdot |x|}{x \cdot |x|} = \frac{x^2}{x|x|} = \frac{x}{|x|}.$$

Therefore

$$D_x|x| = \frac{|x|}{x}, \qquad x \neq 0.$$
