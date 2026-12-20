---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q354
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.3"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps23
question_number: 54
question_label: '54'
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
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 123 / book p. 114)"
references:
  - kind: theorem
    label: "Theorem F"
    source: "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf"
    page: 118
    excerpt: "$D_x[f(x) - g(x)] = D_x f(x) - D_x g(x)$"
has_diagram: false
---

## Problem

Prove Theorem F in two ways.

## Hint

Theorem F is the Difference Rule. Prove it once from the definition of the derivative and once from the Sum Rule with the Constant Multiple Rule.

## Solution

Theorem F (Difference Rule): if $f$ and $g$ are differentiable functions, then

$$(f - g)'(x) = f'(x) - g'(x), \quad \text{that is,} \quad D_x[f(x) - g(x)] = D_x f(x) - D_x g(x).$$

First way, from the definition of the derivative:

$$(f - g)'(x) = \lim_{h \to 0} \frac{[f(x + h) - g(x + h)] - [f(x) - g(x)]}{h}$$

$$= \lim_{h \to 0} \left[ \frac{f(x + h) - f(x)}{h} - \frac{g(x + h) - g(x)}{h} \right] = f'(x) - g'(x),$$

where the last step uses the Main Limit Theorem for the difference of two limits.

Second way, using Theorem E (Sum Rule) and Theorem D (Constant Multiple Rule). Since $f - g = f + (-1)g$,

$$D_x[f - g] = D_x f + D_x[(-1)g] = D_x f + (-1)D_x g = D_x f - D_x g.$$

Both arguments give the same formula.
