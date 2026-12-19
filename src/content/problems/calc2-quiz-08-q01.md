---
id: "calc2-quiz-08-q01"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Kuis 8 Kalkulus 2 (22 Mei 2026) - Integral Lipat (Kode A dan B)"
paper_slug: "calc2-quiz-08"
question_number: 1
question_label: "A-1"
points: 35
language: "id"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Kalku2/Kuis/Solusi kuis 8 Kode A.pdf (p. 1)"
rubric_files:
  - "npc-guide/semester-2/Kalku2/Kuis/Solusi kuis 8 Kode A.pdf (pp. 1-2)"
has_diagram: true
audit_notes:
  - "Rubric-only unit: no question paper exists, so the problem statement is recovered from the solution sheet, which prints it above its solution."
  - "Kode A and Kode B are two versions of one quiz, filed together under labels A-1 to A-3 and B-1 to B-3."
  - "Academic year and term inferred from the printed date (22 Mei 2026) as 2025/2026 Even."
  - "The lamina sketch is a TikZ redraw of the figure embedded in the official solution, checked side by side against the source crop."
---

## Problem

Sebuah lamina menempati daerah $D = \{(x, y) : 0 \le x \le 2, 0 \le y \le 2x\}$ dengan fungsi massa jenis (density) $\delta(x, y) = x + y$. Sketsa lamina tersebut pada koordinat kartesius dan tentukan massa totalnya.

## Hint

The lamina is the triangle under the line $y = 2x$ between $x = 0$ and $x = 2$. Integrate the density over it as an iterated double integral with the inner integral in $y$.

## Solution

The region is $D = \{(x,y) : 0 \le x \le 2,\ 0 \le y \le 2x\}$, the triangle with vertices $(0,0)$, $(2,0)$ and $(2,4)$.

![The triangular lamina D with vertices (0,0), (2,0) and (2,4), below the line y = 2x](/diagrams/calc2-quiz-08-q01-fig1.svg)

The total mass is the density integrated over $D$:

$$m = \iint_D \delta(x,y)\,dA = \int_0^2 \int_0^{2x} (x+y)\,dy\,dx.$$

Evaluating the inner integral,

$$\int_0^{2x} (x+y)\,dy = \left[xy + \frac{1}{2}y^{2}\right]_{y=0}^{y=2x} = 2x^{2} + \frac{1}{2}(4x^{2}) = 4x^{2},$$

so

$$m = \int_0^2 4x^{2}\,dx = \left[\frac{4}{3}x^{3}\right]_0^2 = \frac{4}{3}(8) = \frac{32}{3}.$$

So the total mass is $\frac{32}{3}$ mass units.

## Rubric Notes

Point weight printed in the source: 35 points.

Official solution (math in KaTeX). The source integrates in the order $dy\,dx$:

$$m = \iint_D \delta(x,y)\,dA = \int_0^2 \int_0^{2x} (x+y)\,dy\,dx$$

$$\int_0^{2x} (x+y)\,dy = \left[xy + \frac{1}{2}y^{2}\right]_{y=0}^{y=2x} = x(2x) + \frac{1}{2}(2x)^{2} - (0+0) = 2x^{2} + \frac{1}{2}(4x^{2}) = 2x^{2} + 2x^{2} = 4x^{2}$$

$$m = \int_0^2 4x^{2}\,dx = \left[\frac{4}{3}x^{3}\right]_0^2 = \frac{4}{3}(2)^{3} - 0 = \frac{32}{3}$$

Jadi, massa total lamina tersebut adalah $\frac{32}{3}$ satuan massa.

The source also gives an alternative solution with the order $dx\,dy$, using $D = \{(x,y) : 0 \le y \le 4,\ y/2 \le x \le 2\}$:

$$m = \int_0^4 \int_{y/2}^{2} (x+y)\,dx\,dy = \int_0^4 \left(2 + 2y - \frac{5}{8}y^{2}\right)dy = \left[2y + y^{2} - \frac{5}{24}y^{3}\right]_0^4 = 8 + 16 - \frac{5(64)}{24} = \frac{32}{3}.$$

Re-checked with SymPy: both orders give $\frac{32}{3}$.
