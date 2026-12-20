---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q268"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Review Preview Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 24
question_label: "Chapter 14 Review Preview Problem 24"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q268.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 739)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the surface area of that part of the paraboloid $z = 144 - x^2 - y^2$ that lies above the plane $z = 36$.

## Hint

Above $z = 36$ means $x^2 + y^2 \le 108$. Use $S = \iint\sqrt{1 + z_x^2 + z_y^2}\,dA$ with polar coordinates.

## Solution

The paraboloid meets $z = 36$ where $144 - x^2 - y^2 = 36$, that is, $x^2 + y^2 = 108$, so the region is the disk $r \le 6\sqrt{3}$.

With $z = 144 - x^2 - y^2$, $z_x = -2x$ and $z_y = -2y$, so

$$S = \iint_D \sqrt{1 + 4x^2 + 4y^2}\,dA = \int_0^{2\pi}\int_0^{6\sqrt{3}} r\sqrt{1 + 4r^2}\,dr\,d\theta.$$

Substitute $u = 1 + 4r^2$, $du = 8r\,dr$:

$$S = 2\pi\cdot\frac{1}{8}\cdot\frac{2}{3}\left[(1+4r^2)^{3/2}\right]_0^{6\sqrt{3}} = \frac{\pi}{6}\left(433^{3/2} - 1\right) = \boxed{\frac{\pi}{6}\left(433\sqrt{433} - 1\right)}.$$
