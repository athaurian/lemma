---
id: "calc2-quiz-05-q01"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Kuis 5 Kalkulus 2 - Sistem Koordinat Polar (Paket A dan B)"
paper_slug: "calc2-quiz-05"
question_number: 1
question_label: "A-1"
points: 35
language: "id"
topics:
  - "parametric-and-polar-curves"
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
verification_script: null
rubric_typo_suspected: false
source_files:
  - "npc-guide/semester-2/Kalku2/Kuis/Solusi Kuis 5 Paket A.pdf (p. 1)"
  - "npc-guide/semester-2/Kalku2/Kuis/Solusi Kuis 5 Paket A.pdf (p. 2)"
rubric_files:
  - "npc-guide/semester-2/Kalku2/Kuis/Solusi Kuis 5 Paket A.pdf (p. 1)"
  - "npc-guide/semester-2/Kalku2/Kuis/Solusi Kuis 5 Paket A.pdf (p. 2)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: no question paper exists, so the problem statement was recovered from the official solution sheet."
  - "Academic year and term are not printed on the sheet, which is dated 17 April 2026."
  - "Final answers were cross-checked with SymPy."
---

## Problem

1. [35 poin] Diberikan kurva parametrik sebagai berikut

$$x = t^{2} + 1, \qquad y = t^{3} + t$$

a. Tentukan persamaan kartesius dari kurva (dalam variabel $x$ dan $y$)

b. Tentukan $\frac{dy}{dx}$

c. Tentukan luas daerah di bawah kurva ketika $0 \le t \le 3$

## Hint

Eliminate $t$ using $t^{2} = x - 1$ and $y = t(t^{2}+1) = tx$ for the Cartesian equation, compute $x'(t)$ and $y'(t)$ for $\frac{dy}{dx}$, and evaluate the area as $\int y\,dx = \int_{0}^{3} y(t)\,x'(t)\,dt$.

## Solution

**(a)** From $x = t^{2}+1$ we get $t^{2} = x-1$, and

$$y = t^{3}+t = t(t^{2}+1) = tx.$$

Squaring,

$$y^{2} = t^{2}x^{2} = (x-1)x^{2} = x^{3}-x^{2},$$

so the Cartesian equation is $y^{2} = x^{3}-x^{2}$, that is $y = \pm x\sqrt{x-1}$ for $x \ge 1$.

**(b)** $\frac{dx}{dt} = 2t$ and $\frac{dy}{dt} = 3t^{2}+1$, so

$$\frac{dy}{dx} = \frac{dy/dt}{dx/dt} = \frac{3t^{2}+1}{2t}.$$

**(c)** Since $dx = 2t\,dt$,

$$A = \int y\,dx = \int_{0}^{3}(t^{3}+t)(2t)\,dt = \int_{0}^{3}(2t^{4}+2t^{2})\,dt = \left[\frac{2}{5}t^{5}+\frac{2}{3}t^{3}\right]_{0}^{3} = \frac{486}{5}+18 = \frac{576}{5} = 115{,}2.$$

## Rubric Notes

Official solution (from the source PDF, math in KaTeX):

**Persamaan kartesian**

Diberikan

$$x = t^{2}+1, \qquad y = t^{3}+t$$

Tinjau bahwa,

$$x = t^{2}+1 \iff t^{2} = x-1$$

$$y = t(t^{2}+1) \implies y^{2} = t^{2}(t^{2}+1)^{2}$$

Dengan substitusi $t^{2} = x-1$ didapat bahwa,

$$y^{2} = t^{2}(t^{2}+1)^{2} = (x-1)x^{2} = x^{3}-x^{2}$$

$$y^{2} = x^{3}-x^{2}$$

**Turunan pertama dan kedua**

Turunan terhadap $t$

$$\frac{dx}{dt} = 2t, \qquad \frac{dy}{dt} = 3t^{2}+1$$

Maka

$$\frac{dy}{dx} = \frac{3t^{2}+1}{2t}$$

**Luas daerah**

$$A = \int_{0}^{3}(t^{3}+t)(2t)\,dt$$

$$A = \left[\frac{2}{5}t^{5}+\frac{2}{3}t^{3}\right]_{0}^{3} \qquad A = \int_{0}^{3}(2t^{4}+2t^{2})\,dt$$

$$A = \left(\frac{2}{5}(3)^{5}+\frac{2}{3}(3)^{3}\right)-(0)$$

$$A = \frac{576}{5} \qquad \text{atau } 115{,}2$$
