---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q749
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.7"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps27
question_number: 49
question_label: '49'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q749.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 144 / book p. 135)"
references:
- kind: figure
  label: "Figure 5"
  source: "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf"
  page: 144
  excerpt: "Figure 5"
has_diagram: false
---

## Problem

49. How high $h$ must the light bulb in Figure 5 be if the point $(1.25, 0)$ is on the edge of the illuminated region?

## Hint

The edge ray from the bulb through $(1.25, 0)$ is tangent to the circle $x^2 + y^2 = 1$, so its distance from the origin is $1$.

## Solution

From Figure 5 the bulb sits on the vertical line $x = -2$ at height $h$, so it is at $(-2, h)$. The edge ray passes through $\left(\dfrac{5}{4}, 0\right)$.

The line through $(-2, h)$ and $\left(\dfrac{5}{4}, 0\right)$ has slope

$$m = \frac{0 - h}{\frac{5}{4} + 2} = -\frac{4h}{13},$$

so its equation is $y = -\dfrac{4h}{13}\left(x - \dfrac{5}{4}\right)$, or

$$4hx + 13y - 5h = 0.$$

The ray is tangent to the unit circle, so the distance from the origin to this line equals $1$:

$$\frac{\left|-5h\right|}{\sqrt{(4h)^2 + 13^2}} = 1 \iff \frac{5h}{\sqrt{16h^2 + 169}} = 1.$$

Squaring both sides:

$$25h^2 = 16h^2 + 169 \iff 9h^2 = 169 \iff h = \frac{13}{3}.$$
