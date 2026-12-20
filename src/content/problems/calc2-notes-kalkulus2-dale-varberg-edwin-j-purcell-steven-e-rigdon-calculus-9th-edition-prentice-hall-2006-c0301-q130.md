---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q130"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.6, Problem Set 5.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps56"
question_number: 31
question_label: "31"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q130.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 324)"
rubric_files: []
has_diagram: false
---

## Problem

A regular polygon $P$ of $2n$ sides is inscribed in a circle of radius $r$.

(a) Find the volume of the solid obtained when $P$ is revolved about one of its sides.

(b) Check your answer by letting $n \to \infty$.

## Hint

Use Pappus's Theorem. The area of a regular $2n$-gon is $n r^2\sin(\pi/n)$ and the distance from its center to a side is $r\cos(\pi/(2n))$.

## Solution

**(a)** A regular $2n$-gon inscribed in a circle of radius $r$ splits into $2n$ isosceles triangles with two sides $r$ and apex angle $\frac{2\pi}{2n} = \frac{\pi}{n}$, so its area is

$$A = 2n\cdot\frac{1}{2}r^2\sin\frac{\pi}{n} = n r^2\sin\frac{\pi}{n}.$$

Each side subtends a central angle $\frac{\pi}{n}$, so the distance from the center to a side is

$$d = r\cos\frac{\pi}{2n}.$$

Revolving about one side, the centroid (the center of the polygon) travels a circle of radius $d$. By Pappus's Theorem,

$$V = 2\pi d A = 2\pi n r^3 \cos\frac{\pi}{2n}\,\sin\frac{\pi}{n}.$$

**(b)** As $n \to \infty$,

$$n\sin\frac{\pi}{n} \to \pi, \qquad \cos\frac{\pi}{2n} \to 1,$$

so

$$V \to 2\pi r^3 \cdot \pi = 2\pi^2 r^3.$$

This is the volume of the torus obtained by revolving the disk of radius $r$ about a tangent line, which is what the polygon and its axis become in the limit. For example, for $n = 2$ the polygon is a square of side $\sqrt{2}r$ and the formula gives $V = 2\sqrt{2}\pi r^3$, which equals $\pi(\sqrt{2}r)^3$, the volume of the cylinder obtained by revolving the square about one side.

$$\boxed{V = 2\pi n r^3\cos\frac{\pi}{2n}\sin\frac{\pi}{n} \quad\to\quad 2\pi^2 r^3}$$
