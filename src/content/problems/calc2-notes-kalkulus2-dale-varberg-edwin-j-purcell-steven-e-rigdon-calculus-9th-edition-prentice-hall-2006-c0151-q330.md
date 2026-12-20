---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q330
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.4
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps34
question_number: 34
question_label: '34'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q330.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 184 / book p. 175)
has_diagram: false
---

## Problem

A fence $h$ feet high runs parallel to a tall building and $w$ feet from it (Figure 23). Find the length of the shortest ladder that will reach from the ground across the top of the fence to the wall of the building.

## Hint

If the ladder makes angle $\theta$ with the ground, its length is $w\sec\theta + h\csc\theta$.

## Solution

Let $\theta$ be the angle the ladder makes with the ground (Figure 23). The foot of the ladder is $h\cot\theta$ feet from the fence, so the horizontal run to the building is $h\cot\theta + w$ and the ladder length is $L = \frac{h\cot\theta + w}{\cos\theta}$:

$$L(\theta) = w\sec\theta + h\csc\theta, \qquad 0 < \theta < \frac{\pi}{2}.$$

$$L'(\theta) = w\sec\theta\tan\theta - h\csc\theta\cot\theta = 0 \implies w\frac{\sin\theta}{\cos^{2}\theta} = h\frac{\cos\theta}{\sin^{2}\theta} \implies \tan^{3}\theta = \frac{h}{w}.$$

So $\tan\theta = \frac{h^{1/3}}{w^{1/3}}$. Writing $u = h^{1/3}$ and $v = w^{1/3}$ gives $\sin\theta = \frac{u}{\sqrt{u^{2} + v^{2}}}$ and $\cos\theta = \frac{v}{\sqrt{u^{2} + v^{2}}}$, hence

$$L = w\sec\theta + h\csc\theta = \frac{w\sqrt{u^{2}+v^{2}}}{v} + \frac{h\sqrt{u^{2}+v^{2}}}{u} = \frac{v^{3}\sqrt{u^{2}+v^{2}}}{v} + \frac{u^{3}\sqrt{u^{2}+v^{2}}}{u} = (u^{2}+v^{2})^{3/2}.$$

Therefore the shortest ladder has length

$$\boxed{L = \left(h^{2/3} + w^{2/3}\right)^{3/2}}.$$
