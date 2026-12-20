---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q180"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 28
question_label: "13.8 Exercise 28"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q180.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 727)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

All spheres in this problem have radius $a$, constant density $k$, and mass $m$. Find in terms of $a$ and $m$ the moment of inertia of each of the following:

(a) A solid sphere about a diameter
(b) A solid sphere about a tangent line to its boundary (the Parallel Axis Theorem holds also for solids, see Problem 28 of Section 13.5)
(c) The two-sphere solid of Figure 10 about the $z$-axis

## Hint

For a sphere of mass $m$ and radius $a$, $I_{\text{diameter}} = \frac{2}{5}ma^2$. Use the Parallel Axis Theorem for (b) and (c), where in Figure 10 each sphere is centered on the $y$-axis at distance $b$ from the origin.

## Solution

First note that for a solid sphere of radius $a$ and density $k$,

$$I_{\text{diameter}} = \iiint (x^2+y^2)\,dm = k\cdot\frac{8\pi a^5}{15} = \frac{2}{5}ma^2,$$

since $m = \frac{4\pi a^3 k}{3}$.

**(a)** $I = \frac{2}{5}ma^2$.

**(b)** A tangent line is parallel to a diameter at distance $a$, so by the Parallel Axis Theorem $I = \frac{2}{5}ma^2 + ma^2 = \frac{7}{5}ma^2$.

**(c)** In Figure 10 the two spheres are centered on the $y$-axis at $y = -b$ and $y = b$, so each center is at distance $b$ from the $z$-axis. For one sphere, $I_z = \frac{2}{5}ma^2 + mb^2$. For the two-sphere solid,

$$I_z = 2\left(\frac{2}{5}ma^2 + mb^2\right) = \frac{4}{5}ma^2 + 2mb^2.$$
