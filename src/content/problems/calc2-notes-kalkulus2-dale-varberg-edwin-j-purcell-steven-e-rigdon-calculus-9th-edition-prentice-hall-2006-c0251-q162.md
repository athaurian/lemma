---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q162"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.5 - The Mean Value Theorem for Integrals and the Use of Symmetry"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 56
question_label: "4.5 Exercise 56"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q162.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 259)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Integrals that occur frequently in applications are $\int_0^{2\pi}\cos^2x\,dx$ and $\int_0^{2\pi}\sin^2x\,dx$.

(a) Using a trigonometric identity, show that
$$\int_0^{2\pi}\left(\sin^2x+\cos^2x\right)dx = 2\pi.$$

(b) Show from graphical considerations that
$$\int_0^{2\pi}\cos^2x\,dx = \int_0^{2\pi}\sin^2x\,dx.$$

(c) Conclude that $\int_0^{2\pi}\cos^2x\,dx = \int_0^{2\pi}\sin^2x\,dx = \pi$.

## Hint

$\sin^2x+\cos^2x = 1$; the graphs of $\cos^2x$ and $\sin^2x$ are horizontal shifts of each other.

## Solution

(a) Since $\sin^2x+\cos^2x = 1$,
$$\int_0^{2\pi}\left(\sin^2x+\cos^2x\right)dx = \int_0^{2\pi}1\,dx = 2\pi.$$

(b) $\cos^2x = \sin^2\left(x+\frac{\pi}{2}\right)$: the graph of $\cos^2x$ is the graph of $\sin^2x$ shifted left by $\pi/2$. Over a full period $[0,2\pi]$ a horizontal shift does not change the area under the curve, so the two integrals are equal.

(c) Let $I$ be the common value. Then $2I = 2\pi$, so $I = \pi$:
$$\int_0^{2\pi}\cos^2x\,dx = \int_0^{2\pi}\sin^2x\,dx = \boxed{\pi}.$$
