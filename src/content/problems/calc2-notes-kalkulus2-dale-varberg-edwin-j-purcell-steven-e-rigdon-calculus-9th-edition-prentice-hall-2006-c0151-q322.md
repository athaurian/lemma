---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q322
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.4
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps34
question_number: 26
question_label: '26'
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
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 184 / book p. 175)
has_diagram: false
---

## Problem

Show that the rectangle with maximum perimeter that can be inscribed in a circle is a square.

## Hint

A rectangle inscribed in a circle of radius $R$ has diagonal $2R$. Maximize the perimeter with sides $x$ and $\sqrt{4R^{2} - x^{2}}$.

## Solution

Let the circle have radius $R$. A rectangle inscribed in it has diagonal equal to the diameter $2R$. If one side is $x$, the other is $\sqrt{4R^{2} - x^{2}}$ with $0 < x < 2R$, so the perimeter is

$$P(x) = 2x + 2\sqrt{4R^{2} - x^{2}}.$$

Differentiating,

$$P'(x) = 2 - \frac{2x}{\sqrt{4R^{2} - x^{2}}} = 0 \implies x = \sqrt{4R^{2} - x^{2}} \implies 2x^{2} = 4R^{2} \implies x = R\sqrt{2}.$$

At the endpoints $x \to 0$ or $x \to 2R$, $P \to 4R$, while $P(R\sqrt{2}) = 4R\sqrt{2} > 4R$, so this is the maximum. Since both sides equal $R\sqrt{2}$, the rectangle of maximum perimeter is a square.
