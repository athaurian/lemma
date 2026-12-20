---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q340
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.4
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps34
question_number: 44
question_label: '44'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q340.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 185 / book p. 176)
has_diagram: false
---

## Problem

I have enough pure silver to coat 1 square meter of surface area. I plan to coat a sphere and a cube. What dimensions should they be if the total volume of the silvered solids is to be a maximum? A minimum? (Allow the possibility of all the silver going onto one solid.)

## Hint

Maximize $V = \frac{4}{3}\pi r^{3} + s^{3}$ subject to $4\pi r^{2} + 6s^{2} = 1$.

## Solution

Let the sphere have radius $r$ and the cube edge $s$. The constraint is

$$4\pi r^{2} + 6s^{2} = 1,$$

and $V = \frac{4}{3}\pi r^{3} + s^{3}$. Differentiating the constraint, $8\pi r\,dr + 12s\,ds = 0$, and $dV = 4\pi r^{2}dr + 3s^{2}ds = 0$ at an interior extremum. Substituting $dr = -\frac{3s}{2\pi r}ds$ into $dV = 0$:

$$4\pi r^{2}\left(-\frac{3s}{2\pi r}\right) + 3s^{2} = -6rs + 3s^{2} = 0 \implies s = 2r.$$

Then $4\pi r^{2} + 24r^{2} = 1$, so

$$r = \frac{1}{2\sqrt{\pi + 6}}, \qquad s = \frac{1}{\sqrt{\pi + 6}}, \qquad V = \frac{1}{6\sqrt{\pi + 6}} \approx 0.054.$$

The endpoint values are larger: all silver on the cube gives $V = \frac{1}{6\sqrt{6}} \approx 0.068$, and all on the sphere gives $V = \frac{1}{6\sqrt{\pi}} \approx 0.094$. Therefore

$$\boxed{\text{maximum: all silver on the sphere, } r = \frac{1}{2\sqrt{\pi}}, \ s = 0,}$$

$$\boxed{\text{minimum: } r = \frac{1}{2\sqrt{\pi + 6}}, \ s = \frac{1}{\sqrt{\pi + 6}}}.$$
