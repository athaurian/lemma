---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q337
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.4
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps34
question_number: 41
question_label: '41'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q337.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 185 / book p. 176)
has_diagram: false
---

## Problem

A metal rain gutter is to have 3-inch sides and a 3-inch horizontal bottom, the sides making an equal angle $\theta$ with the bottom (Figure 27). What should $\theta$ be in order to maximize the carrying capacity of the gutter? Note: $0 \le \theta \le \pi/2$.

## Hint

The cross-section is a trapezoid with height $3\sin\theta$ and top width $3 + 6\cos\theta$.

## Solution

Figure 27 shows the gutter cross-section: a 3-inch bottom, two 3-inch sides tilted by $\theta$ from the horizontal. The height is $3\sin\theta$ and the top opening is $3 + 2\cdot 3\cos\theta$. The carrying capacity is proportional to the trapezoid's area:

$$A(\theta) = \frac{3 + (3 + 6\cos\theta)}{2}\cdot 3\sin\theta = 9(1 + \cos\theta)\sin\theta.$$

$$A'(\theta) = 9\left[-\sin^{2}\theta + (1 + \cos\theta)\cos\theta\right] = 9(2\cos^{2}\theta + \cos\theta - 1) = 9(2\cos\theta - 1)(\cos\theta + 1).$$

Since $\cos\theta + 1 > 0$, the critical point is $\cos\theta = \frac{1}{2}$, that is $\theta = \frac{\pi}{3}$. Comparing $A(0) = 0$, $A\left(\frac{\pi}{3}\right) = \frac{27\sqrt{3}}{4}$ and $A\left(\frac{\pi}{2}\right) = 9$, the maximum is at

$$\boxed{\theta = \frac{\pi}{3}\ (60^{\circ})}.$$
