---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q809
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.8"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps28
question_number: 9
question_label: '9'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q809.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 150 / book p. 141)"
references:
- kind: figure
  label: "Figure 9"
  source: "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf"
  page: 150
  excerpt: 'Hint: Refer to Figure 9 and use the fact that $V = \frac{1}{3}\pi r^2 h$.'
has_diagram: false
---

## Problem

Sand is pouring from a pipe at the rate of 16 cubic feet per second. If the falling sand forms a conical pile on the ground whose altitude is always $\frac{1}{4}$ the diameter of the base, how fast is the altitude increasing when the pile is 4 feet high? Hint: Refer to Figure 9 and use the fact that $V = \frac{1}{3}\pi r^2 h$.

## Hint

The altitude being a quarter of the diameter means $h = \frac{r}{2}$, so the volume depends only on the altitude $h$.

## Solution

Let $r$ be the radius of the base and $h$ the altitude. The diameter is $2r$, and the altitude is a quarter of it:
$$h = \frac{2r}{4} = \frac{r}{2}, \qquad r = 2h.$$
Then
$$V = \frac{1}{3}\pi r^2 h = \frac{1}{3}\pi(2h)^2 h = \frac{4}{3}\pi h^3.$$
Differentiating with respect to time,
$$\frac{dV}{dt} = 4\pi h^2\frac{dh}{dt}.$$
With $dV/dt = 16$ cubic feet per second and $h = 4$ feet,
$$16 = 4\pi(16)\frac{dh}{dt} = 64\pi\frac{dh}{dt}, \qquad \frac{dh}{dt} = \frac{1}{4\pi} \approx 0.0796.$$
The altitude is increasing at $\dfrac{1}{4\pi}$ feet per second, about $0.0796$ feet per second.
