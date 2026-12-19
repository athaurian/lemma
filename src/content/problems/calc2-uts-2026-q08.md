---
id: "calc2-uts-2026-q08"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "uts"
assessment_title: "UTS Kalkulus 2 (Semester Genap 2025/2026)"
paper_slug: "calc2-uts-2026"
question_number: 8
question_label: "8"
points: 10
language: "id"
topics:
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-uts-2026-q08.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(UTS)/CamScanner 07-07-2026 23.09.pdf (p. 9)"
rubric_files: []
has_diagram: true
---

## Problem

Tentukan persamaan elips horizontal dengan pusat $(5,1)$, diameter mayor sepanjang 10 unit dan diameter minor sepanjang 8 unit. Berikan sketsa dari elips berdasarkan deskripsi tersebut.

## Hint

For a horizontal ellipse with center $(h,k)$ the equation is $\frac{(x-h)^2}{a^2} + \frac{(y-k)^2}{b^2} = 1$ with $a > b$. The diameters are $2a$ and $2b$.

## Solution

A horizontal ellipse with center $(5,1)$ has equation
$$\frac{(x-5)^2}{a^2} + \frac{(y-1)^2}{b^2} = 1, \qquad a > b > 0.$$
The major diameter is $2a = 10$, giving $a = 5$, and the minor diameter is $2b = 8$, giving $b = 4$. Hence
$$\boxed{\frac{(x-5)^2}{25} + \frac{(y-1)^2}{16} = 1}.$$

**Sketch.** The center is $(5,1)$. The vertices on the major axis are $(0,1)$ and $(10,1)$, and the covertices on the minor axis are $(5,-3)$ and $(5,5)$. Also $c^2 = a^2 - b^2 = 25 - 16 = 9$, which gives $c = 3$ and foci $(2,1)$ and $(8,1)$. The ellipse is wider than it is tall.

![Horizontal ellipse centered at (5, 1) with vertices (0, 1) and (10, 1), covertices (5, -3) and (5, 5), and foci (2, 1) and (8, 1)](/diagrams/calc2-uts-2026-q08-fig1.svg)
