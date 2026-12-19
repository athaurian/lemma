---
id: "calc2-quiz-08-q03"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Kuis 8 Kalkulus 2 (22 Mei 2026) - Integral Lipat (Kode A dan B)"
paper_slug: "calc2-quiz-08"
question_number: 3
question_label: "A-3"
points: 35
language: "id"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Kalku2/Kuis/Solusi kuis 8 Kode A.pdf (p. 5)"
rubric_files:
  - "npc-guide/semester-2/Kalku2/Kuis/Solusi kuis 8 Kode A.pdf (pp. 5-6)"
has_diagram: false
audit_notes:
  - "Rubric-only unit: no question paper exists, so the problem statement is recovered from the solution sheet, which prints it above its solution."
  - "Kode A and Kode B are two versions of one quiz, filed together under labels A-1 to A-3 and B-1 to B-3."
  - "Academic year and term inferred from the printed date (22 Mei 2026) as 2025/2026 Even."
---

## Problem

Evaluasilah integral lipat tiga berikut dalam koordinat kartesius:

$$\iiint_E (x + y + z)\,dV$$

di mana $E$ adalah tetrahedron di oktan pertama ($x \ge 0$, $y \ge 0$, $z \ge 0$) yang dibatasi dari atas oleh permukaan $x + y + z = 2$.

## Hint

The tetrahedron is the region $x \ge 0$, $y \ge 0$, $z \ge 0$, $x + y + z \le 2$. Project it onto the $xy$-plane, a triangle, and set up the bounds in the order $dz\,dy\,dx$.

## Solution

In the first octant, $E = \{(x,y,z) : 0 \le x \le 2,\ 0 \le y \le 2-x,\ 0 \le z \le 2-x-y\}$. Therefore

$$I = \int_0^2 \int_0^{2-x} \int_0^{2-x-y} (x+y+z)\,dz\,dy\,dx.$$

The inner integral is

$$\int_0^{2-x-y}(x+y+z)\,dz = \left[(x+y)z + \frac{1}{2}z^{2}\right]_{z=0}^{z=2-x-y} = (x+y)(2-x-y) + \frac{1}{2}(2-x-y)^{2}.$$

Writing $c = x+y$,

$$c(2-c) + \frac{1}{2}(2-c)^{2} = 2c - c^{2} + \frac{1}{2}(4 - 4c + c^{2}) = 2 - \frac{1}{2}c^{2},$$

so the middle integral is

$$\int_0^{2-x} \left(2 - \frac{1}{2}(x+y)^{2}\right)dy = \left[2y - \frac{1}{6}(x+y)^{3}\right]_{y=0}^{y=2-x} = \frac{8}{3} - 2x + \frac{1}{6}x^{3}.$$

Finally

$$I = \int_0^2 \left(\frac{8}{3} - 2x + \frac{1}{6}x^{3}\right)dx = \left[\frac{8}{3}x - x^{2} + \frac{1}{24}x^{4}\right]_0^2 = \frac{16}{3} - 4 + \frac{2}{3} = 2.$$

So $I = 2$.

## Rubric Notes

Point weight printed in the source: 35 points.

Official solution (math in KaTeX):

$E$ berada di oktan pertama, dengan batas bawah $x \ge 0$, $y \ge 0$, dan $z \ge 0$. Batas atasnya adalah bidang $x + y + z = 2$:

- Batas untuk $z$: dari bidang $xy$ ($z = 0$) hingga bidang miring, $0 \le z \le 2 - x - y$.
- Batas untuk $y$: proyeksi pada bidang $xy$ adalah segitiga yang dibatasi oleh $x = 0$, $y = 0$, dan garis $x + y = 2$, maka $0 \le y \le 2 - x$.
- Batas untuk $x$: nilai $x$ bergerak dari $0$ hingga $2$.

$$E = \{(x, y, z) : 0 \le x \le 2,\ 0 \le y \le 2 - x,\ 0 \le z \le 2 - x - y\}$$

$$I = \int_0^2 \int_0^{2-x} \int_0^{2-x-y} (x + y + z)\,dz\,dy\,dx$$

The source notes 6 possible orders of integration and that any correct setup earns the points. This solution uses $dz\,dy\,dx$ as one example.

$$\int_0^{2-x-y} (x+y+z)\,dz = \left[(x+y)z + \frac{1}{2}z^{2}\right]_{z=0}^{z=2-x-y} = (x+y)(2-x-y) + \frac{1}{2}(2-x-y)^{2}$$

Substitusi $c = x + y$, maka batas atas adalah $2 - c$:

$$c(2-c) + \frac{1}{2}(2-c)^{2} = 2c - c^{2} + \frac{1}{2}(4 - 4c + c^{2}) = 2 - \frac{1}{2}c^{2}$$

Substitusi lagi $c = x + y$: $2 - \frac{1}{2}(x+y)^{2}$.

$$\int_0^{2-x} 2 - \frac{1}{2}(x+y)^{2}\,dy = \left[2y - \frac{1}{6}(x+y)^{3}\right]_{y=0}^{y=2-x} = \frac{8}{3} - 2x + \frac{1}{6}x^{3}$$

$$I = \int_0^2 \frac{8}{3} - 2x + \frac{1}{6}x^{3}\,dx = \left[\frac{8}{3}x - x^{2} + \frac{1}{24}x^{4}\right]_0^2 = \left(\frac{8}{3}(2) - 2^{2} + \frac{1}{24}2^{4}\right) - 0 = \frac{16}{3} - 4 + \frac{16}{24} = 2$$

Hasil evaluasi integral adalah $2$.

The source also gives an alternative solution with the substitution $u = x$, $v = y$, $w = x+y+z$, whose Jacobian determinant is $1$, giving $\int_0^2\int_0^w\int_0^{w-u} w\,dv\,du\,dw = 2$.

Re-checked with SymPy: the triple integral equals $2$.
