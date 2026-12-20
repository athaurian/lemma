---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q318"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 5 Applications of the Integral - Problem Set 5.1 - The Area of a Plane Region"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 38
question_label: "5.1 Exercise 38"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q318.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 281)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the area of the region trapped between $y = \sin x$ and $y = \frac{1}{2}$, $0 \le x \le 17\pi/6$.

## Hint

Find the crossings of $\sin x = \frac12$, note that the right endpoint $\frac{17\pi}{6}$ is itself a crossing two periods after $\frac{5\pi}{6}$, and sum the areas of the pieces between consecutive crossings.

## Solution

On $0 \le x \le \frac{17\pi}{6}$ the curves cross at $x = \frac{\pi}{6}, \frac{5\pi}{6}, \frac{13\pi}{6}$ (and $\frac{17\pi}{6}$ is the right endpoint). The region between the curves is the union of the pieces where one graph is above the other, so its area is
$$A = \int_{0}^{17\pi/6}\left|\sin x-\frac12\right|dx.$$
Piece by piece, with $\int\sin x\,dx = -\cos x$:
$$\left(\frac{\pi}{12}+\frac{\sqrt3}{2}-1\right) + \left(\sqrt3-\frac{\pi}{3}\right) + \left(\frac{2\pi}{3}+\sqrt3\right) + \left(\sqrt3-\frac{\pi}{3}\right) = \boxed{\frac{\pi}{12}+\frac{7\sqrt3}{2}-1}\approx 5.32.$$
(The two lobes where $\sin x \ge \frac12$ alone account for $2\sqrt3-\frac{2\pi}{3}\approx 1.37$.)
