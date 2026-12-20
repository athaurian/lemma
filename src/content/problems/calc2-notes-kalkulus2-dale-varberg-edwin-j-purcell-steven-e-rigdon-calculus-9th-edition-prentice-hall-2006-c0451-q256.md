---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q256"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.2 - Infinite Series"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 30
question_label: "9.2 Exercise 30"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q256.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 470)"
rubric_files: []
has_diagram: true
diagram_fallback: true
has_illegible: false
audit_notes:
  - "The figure is a recursive grid fractal with four stages, so the source figure is used as a monochrome raster crop instead of TikZ."
---
## Problem

30. If the pattern shown in Figure 3 is continued indefinitely, what fraction of the original square will eventually be painted?

![Four stages of a square grid with the central ninth painted recursively](/diagrams/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q256-fig1-fallback.png)

## Hint

Track the fraction that stays unpainted: each stage subdivides every unpainted square into nine and paints its center.

## Solution

At the first stage the square is divided into a $3 \times 3$ grid and the center square is painted, so $\frac{1}{9}$ is painted and $\frac{8}{9}$ remains unpainted.

At the next stage every unpainted square is again divided into nine equal squares and its center is painted. Each unpainted square of area $A$ loses $\frac{A}{9}$, so it keeps $\frac{8}{9}A$. Hence after $n$ stages the unpainted area is

$$\left(\frac{8}{9}\right)^{n}.$$

Since $\frac{8}{9} < 1$, this tends to $0$ as $n \to \infty$. Therefore the painted fraction tends to

$$1 - \lim_{n \to \infty}\left(\frac{8}{9}\right)^{n} = 1.$$

The entire square is eventually painted, except for a leftover fractal set (the Sierpinski carpet) whose area is $0$.
