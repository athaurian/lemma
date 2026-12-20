---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q366
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.4
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps34
question_number: 70
question_label: '70'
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
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 187 / book p. 178)
has_diagram: false
---

## Problem

Show that of all three-dimensional boxes with a given surface area, the cube has the greatest volume. Hint: The surface area is $S = 2(lw + lh + hw)$ and the volume is $V = lwh$. Let $a = lw$, $b = lh$, and $c = hw$. Use the previous problem to show that $(V^{2})^{1/3} \le S/6$. When does equality hold?

## Hint

With $a = lw$, $b = lh$, $c = hw$, note that $abc = (lwh)^{2} = V^{2}$ and $a + b + c = \frac{S}{2}$.

## Solution

Let the box have dimensions $l$, $w$, $h$, surface area $S = 2(lw + lh + hw)$, and volume $V = lwh$. Set

$$a = lw, \qquad b = lh, \qquad c = hw.$$

Then

$$abc = l^{2}w^{2}h^{2} = V^{2}, \qquad a + b + c = lw + lh + hw = \frac{S}{2}.$$

By Problem 69(c),

$$(abc)^{1/3} \le \frac{a + b + c}{3},$$

that is,

$$(V^{2})^{1/3} \le \frac{S}{6}.$$

Cubing gives $V^{2} \le \frac{S^{3}}{216}$, so

$$V \le \left(\frac{S}{6}\right)^{3/2}.$$

Equality holds exactly when $a = b = c$, that is $lw = lh = hw$, which (all sides positive) forces $l = w = h$. Hence the cube of side $\sqrt{\frac{S}{6}}$ has the greatest volume, $V = \left(\frac{S}{6}\right)^{3/2}$.
