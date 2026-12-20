---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q08"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 0.7, Problem Set 0.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-ps07"
question_number: 8
question_label: "8"
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "trigonometric-functions"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 58 / book p. 49)"
rubric_files: []
references:
  - kind: figure
    label: "Table in the margin of p. 42 used to construct Figure 6"
    source: "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf"
    page: 51
    excerpt: |
      | t | sin t | cos t |
      | --- | --- | --- |
      | 0 | 0 | 1 |
      | π/6 | 1/2 | √3/2 |
      | π/4 | √2/2 | √2/2 |
      | π/3 | √3/2 | 1/2 |
      | π/2 | 1 | 0 |
      | 2π/3 | √3/2 | −1/2 |
      | 3π/4 | √2/2 | −√2/2 |
      | 5π/6 | 1/2 | −√3/2 |
      | π | 0 | −1 |
has_diagram: false
---

## Problem

Verify the values of $\sin t$ and $\cos t$ in the table used to construct Figure 6.

## Hint

Use the $\pi/6$, $\pi/4$, and $\pi/3$ reference triangles for the first quadrant, then extend to the second quadrant with $\sin(\pi - t) = \sin t$ and $\cos(\pi - t) = -\cos t$.

## Solution

The unit-circle definitions give the first-quadrant entries:

- $t = 0$: the point is $(1, 0)$, so $\sin 0 = 0$ and $\cos 0 = 1$.
- $t = \pi/6$: the $30^\circ$-$60^\circ$ triangle has sides $1/2$ opposite the $30^\circ$ angle and $\sqrt{3}/2$ adjacent, so $\sin\frac{\pi}{6} = \frac{1}{2}$, $\cos\frac{\pi}{6} = \frac{\sqrt{3}}{2}$.
- $t = \pi/4$: the isosceles right triangle with hypotenuse 1 gives $\sin\frac{\pi}{4} = \cos\frac{\pi}{4} = \frac{\sqrt{2}}{2}$.
- $t = \pi/3$: swapping the roles of $\pi/6$ gives $\sin\frac{\pi}{3} = \frac{\sqrt{3}}{2}$, $\cos\frac{\pi}{3} = \frac{1}{2}$.
- $t = \pi/2$: the point is $(0, 1)$, so $\sin\frac{\pi}{2} = 1$ and $\cos\frac{\pi}{2} = 0$.

For the second quadrant use $\sin(\pi - t) = \sin t$ and $\cos(\pi - t) = -\cos t$:

- $t = 2\pi/3 = \pi - \pi/3$: $\sin\frac{2\pi}{3} = \frac{\sqrt{3}}{2}$, $\cos\frac{2\pi}{3} = -\frac{1}{2}$.
- $t = 3\pi/4 = \pi - \pi/4$: $\sin\frac{3\pi}{4} = \frac{\sqrt{2}}{2}$, $\cos\frac{3\pi}{4} = -\frac{\sqrt{2}}{2}$.
- $t = 5\pi/6 = \pi - \pi/6$: $\sin\frac{5\pi}{6} = \frac{1}{2}$, $\cos\frac{5\pi}{6} = -\frac{\sqrt{3}}{2}$.
- $t = \pi$: the point is $(-1, 0)$, so $\sin\pi = 0$ and $\cos\pi = -1$.

All nine rows of the table match these values, and each pair satisfies $\sin^2 t + \cos^2 t = 1$.
