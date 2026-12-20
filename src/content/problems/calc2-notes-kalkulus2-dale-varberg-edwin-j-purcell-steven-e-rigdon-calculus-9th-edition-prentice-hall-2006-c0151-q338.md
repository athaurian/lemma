---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q338
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.4
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps34
question_number: 42
question_label: '42'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q338.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 185 / book p. 176)
has_diagram: false
---

## Problem

A huge conical tank is to be made from a circular piece of sheet metal of radius 10 meters by cutting out a sector with vertex angle $\theta$ and then welding together the straight edges of the remaining piece (Figure 28). Find $\theta$ so that the resulting cone has the largest possible volume.

## Hint

The remaining sector has angle $2\pi - \theta$, giving a cone of slant height 10 and base radius $\rho = \frac{10(2\pi - \theta)}{2\pi}$.

## Solution

After removing the sector $\theta$, the remaining sector has angle $2\pi - \theta$ and radius 10. It forms a cone whose base circumference is $10(2\pi - \theta)$, so the base radius is

$$\rho = \frac{10(2\pi - \theta)}{2\pi}.$$

The slant height is 10, so the height is $h = \sqrt{100 - \rho^{2}}$ and

$$V = \frac{\pi}{3}\rho^{2}\sqrt{100 - \rho^{2}}.$$

Maximize $g(\rho) = \rho^{4}(100 - \rho^{2})$ (the square of the volume up to constants):

$$g'(\rho) = \rho^{3}(400 - 6\rho^{2}) = 0 \implies \rho^{2} = \frac{200}{3}.$$

Thus $2\pi - \theta = 2\pi\cdot\frac{\rho}{10} = 2\pi\sqrt{\frac{2}{3}}$, and

$$\boxed{\theta = 2\pi\left(1 - \sqrt{\frac{2}{3}}\right) \approx 1.153\ \text{rad} \approx 66.1^{\circ}}.$$
