---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q542
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.8'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps68
question_number: 88
question_label: '88'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q542.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 382 / book p. 373)
has_diagram: false
---
## Problem

88. Express $d\theta/dt$ in terms of $x$, $dx/dt$, and the constants $a$ and $b$.

(a)

(b)

Figure description: in (a), a right triangle with a vertical side on the left, horizontal base $x$ and hypotenuse $b$ from the top of the vertical side to the right vertex. A segment $a$ runs from a lower point of the vertical side to the same right vertex, and $\theta$ is the angle between $a$ and $b$. In (b), a right triangle with a vertical side on the left and horizontal base split into $x$ (left part) and $a$ (right part). $b$ is drawn from the top vertex to the point between $x$ and $a$, the hypotenuse runs from the top vertex to the far right end, and $\theta$ is the angle between $b$ and the hypotenuse.

## Hint

In each figure, write $\theta$ as a difference of two angles determined by $x$, $a$ and $b$, then differentiate with respect to $t$ using the chain rule.

## Solution

(a) Let $O$ be the right vertex (the eye), $W$ the foot of the vertical side, $T$ the top of $b$ and $M$ the endpoint of $a$ on the vertical side. Then $OW = x$, $OT = b$, $OM = a$, and
$$\theta = \angle TOW - \angle MOW = \cos^{-1}\left(\frac{x}{b}\right) - \cos^{-1}\left(\frac{x}{a}\right).$$
Differentiating,
$$\frac{d\theta}{dx} = -\frac{1}{\sqrt{1-\frac{x^2}{b^2}}}\cdot\frac{1}{b} + \frac{1}{\sqrt{1-\frac{x^2}{a^2}}}\cdot\frac{1}{a} = -\frac{1}{\sqrt{b^2-x^2}} + \frac{1}{\sqrt{a^2-x^2}},$$
so
$$\frac{d\theta}{dt} = \left(\frac{1}{\sqrt{a^2-x^2}} - \frac{1}{\sqrt{b^2-x^2}}\right)\frac{dx}{dt}.$$

(b) Let the vertical side have length $h$, let $P$ be the point on the ground at distance $x$ from the wall and $Q$ the far point at distance $x+a$. Then $b = \sqrt{h^2+x^2}$ and
$$\theta = \tan^{-1}\left(\frac{x+a}{h}\right) - \tan^{-1}\left(\frac{x}{h}\right).$$
Here $h^2 = b^2-x^2$ also depends on $x$, with $h\frac{dh}{dx} = -x$. Differentiating,
$$\frac{d\theta}{dx} = \frac{h^2+x(x+a)}{h\left(h^2+(x+a)^2\right)} - \frac{1}{h}.$$
Using $h^2+x^2 = b^2$ and $h^2+(x+a)^2 = b^2+2ax+a^2$,
$$\frac{d\theta}{dx} = \frac{b^2+ax}{h(b^2+2ax+a^2)} - \frac{1}{h} = \frac{(b^2+ax)-(b^2+2ax+a^2)}{h(b^2+2ax+a^2)} = -\frac{a(x+a)}{h(b^2+2ax+a^2)}.$$
Hence
$$\frac{d\theta}{dt} = -\frac{a(x+a)}{\sqrt{b^2-x^2}\,(b^2+2ax+a^2)}\,\frac{dx}{dt}.$$
