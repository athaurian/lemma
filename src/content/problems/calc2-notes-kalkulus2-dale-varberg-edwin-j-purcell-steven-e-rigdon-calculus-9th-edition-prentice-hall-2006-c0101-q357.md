---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q357
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.3"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps23
question_number: 57
question_label: '57'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q357.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 123 / book p. 114)"
references:
  - kind: figure
    label: "Figure 4"
    source: "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf"
    page: 123
    excerpt: "See Figure 4."
has_diagram: false
---

## Problem

There are two tangent lines to the curve $y = 4x - x^2$ that go through $(2, 5)$. Find the equations of both of them. Hint: Let $(x_0, y_0)$ be a point of tangency. Find two conditions that $(x_0, y_0)$ must satisfy. See Figure 4.

## Hint

At the point of tangency the point lies on the curve, and the slope of the curve equals the slope of the line joining it to $(2, 5)$.

## Solution

Let $(x_0, y_0)$ be a point of tangency. Then $y_0 = 4x_0 - x_0^2$, and the slope there is $4 - 2x_0$. Since the tangent line passes through $(2, 5)$,

$$4 - 2x_0 = \frac{5 - y_0}{2 - x_0} = \frac{5 - 4x_0 + x_0^2}{2 - x_0}.$$

Multiplying both sides by $2 - x_0$:

$$(4 - 2x_0)(2 - x_0) = x_0^2 - 4x_0 + 5 \Rightarrow 8 - 8x_0 + 2x_0^2 = x_0^2 - 4x_0 + 5 \Rightarrow x_0^2 - 4x_0 + 3 = 0.$$

So $x_0 = 1$ or $x_0 = 3$, with tangency points $(1, 3)$ and $(3, 3)$ and slopes $2$ and $-2$. The two tangent lines are

$$y - 5 = 2(x - 2) \quad \text{and} \quad y - 5 = -2(x - 2),$$

that is, $y = 2x + 1$ and $y = -2x + 9$.
