---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q342
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.4
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps34
question_number: 46
question_label: '46'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q342.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 185 / book p. 176)
has_diagram: false
---

## Problem

Determine $\theta$ so that the area of the symmetric cross shown in Figure 31 is maximized. Then find this maximum area.

## Hint

The cross is inscribed in a circle of radius $a$, with its eight outer corners on the circle. If $\theta$ is the angle between an arm axis and the radius to a corner, the arm is $2a\sin\theta$ wide and $2a\cos\theta$ long.

## Solution

Let the circle have radius $a$ and let the cross be symmetric with its eight outer corners on the circle (Figure 31). Write $\theta$ for the angle between an arm axis and the radius drawn to an adjacent outer corner, so that each arm has half-width $w = a\sin\theta$ and half-length $L = a\cos\theta$, with $0 \le \theta \le \frac{\pi}{4}$.

The cross is the union of a vertical and a horizontal rectangle minus their overlap:

$$A(\theta) = 8Lw - 4w^{2} = 8a^{2}\sin\theta\cos\theta - 4a^{2}\sin^{2}\theta = 4a^{2}\sin\theta(2\cos\theta - \sin\theta).$$

$$A'(\theta) = 4a^{2}\left(2\cos 2\theta - \sin 2\theta\right) = 0 \implies \tan 2\theta = 2.$$

So $\sin 2\theta = \frac{2}{\sqrt{5}}$, $\cos 2\theta = \frac{1}{\sqrt{5}}$, and

$$\boxed{\theta = \frac{1}{2}\arctan 2 \approx 0.554\ \text{rad} \approx 31.7^{\circ}}.$$

Then

$$A_{max} = 4a^{2}\left(\sin 2\theta - \frac{1 - \cos 2\theta}{2}\right) = 4a^{2}\left(\frac{2}{\sqrt{5}} - \frac{1}{2} + \frac{1}{2\sqrt{5}}\right) = \boxed{2(\sqrt{5} - 1)a^{2}} \approx 2.472\,a^{2}.$$
