---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q431
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.4"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps24
question_number: 31
question_label: '31'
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
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 127 / book p. 118)"
has_diagram: false
---

## Problem

Use the definition of the derivative to show that $D_x(\sin x^2) = 2x\cos x^2$.

## Hint

Form the difference quotient and use $\sin A - \sin B = 2\cos\dfrac{A + B}{2}\sin\dfrac{A - B}{2}$.

## Solution

By definition,
$$f'(x) = \lim_{h\to 0}\frac{\sin((x + h)^2) - \sin x^2}{h} = \lim_{h\to 0}\frac{\sin(x^2 + 2xh + h^2) - \sin x^2}{h}.$$

With $A = x^2 + 2xh + h^2$ and $B = x^2$,
$$\frac{A + B}{2} = x^2 + xh + \frac{h^2}{2}, \qquad \frac{A - B}{2} = xh + \frac{h^2}{2} = \frac{h(2x + h)}{2}.$$

So
$$\frac{\sin A - \sin B}{h} = 2\cos\left(x^2 + xh + \frac{h^2}{2}\right)\cdot\frac{\sin\left(\frac{h(2x + h)}{2}\right)}{h} = 2\cos\left(x^2 + xh + \frac{h^2}{2}\right)\cdot\frac{\sin\left(\frac{h(2x + h)}{2}\right)}{\frac{h(2x + h)}{2}}\cdot\frac{2x + h}{2}.$$

As $h \to 0$ we have $x^2 + xh + \dfrac{h^2}{2} \to x^2$, the angle $\dfrac{h(2x + h)}{2} \to 0$, and $\dfrac{\sin w}{w} \to 1$. Therefore
$$D_x(\sin x^2) = 2\cos x^2\cdot 1\cdot x = 2x\cos x^2.$$
