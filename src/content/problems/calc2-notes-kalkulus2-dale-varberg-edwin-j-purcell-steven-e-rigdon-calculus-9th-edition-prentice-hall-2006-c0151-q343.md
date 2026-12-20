---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q343
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.4
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps34
question_number: 47
question_label: '47'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q343.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 185 / book p. 176)
has_diagram: false
---

## Problem

A clock has hour and minute hands of lengths $h$ and $m$, respectively, with $h \le m$. We wish to study this clock at times between 12:00 and 12:30. Let $\theta$, $\phi$, and $L$ be as in Figure 32 and note that $\theta$ increases at a constant rate. By the Law of Cosines,

$$L = L(\theta) = (h^{2} + m^{2} - 2hm\cos\theta)^{1/2}, \text{ and so}$$

$$L'(\theta) = hm(h^{2} + m^{2} - 2hm\cos\theta)^{-1/2}\sin\theta$$

(a) For $h = 3$ and $m = 5$, determine $L'$, $L$, and $\phi$ at the instant when $L'$ is largest.

(b) Rework part (a) when $h = 5$ and $m = 13$.

(c) Based on parts (a) and (b), make conjectures about the values of $L'$, $L$, and $\phi$ at the instant when the tips of the hands are separating most rapidly.

(d) Try to prove your conjectures.

## Hint

Maximize $L'$ by setting $L'' = 0$. In Figure 32, $\phi$ is the angle at the tip of the hour hand between the hour hand and the segment $L$.

## Solution

(a) $h = 3$, $m = 5$:

$$L''(\theta) = hm\frac{(h^{2} + m^{2} - 2hm\cos\theta)\cos\theta - hm\sin^{2}\theta}{(h^{2} + m^{2} - 2hm\cos\theta)^{3/2}}.$$

The numerator vanishes when $hm\cos^{2}\theta - (h^{2} + m^{2})\cos\theta + hm = 0$, whose roots are $\cos\theta = \frac{h}{m}$ and $\cos\theta = \frac{m}{h} > 1$. So $\cos\theta = \frac{3}{5}$, $\theta \approx 53.13^{\circ}$, and

$$L = \sqrt{h^{2} + m^{2} - 2hm\cdot\frac{h}{m}} = \sqrt{m^{2} - h^{2}} = 4,$$

$$L' = \frac{hm\sin\theta}{L} = \frac{15\cdot\frac{4}{5}}{4} = 3.$$

By the Law of Sines, $\sin\phi = \frac{m\sin\theta}{L} = \frac{5\cdot\frac{4}{5}}{4} = 1$, so $\phi = 90^{\circ}$.

(b) $h = 5$, $m = 13$: $\cos\theta = \frac{5}{13}$, $\theta \approx 67.38^{\circ}$, $L = \sqrt{169 - 25} = 12$, $L' = \frac{65\cdot\frac{12}{13}}{12} = 5$, and $\sin\phi = \frac{13\cdot\frac{12}{13}}{12} = 1$, so $\phi = 90^{\circ}$.

(c) Conjecture: at the instant of fastest separation,

$$L' = h, \qquad L = \sqrt{m^{2} - h^{2}}, \qquad \phi = 90^{\circ}, \qquad \cos\theta = \frac{h}{m}.$$

(d) With $\cos\theta = \frac{h}{m}$ (the only admissible root of $L'' = 0$):

$$L^{2} = h^{2} + m^{2} - 2hm\cdot\frac{h}{m} = m^{2} - h^{2},$$

$$L' = \frac{hm\sqrt{1 - h^{2}/m^{2}}}{\sqrt{m^{2} - h^{2}}} = h,$$

$$\sin\phi = \frac{m\sin\theta}{L} = \frac{\sqrt{m^{2} - h^{2}}}{\sqrt{m^{2} - h^{2}}} = 1 \implies \phi = 90^{\circ}.$$

Since $L' = 0$ at $\theta = 0$ and $L' = 0$ again at $\theta = \pi$, this critical point gives the maximum.
