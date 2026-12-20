---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q333
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.4
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps34
question_number: 37
question_label: '37'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q333.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 184 / book p. 175)
has_diagram: false
---

## Problem

Of all right circular cylinders with a given surface area, find the one with the maximum volume. Note: The ends of the cylinders are closed.

## Hint

With surface area $S = 2\pi r^{2} + 2\pi rh$, write $V = \pi r^{2}h$ in terms of $r$ alone.

## Solution

The total surface area (ends closed) is

$$S = 2\pi r^{2} + 2\pi rh \implies h = \frac{S - 2\pi r^{2}}{2\pi r}.$$

Then

$$V = \pi r^{2}h = \frac{r}{2}\left(S - 2\pi r^{2}\right) = \frac{Sr}{2} - \pi r^{3}.$$

$$V'(r) = \frac{S}{2} - 3\pi r^{2} = 0 \implies r = \sqrt{\frac{S}{6\pi}}.$$

Since $V''(r) = -6\pi r < 0$, this is the maximum. Then $h = \frac{S - 2\pi r^{2}}{2\pi r} = 2r$, so

$$\boxed{\text{height } h = 2r \ \text{(height equals diameter)},}$$

with maximum volume

$$V = 2\pi r^{3} = 2\pi\left(\frac{S}{6\pi}\right)^{3/2} = \frac{S^{3/2}}{3\sqrt{6\pi}}.$$
