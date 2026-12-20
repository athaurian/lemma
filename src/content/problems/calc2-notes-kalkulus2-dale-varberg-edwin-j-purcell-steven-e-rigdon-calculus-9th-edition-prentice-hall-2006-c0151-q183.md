---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q183
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.1
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps31
question_number: 25
question_label: '25'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q183.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 163 / book p. 154)
has_diagram: false
---

## Problem

Identify the critical points and find the maximum value and minimum value on the given interval:
$$g(\theta) = \theta^2\sec\theta; \qquad I = \left[-\frac{\pi}{4},\frac{\pi}{4}\right]$$

## Hint

Factor $g'(\theta) = \theta\sec\theta\,(2+\theta\tan\theta)$ and check whether the second factor can vanish on $I$.

## Solution

$$
g'(\theta) = 2\theta\sec\theta + \theta^2\sec\theta\tan\theta = \theta\sec\theta\,(2+\theta\tan\theta).
$$

On $[-\pi/4,\pi/4]$, $\sec\theta \ne 0$ and $|\theta\tan\theta| \le \tfrac{\pi}{4} < 2$, so $2+\theta\tan\theta > 0$; hence the only critical point is $\theta = 0$. Values:

$$g(0) = 0, \qquad g\left(\pm\tfrac{\pi}{4}\right) = \frac{\pi^2}{16}\cdot\sqrt{2} = \frac{\pi^2\sqrt{2}}{16} \approx 0.872.$$

$$\boxed{\text{Maximum } \tfrac{\pi^2\sqrt{2}}{16} \text{ at } \theta = \pm\tfrac{\pi}{4}; \quad \text{minimum } 0 \text{ at } \theta = 0}$$

Critical point: $\theta = 0$.
