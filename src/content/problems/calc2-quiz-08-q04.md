---
id: "calc2-quiz-08-q04"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Kuis 8 Kalkulus 2 (22 Mei 2026) - Integral Lipat (Kode A dan B)"
paper_slug: "calc2-quiz-08"
question_number: 4
question_label: "B-1"
points: 35
language: "id"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
rubric_typo_suspected: true
source_files:
  - "npc-guide/semester-2/Kalku2/Kuis/Solusi kuis 8 Kode B.pdf (p. 1)"
rubric_files:
  - "npc-guide/semester-2/Kalku2/Kuis/Solusi kuis 8 Kode B.pdf (pp. 1-2)"
has_diagram: true
audit_notes:
  - "Rubric-only unit: no question paper exists, so the problem statement is recovered from the solution sheet, which prints it above its solution."
  - "Kode A and Kode B are two versions of one quiz, filed together under labels A-1 to A-3 and B-1 to B-3."
  - "Academic year and term inferred from the printed date (22 Mei 2026) as 2025/2026 Even."
  - "The lamina sketch is a TikZ redraw of the figure embedded in the official solution, checked side by side against the source crop."
  - "The official solution prints 2x^2 + 2x^2 = 3/2 x^2, a leftover from the Kode A version. The later steps use 3/2 x^2 correctly."
---

## Problem

Sebuah lamina menempati daerah $D = \{(x, y) : 0 \le x \le 3, 0 \le y \le x\}$ dengan fungsi massa jenis (density) $\delta(x, y) = x + y$. Sketsa lamina tersebut pada koordinat kartesius dan tentukan massa totalnya.

## Hint

The lamina is the triangle under the line $y = x$ between $x = 0$ and $x = 3$. Integrate the density over it as an iterated double integral with the inner integral in $y$.

## Solution

The region is $D = \{(x,y) : 0 \le x \le 3,\ 0 \le y \le x\}$, the triangle with vertices $(0,0)$, $(3,0)$ and $(3,3)$.

![The triangular lamina D with vertices (0,0), (3,0) and (3,3), below the line y = x](/diagrams/calc2-quiz-08-q04-fig1.svg)

The total mass is the density integrated over $D$:

$$m = \iint_D \delta(x,y)\,dA = \int_0^3 \int_0^{x} (x+y)\,dy\,dx.$$

Evaluating the inner integral,

$$\int_0^{x} (x+y)\,dy = \left[xy + \frac{1}{2}y^{2}\right]_{y=0}^{y=x} = x^{2} + \frac{1}{2}x^{2} = \frac{3}{2}x^{2},$$

so

$$m = \int_0^3 \frac{3}{2}x^{2}\,dx = \left[\frac{1}{2}x^{3}\right]_0^3 = \frac{1}{2}(27) = \frac{27}{2}.$$

So the total mass is $\frac{27}{2}$ mass units.

## Rubric Notes

Point weight printed in the source: 35 points.

Official solution (math in KaTeX). The source integrates in the order $dy\,dx$:

$$m = \iint_D \delta(x,y)\,dA = \int_0^3 \int_0^{x} (x+y)\,dy\,dx$$

$$\int_0^x (x+y)\,dy = \left[xy + \frac{1}{2}y^{2}\right]_{y=0}^{y=x} = x(x) + \frac{1}{2}(x)^{2} - (0+0) = x^{2} + \frac{1}{2}(x^{2}) = 2x^{2} + 2x^{2} = \frac{3}{2}x^{2}$$

[Verification Note: $x^{2} + \frac{1}{2}x^{2} = \frac{3}{2}x^{2}$. The printed $2x^{2} + 2x^{2}$ is a leftover from the Kode A solution and does not equal $\frac{3}{2}x^{2}$.]

$$m = \int_0^3 \frac{3}{2}x^{2}\,dx = \left[\frac{1}{2}x^{3}\right]_0^3 = \frac{1}{2}(3)^{3} - 0 = \frac{27}{2}$$

Jadi, massa total lamina tersebut adalah $\frac{27}{2}$ satuan massa.

The source also gives an alternative solution with the order $dx\,dy$, using $D = \{(x,y) : 0 \le y \le 3,\ y \le x \le 3\}$:

$$m = \int_0^3 \int_y^3 (x+y)\,dx\,dy = \int_0^3 \left(\frac{9}{2} + 3y - \frac{3}{2}y^{2}\right)dy = \left[\frac{9}{2}y + \frac{3}{2}y^{2} - \frac{1}{2}y^{3}\right]_0^3 = \frac{27}{2}.$$

Re-checked with SymPy: both orders give $\frac{27}{2}$.
