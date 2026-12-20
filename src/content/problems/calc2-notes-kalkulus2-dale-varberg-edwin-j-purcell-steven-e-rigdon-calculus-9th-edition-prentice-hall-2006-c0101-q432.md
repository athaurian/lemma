---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q432
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.4"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps24
question_number: 32
question_label: '32'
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

Use the definition of the derivative to show that $D_x(\sin 5x) = 5\cos 5x$.

## Hint

Use $\sin A - \sin B = 2\cos\dfrac{A + B}{2}\sin\dfrac{A - B}{2}$ with $A = 5x + 5h$ and $B = 5x$.

## Solution

$$f'(x) = \lim_{h\to 0}\frac{\sin(5x + 5h) - \sin 5x}{h}.$$

With $A = 5x + 5h$ and $B = 5x$,
$$\frac{A + B}{2} = 5x + \frac{5h}{2}, \qquad \frac{A - B}{2} = \frac{5h}{2}.$$

So
$$\frac{\sin A - \sin B}{h} = 2\cos\left(5x + \frac{5h}{2}\right)\cdot\frac{\sin\left(\frac{5h}{2}\right)}{h} = 2\cos\left(5x + \frac{5h}{2}\right)\cdot\frac{\sin\left(\frac{5h}{2}\right)}{\frac{5h}{2}}\cdot\frac{5}{2}.$$

As $h \to 0$, $\cos\left(5x + \dfrac{5h}{2}\right) \to \cos 5x$ and $\dfrac{\sin w}{w} \to 1$ with $w = \dfrac{5h}{2}$. Hence
$$D_x(\sin 5x) = 2\cos 5x\cdot 1\cdot\frac{5}{2} = 5\cos 5x.$$
