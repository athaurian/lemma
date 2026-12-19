---
id: "calc2-quiz-08-q05"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Kuis 8 Kalkulus 2 (22 Mei 2026) - Integral Lipat (Kode A dan B)"
paper_slug: "calc2-quiz-08"
question_number: 5
question_label: "B-2"
points: 30
language: "id"
topics:
  - "multiple-integrals"
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
rubric_typo_suspected: true
source_files:
  - "npc-guide/semester-2/Kalku2/Kuis/Solusi kuis 8 Kode B.pdf (p. 3)"
rubric_files:
  - "npc-guide/semester-2/Kalku2/Kuis/Solusi kuis 8 Kode B.pdf (pp. 3-4)"
has_diagram: false
audit_notes:
  - "Rubric-only unit: no question paper exists. The problem statement is recovered from the solution sheet, which prints it above its solution."
  - "Kode A and Kode B are two versions of one quiz, filed together under labels A-1 to A-3 and B-1 to B-3."
  - "Academic year and term inferred from the printed date (22 Mei 2026) as 2025/2026 Even."
  - "The official solution calls the disk of radius 2 a disk of radius 1. The bounds 0 <= r <= 2 used below are correct."
---

## Problem

Tentukan luas permukaan bagian dari permukaan $z = 9 - x^{2} - y^{2}$ yang terletak di atas daerah $D = \{(x, y) : x^{2} + y^{2} \le 4\}$. Gunakan koordinat polar ketika mengevaluasi integral lipatnya.

## Hint

For a graph $z = f(x,y)$ the surface area is $\iint_D \sqrt{1 + f_x^{2} + f_y^{2}}\,dA$. The region is a disk, so switch to polar coordinates.

## Solution

The surface is the paraboloid $z = 9 - x^{2} - y^{2}$ over the disk of radius $2$. Its partial derivatives are

$$\frac{\partial z}{\partial x} = -2x, \qquad \frac{\partial z}{\partial y} = -2y,$$

The surface area element is

$$dS = \sqrt{1 + (-2x)^{2} + (-2y)^{2}}\,dA = \sqrt{1 + 4(x^{2} + y^{2})}\,dA.$$

In polar coordinates $x^{2} + y^{2} = r^{2}$ and $dA = r\,dr\,d\theta$, with $0 \le r \le 2$ and $0 \le \theta \le 2\pi$:

$$A = \int_0^{2\pi} \int_0^2 \sqrt{1 + 4r^{2}}\,r\,dr\,d\theta.$$

Substitute $u = 1 + 4r^{2}$, $du = 8r\,dr$, which means $r\,dr = \frac{1}{8}du$, and the bounds become $u = 1$ to $u = 17$:

$$\int_0^2 \sqrt{1+4r^{2}}\,r\,dr = \frac{1}{8}\int_1^{17} u^{1/2}\,du = \frac{1}{8}\left[\frac{2}{3}u^{3/2}\right]_1^{17} = \frac{1}{12}\left(17\sqrt{17} - 1\right).$$

Therefore

$$A = \int_0^{2\pi} \frac{1}{12}\left(17\sqrt{17} - 1\right)d\theta = \frac{\pi}{6}\left(17\sqrt{17} - 1\right).$$

The surface area is $\frac{\pi}{6}(17\sqrt{17} - 1)$ square units.

## Rubric Notes

Point weight printed in the source: 30 points.

Official solution (math in KaTeX):

$$A = \iint_D \sqrt{1 + \left(\frac{\partial z}{\partial x}\right)^{2} + \left(\frac{\partial z}{\partial y}\right)^{2}} dA$$

Hitung turunan parsial $z = 9 - x^{2} - y^{2}$, didapat $\frac{\partial z}{\partial x} = -2x$ dan $\frac{\partial z}{\partial y} = -2y$. Selanjutnya susun integrand

$$\sqrt{1 + (-2x)^{2} + (-2y)^{2}} = \sqrt{1 + 4x^{2} + 4y^{2}} = \sqrt{1 + 4(x^{2} + y^{2})}.$$

Transformasi ke koordinat polar. Karena daerah $D$ adalah cakram berjari jari 1 ($x^{2} + y^{2} \le 2^{2}$), gunakan $x^{2} + y^{2} = r^{2}$, $dA = r\,dr\,d\theta$, dengan $0 \le r \le 2$ dan $0 \le \theta \le 2\pi$:

[Verification Note: the disk $x^{2} + y^{2} \le 4$ has radius $2$. The printed "berjari jari 1" is a typo, and the bounds $0 \le r \le 2$ used below are correct.]

$$A = \int_0^{2\pi} \int_0^2 \sqrt{1 + 4r^{2}}\,r\,dr\,d\theta.$$

Substitusi $u = 1 + 4r^{2}$, maka $du = 8r\,dr$, sehingga $r\,dr = \frac{1}{8}du$. Batas integrasi untuk $u$: $r = 0 \to u = 1$ dan $r = 2 \to u = 17$:

$$\int_0^2 \sqrt{1 + 4r^{2}}\,r\,dr = \int_1^{17} u^{1/2}\left(\frac{1}{8}\right)du = \frac{1}{8}\left[\frac{2}{3}u^{3/2}\right]_1^{17} = \frac{1}{12}\left(17^{3/2} - 1^{3/2}\right) = \frac{1}{12}\left(17\sqrt{17} - 1\right).$$

$$A = \int_0^{2\pi} \frac{1}{12}\left(17\sqrt{17} - 1\right)d\theta = \frac{1}{12}\left(17\sqrt{17} - 1\right)(2\pi) = \frac{\pi}{6}\left(17\sqrt{17} - 1\right).$$

Jadi luas permukaannya adalah $\frac{\pi}{6}(17\sqrt{17} - 1)$ satuan luas.

The source also sketches an alternative with a parametric surface. It prints $R(r,\theta) = \langle r\cos\theta, r\sin\theta, 4 - r^{2}\rangle$, where the constant should be $9$ (a leftover from Kode A), and reaches the same integral.

Re-checked with SymPy: $\int_0^{2\pi}\int_0^2 \sqrt{1+4r^{2}}\,r\,dr\,d\theta = \frac{\pi}{6}(17\sqrt{17} - 1)$.
