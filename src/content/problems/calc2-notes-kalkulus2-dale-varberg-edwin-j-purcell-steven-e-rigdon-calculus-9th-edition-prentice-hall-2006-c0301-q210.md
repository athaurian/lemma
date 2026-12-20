---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q210"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.8, Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ch05-st"
question_number: 11
question_label: "11"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q210.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 332)"
rubric_files: []
has_diagram: false
---

## Problem

A region $R$ is bounded by the line $y = 4x$ and the parabola $y = x^2$. Find the area of $R$ by

(a) taking $x$ as the integration variable, and

(b) taking $y$ as the integration variable.

## Hint

The curves meet where $x^2 = 4x$. For (b), solve each curve for $x$ in terms of $y$.

## Solution

The curves intersect at $x = 0$ and $x = 4$, with points $(0,0)$ and $(4,16)$. Between them $4x \ge x^2$.

(a) Vertical slices have height $4x - x^2$:

$$A = \int_0^4 (4x - x^2)\, dx = \left[2x^2 - \frac{x^3}{3}\right]_0^4 = 32 - \frac{64}{3} = \frac{32}{3}.$$

(b) For $0 \le y \le 16$ the region runs from $x = y/4$ on the line to $x = \sqrt{y}$ on the parabola:

$$A = \int_0^{16} \left(\sqrt{y} - \frac{y}{4}\right) dy = \left[\frac{2}{3}y^{3/2} - \frac{y^2}{8}\right]_0^{16} = \frac{128}{3} - 32 = \frac{32}{3}.$$

$$\boxed{A = \frac{32}{3}}$$
