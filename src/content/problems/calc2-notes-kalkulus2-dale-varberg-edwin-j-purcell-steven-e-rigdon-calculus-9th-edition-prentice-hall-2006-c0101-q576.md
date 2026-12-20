---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q576
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.5"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps25
question_number: 76
question_label: '76'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q576.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 133 / book p. 124)"
references:
- kind: figure
  label: "Figure 6"
  source: "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf"
  page: 134
  excerpt: "Figure 6"
has_diagram: false
---

## Problem

An isosceles triangle is topped by a semicircle, as shown in Figure 6. Let $D$ be the area of triangle $AOB$ and $E$ be the area of the shaded region. Find a formula for $D/E$ in terms of $t$ and then calculate

$$\lim_{t \to 0}\frac{D}{E} \quad \text{and} \quad \lim_{t \to \pi}\frac{D}{E}.$$

## Hint

Let $r$ be the radius of the semicircle. The base of triangle $AOB$ is the diameter $2r$ and its apex angle at $O$ is $t$, so its height is $r\cot(t/2)$. The shaded region is the semicircle plus the triangle.

## Solution

Let $r$ be the radius of the semicircle, so $AB = 2r$ and $t = \angle AOB$. The triangle $AOB$ is isosceles, so the altitude from $O$ to $AB$ bisects the apex angle and the base. From the right triangle with angle $t/2$ and opposite side $r$,

$$h = r\cot\frac{t}{2},$$

hence

$$D = \frac{1}{2}(2r)\left(r\cot\frac{t}{2}\right) = r^2\cot\frac{t}{2}.$$

The shaded region is the whole figure, semicircle plus triangle:

$$E = \frac{\pi r^2}{2} + r^2\cot\frac{t}{2}.$$

Therefore

$$\frac{D}{E} = \frac{r^2\cot(t/2)}{\frac{\pi r^2}{2} + r^2\cot(t/2)} = \frac{2\cot(t/2)}{\pi + 2\cot(t/2)}.$$

As $t \to 0$, $\cot(t/2) \to \infty$, so the ratio tends to $1$:

$$\lim_{t \to 0}\frac{D}{E} = 1.$$

As $t \to \pi$, $\cot(t/2) \to 0$, so

$$\lim_{t \to \pi}\frac{D}{E} = 0.$$
