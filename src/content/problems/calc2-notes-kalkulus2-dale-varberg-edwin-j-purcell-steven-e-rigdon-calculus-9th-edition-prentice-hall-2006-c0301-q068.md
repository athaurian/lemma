---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q068"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.5, Problem Set 5.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps55"
question_number: 6
question_label: "6"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q068.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 315)"
rubric_files: []
has_diagram: false
---

## Problem

For a certain type of nonlinear spring, the force required to keep the spring stretched a distance $s$ is given by the formula $F = ks^{4/3}$. If the force required to keep it stretched 8 inches is 2 pounds, how much work is done in stretching this spring 27 inches?

## Hint

Find $k$ from the 8-inch datum, then integrate $ks^{4/3}$ from 0 to 27 inches.

## Solution

Since $F = 2$ when $s = 8$,

$$2 = k(8)^{4/3} = k\cdot 16, \qquad k = \frac{1}{8}.$$

The work is

$$W = \int_0^{27} \frac{1}{8}s^{4/3}\,ds = \frac{1}{8}\cdot\frac{3}{7}s^{7/3}\Big|_0^{27} = \frac{3}{56}(2187) = \frac{6561}{56}\ \text{in-lb}.$$

Numerically, $\frac{6561}{56} \approx 117.2$ in-lb, which is about $9.76$ ft-lb.

\boxed{W = \frac{6561}{56}\ \text{in-lb} \approx 117.2\ \text{in-lb} \approx 9.76\ \text{ft-lb}}
