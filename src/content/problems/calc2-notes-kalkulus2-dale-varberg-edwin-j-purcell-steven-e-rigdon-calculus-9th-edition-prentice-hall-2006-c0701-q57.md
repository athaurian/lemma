---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q57"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 24
question_label: "13.5 Exercise 24"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q57.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 709)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Show that the moment of inertia of a homogeneous rectangular lamina with sides of length $a$ and $b$ about a perpendicular axis through its center of mass is

$$I = \frac{1}{12}(a^3b+ab^3)$$

Here $k$ is the constant density.

## Hint

Center the rectangle at the origin and use $I_z=\iint(x^2+y^2)k\,dA$ over $[-a/2,a/2]\times[-b/2,b/2]$.

## Solution

Place the rectangle as $-\frac{a}{2}\le x\le\frac{a}{2}$, $-\frac{b}{2}\le y\le\frac{b}{2}$. Then $$I_z=k\int_{-b/2}^{b/2}\int_{-a/2}^{a/2}(x^2+y^2)\,dx\,dy = k\left[b\cdot\frac{a^3}{12}+a\cdot\frac{b^3}{12}\right] = \frac{k}{12}\left(a^3b+ab^3\right).$$
