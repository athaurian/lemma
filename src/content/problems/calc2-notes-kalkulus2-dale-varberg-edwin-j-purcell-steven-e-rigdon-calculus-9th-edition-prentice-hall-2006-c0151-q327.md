---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q327
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.4
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps34
question_number: 31
question_label: '31'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q327.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 184 / book p. 175)
has_diagram: false
---

## Problem

An observatory is to be in the form of a right circular cylinder surmounted by a hemispherical dome. If the hemispherical dome costs twice as much per square foot as the cylindrical wall, what are the most economical proportions for a given volume?

## Hint

Minimize $C = c\,2\pi rh + 2c\,2\pi r^{2}$ subject to $V = \pi r^{2}h + \frac{2}{3}\pi r^{3}$.

## Solution

Let the cylinder have radius $r$ and height $h$. Then

$$V = \pi r^{2}h + \frac{2}{3}\pi r^{3}.$$

Taking the wall cost as $c$ per square foot, the dome costs $2c$, so

$$C = c(2\pi rh) + 2c(2\pi r^{2}) = 2\pi c(rh + 2r^{2}).$$

From the volume constraint, $h = \frac{V}{\pi r^{2}} - \frac{2r}{3}$, hence

$$\frac{C}{2\pi c} = rh + 2r^{2} = \frac{V}{\pi r} - \frac{2r^{2}}{3} + 2r^{2} = \frac{V}{\pi r} + \frac{4r^{2}}{3}.$$

Differentiating with respect to $r$,

$$-\frac{V}{\pi r^{2}} + \frac{8r}{3} = 0 \implies r^{3} = \frac{3V}{8\pi}.$$

Then

$$h = \frac{V}{\pi r^{2}} - \frac{2r}{3} = \frac{8r}{3} - \frac{2r}{3} = 2r,$$

so the most economical proportions are

$$\boxed{h = 2r,}$$

that is, the cylinder's height equals its diameter (and the dome's radius is the same $r$).
