---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q336
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.4
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps34
question_number: 40
question_label: '40'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q336.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 185 / book p. 176)
has_diagram: false
---

## Problem

A humidifier uses a rotating disk of radius $r$, which is partially submerged in water. The most evaporation occurs when the exposed wetted region (shown as the upper shaded region in Figure 26) is maximized. Show that this happens when $h$ (the distance from the center to the water) is equal to $r/\sqrt{1 + \pi^{2}}$.

## Hint

A point of the disk at distance $\rho$ from the center is wetted exactly when $\rho > h$. So the exposed wetted area is the part of the disk above the water line minus the circle of radius $h$.

## Solution

Let the water line lie at distance $h$ below the center, as in Figure 26. As the disk rotates, a point at distance $\rho$ from the center passes through the water exactly when $\rho > h$, so the dry region above the water is the circle of radius $h$, which is tangent to the water line. Hence the exposed wetted area is

$$A(h) = \left(\text{area of the disk above the line}\right) - \pi h^{2}.$$

The segment of the disk below the line has area $r^{2}\arccos\frac{h}{r} - h\sqrt{r^{2} - h^{2}}$, so

$$A(h) = \pi r^{2} - r^{2}\arccos\frac{h}{r} + h\sqrt{r^{2} - h^{2}} - \pi h^{2}.$$

Differentiating (with $\frac{d}{dh}\arccos\frac{h}{r} = -\frac{1}{\sqrt{r^{2} - h^{2}}}$),

$$A'(h) = \frac{r^{2}}{\sqrt{r^{2} - h^{2}}} + \sqrt{r^{2} - h^{2}} - \frac{h^{2}}{\sqrt{r^{2} - h^{2}}} - 2\pi h = 2\sqrt{r^{2} - h^{2}} - 2\pi h.$$

Setting $A'(h) = 0$ gives $\sqrt{r^{2} - h^{2}} = \pi h$, so

$$r^{2} = h^{2}(1 + \pi^{2}) \implies \boxed{h = \frac{r}{\sqrt{1 + \pi^{2}}}}.$$

Since $A''(h) = -\frac{2h}{\sqrt{r^{2} - h^{2}}} - 2\pi < 0$ for $h > 0$, this is the maximum.
