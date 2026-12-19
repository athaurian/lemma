---
id: "calc2-quiz-08-q06"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Kuis 8 Kalkulus 2 (22 Mei 2026) - Integral Lipat (Kode A dan B)"
paper_slug: "calc2-quiz-08"
question_number: 6
question_label: "B-3"
points: 35
language: "id"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Kalku2/Kuis/Solusi kuis 8 Kode B.pdf (p. 5)"
rubric_files:
  - "npc-guide/semester-2/Kalku2/Kuis/Solusi kuis 8 Kode B.pdf (pp. 5-6)"
has_diagram: false
audit_notes:
  - "Rubric-only unit: no question paper exists, so the problem statement is recovered from the solution sheet, which prints it above its solution."
  - "Kode A and Kode B are two versions of one quiz, filed together under labels A-1 to A-3 and B-1 to B-3."
  - "Academic year and term inferred from the printed date (22 Mei 2026) as 2025/2026 Even."
---

## Problem

Evaluasilah integral lipat tiga berikut dalam koordinat kartesius:

$$\iiint_E (x + y + z)\,dV$$

di mana $E$ adalah tetrahedron di oktan pertama ($x \ge 0$, $y \ge 0$, $z \ge 0$) yang dibatasi dari atas oleh permukaan $x + y + z = 3$.

## Hint

The tetrahedron is the region $x \ge 0$, $y \ge 0$, $z \ge 0$, $x + y + z \le 3$. Project it onto the $xy$-plane, a triangle, and set up the bounds in the order $dz\,dy\,dx$.

## Solution

In the first octant, $E = \{(x,y,z) : 0 \le x \le 3,\ 0 \le y \le 3-x,\ 0 \le z \le 3-x-y\}$. Therefore

$$I = \int_0^3 \int_0^{3-x} \int_0^{3-x-y} (x+y+z)\,dz\,dy\,dx.$$

The inner integral is

$$\int_0^{3-x-y}(x+y+z)\,dz = \left[(x+y)z + \frac{1}{2}z^{2}\right]_{z=0}^{z=3-x-y} = (x+y)(3-x-y) + \frac{1}{2}(3-x-y)^{2}.$$

Writing $c = x+y$,

$$c(3-c) + \frac{1}{2}(3-c)^{2} = 3c - c^{2} + \frac{1}{2}(9 - 6c + c^{2}) = \frac{9}{2} - \frac{1}{2}c^{2},$$

so the middle integral is

$$\int_0^{3-x} \left(\frac{9}{2} - \frac{1}{2}(x+y)^{2}\right)dy = \left[\frac{9}{2}y - \frac{1}{6}(x+y)^{3}\right]_{y=0}^{y=3-x} = 9 - \frac{9}{2}x + \frac{1}{6}x^{3}.$$

Finally

$$I = \int_0^3 \left(9 - \frac{9}{2}x + \frac{1}{6}x^{3}\right)dx = \left[9x - \frac{9}{4}x^{2} + \frac{1}{24}x^{4}\right]_0^3 = 27 - \frac{81}{4} + \frac{27}{8} = \frac{81}{8}.$$

So $I = \frac{81}{8}$.

## Rubric Notes

Point weight printed in the source: 35 points.

Official solution (math in KaTeX):

$E$ berada di oktan pertama, dengan batas bawah $x \ge 0$, $y \ge 0$, dan $z \ge 0$. Batas atasnya adalah bidang $x + y + z = 3$:

- Batas untuk $z$: dari bidang $xy$ ($z = 0$) hingga bidang miring, $0 \le z \le 3 - x - y$.
- Batas untuk $y$: proyeksi pada bidang $xy$ adalah segitiga yang dibatasi oleh $x = 0$, $y = 0$, dan garis $x + y = 3$, maka $0 \le y \le 3 - x$.
- Batas untuk $x$: nilai $x$ bergerak dari $0$ hingga $3$.

$$E = \{(x, y, z) : 0 \le x \le 3,\ 0 \le y \le 3 - x,\ 0 \le z \le 3 - x - y\}$$

$$I = \int_0^3 \int_0^{3-x} \int_0^{3-x-y} (x + y + z)\,dz\,dy\,dx$$

The source notes 6 possible orders of integration and that any correct setup earns the points. This solution uses $dz\,dy\,dx$ as one example.

$$\int_0^{3-x-y} (x+y+z)\,dz = \left[(x+y)z + \frac{1}{2}z^{2}\right]_{z=0}^{z=3-x-y} = (x+y)(3-x-y) + \frac{1}{2}(3-x-y)^{2}$$

Substitusi $c = x + y$, maka batas atas adalah $3 - c$:

$$c(3-c) + \frac{1}{2}(3-c)^{2} = 3c - c^{2} + \frac{1}{2}(9 - 6c + c^{2}) = \frac{9}{2} - \frac{1}{2}c^{2}$$

Substitusi lagi $c = x + y$: $\frac{9}{2} - \frac{1}{2}(x+y)^{2}$.

$$\int_0^{3-x} \frac{9}{2} - \frac{1}{2}(x+y)^{2}\,dy = \left[\frac{9}{2}y - \frac{1}{6}(x+y)^{3}\right]_{y=0}^{y=3-x} = 9 - \frac{9}{2}x + \frac{1}{6}x^{3}$$

$$I = \int_0^3 9 - \frac{9}{2}x + \frac{1}{6}x^{3}\,dx = \left[9x - \frac{9}{4}x^{2} + \frac{1}{24}x^{4}\right]_0^3 = \left(9(3) - \frac{9}{4}3^{2} + \frac{1}{24}3^{4}\right) - 0 = 27 - \frac{81}{4} + \frac{81}{24} = \frac{81}{8}$$

Hasil evaluasi integral adalah $\frac{81}{8}$.

The source also gives an alternative solution with the substitution $u = x$, $v = y$, $w = x+y+z$, whose Jacobian determinant is $1$, giving $\int_0^3\int_0^w\int_0^{w-u} w\,dv\,du\,dw = \frac{81}{8}$.

Re-checked with SymPy: the triple integral equals $\frac{81}{8}$.
