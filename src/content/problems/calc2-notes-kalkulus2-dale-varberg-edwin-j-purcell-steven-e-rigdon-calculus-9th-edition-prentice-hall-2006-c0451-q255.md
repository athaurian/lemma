---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q255"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.2 - Infinite Series"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 29
question_label: "9.2 Exercise 29"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q255.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 470)"
rubric_files: []
has_diagram: true
has_illegible: false
---
## Problem

29. Assume that square $ABCD$ (Figure 2) has sides of length 1 and that $E$, $F$, $G$, and $H$ are the midpoints of the sides. If the indicated pattern is continued indefinitely, what will be the area of the painted region?

![Four nested squares with the corner triangle painted at each stage](/diagrams/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q255-fig1.svg)

## Hint

Each inscribed square has half the area of the one before, and each painted triangle is one eighth of its square.

## Solution

Joining the midpoints of a square of side $1$ gives a square of side $\frac{\sqrt{2}}{2}$, hence of area $\frac{1}{2}$. Repeating, the squares have areas

$$1, \frac{1}{2}, \frac{1}{4}, \frac{1}{8}, \ldots$$

The painted triangle at each stage is the corner triangle cut off by an inscribed square. Its legs are two half-sides, so for the first square

$$[\triangle GFC] = \frac{1}{2}\cdot\frac{1}{2}\cdot\frac{1}{2} = \frac{1}{8},$$

which is one eighth of the square's area. Since each later square has half the area of the previous one, the painted triangles have areas

$$\frac{1}{8} + \frac{1}{16} + \frac{1}{32} + \cdots = \frac{1/8}{1-1/2} = \frac{1}{4}.$$

The painted region has area $\frac{1}{4}$.
