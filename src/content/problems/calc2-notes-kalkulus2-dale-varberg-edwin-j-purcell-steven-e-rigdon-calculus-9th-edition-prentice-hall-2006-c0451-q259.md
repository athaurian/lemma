---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q259"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.2 - Infinite Series"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 33
question_label: "9.2 Exercise 33"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q259.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 471)"
rubric_files: []
has_diagram: true
diagram_fallback: true
has_illegible: false
audit_notes:
  - "The Koch snowflake stages are drawn from a recursive curve replacement, so the source figure is used as a monochrome raster crop instead of TikZ."
---
## Problem

33. The Koch snowflake is formed as follows. Begin with an equilateral triangle, which we'll assume has sides of length 9. On each side, replace the middle third with two sides of an equilateral triangle having sides of length 3. Then on each of these 12 sides replace the middle third with two sides of an equilateral triangle having sides of length 1. The Koch snowflake is the result of continuing this process indefinitely. The first four stages are shown in Figure 6.

(a) Find the perimeter of the Koch snowflake or show that it is infinite.

(b) Find the area of the Koch snowflake or show that it is infinite.

![First four stages of the Koch snowflake](/diagrams/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q259-fig1-fallback.png)

## Hint

At each stage the perimeter is multiplied by $\frac{4}{3}$, while the added area is a geometric series with ratio $\frac{4}{9}$.

## Solution

**(a)** Start: $3$ sides of length $9$, perimeter $P_0 = 27$. Each stage replaces every side by $4$ sides of one third the length, so the perimeter is multiplied by $4\cdot\frac{1}{3} = \frac{4}{3}$:

$$P_n = 27\left(\frac{4}{3}\right)^{n} \longrightarrow \infty.$$

The perimeter is infinite.

**(b)** The initial triangle has area $A_0 = \frac{\sqrt{3}}{4}\cdot 9^2 = \frac{81\sqrt{3}}{4}$. At stage $n$ the number of added equilateral triangles is $3\cdot 4^{n-1}$ and each has side $\frac{9}{3^{n}}$, so the area added at stage $n$ is

$$3\cdot 4^{n-1}\cdot\frac{\sqrt{3}}{4}\left(\frac{9}{3^{n}}\right)^{2} = \frac{81\sqrt{3}}{4}\cdot 3\cdot\frac{4^{n-1}}{9^{n}} = A_0\cdot\frac{1}{3}\left(\frac{4}{9}\right)^{n-1}.$$

Summing,

$$A = A_0\left[1 + \frac{1}{3}\left(1 + \frac{4}{9} + \left(\frac{4}{9}\right)^{2} + \cdots\right)\right] = A_0\left(1 + \frac{1}{3}\cdot\frac{1}{1-\frac{4}{9}}\right) = A_0\left(1 + \frac{3}{5}\right) = \frac{8}{5}A_0.$$

Numerically,

$$A = \frac{8}{5}\cdot\frac{81\sqrt{3}}{4} = \frac{162\sqrt{3}}{5} \approx 56.12.$$

The area is finite, $\frac{162\sqrt{3}}{5}$, even though the perimeter is infinite.
