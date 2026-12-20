---
id: "calc2-quiz-05-q04"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Kuis 5 Kalkulus 2 - Sistem Koordinat Polar (Paket A dan B)"
paper_slug: "calc2-quiz-05"
question_number: 4
question_label: "B-1"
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
  - "npc-guide/semester-2/Kalku2/Kuis/Solusi Kuis 5 Paket B.pdf (p. 1)"
  - "npc-guide/semester-2/Kalku2/Kuis/Solusi Kuis 5 Paket B.pdf (p. 2)"
rubric_files:
  - "npc-guide/semester-2/Kalku2/Kuis/Solusi Kuis 5 Paket B.pdf (p. 1)"
  - "npc-guide/semester-2/Kalku2/Kuis/Solusi Kuis 5 Paket B.pdf (p. 2)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: no question paper exists, so the problem statement was recovered from the official solution sheet."
  - "Academic year and term are not printed on the sheet, which is dated 17 April 2026."
  - "Final answers were cross-checked with SymPy."
---

## Problem

1. [35 poin] Diberikan kurva parametrik sebagai berikut

$$x = t^{2} + 2, \qquad y = t^{3} + 2t$$

a. Tentukan persamaan kartesius dari kurva (dalam variabel $x$ dan $y$)

b. Tentukan $\frac{dy}{dx}$

c. Tentukan luas daerah di bawah kurva ketika $0 \le t \le 3$

## Hint

Eliminate $t$ using $t^{2} = x - 2$ and $y = t(t^{2}+2) = tx$ for the Cartesian equation, compute $x'(t)$ and $y'(t)$ for $\frac{dy}{dx}$, and evaluate the area as $\int y\,dx = \int_{0}^{3} y(t)\,x'(t)\,dt$.

## Solution

**(a)** From $x = t^{2}+2$ we get $t^{2} = x-2$, and

$$y = t^{3}+2t = t(t^{2}+2) = tx.$$

Squaring,

$$y^{2} = t^{2}x^{2} = (x-2)x^{2} = x^{3}-2x^{2},$$

so the Cartesian equation is $y^{2} = x^{3}-2x^{2}$, that is $y = \pm x\sqrt{x-2}$ for $x \ge 2$.

**(b)** $\frac{dx}{dt} = 2t$ and $\frac{dy}{dt} = 3t^{2}+2$, so

$$\frac{dy}{dx} = \frac{dy/dt}{dx/dt} = \frac{3t^{2}+2}{2t}.$$

**(c)** Since $dx = 2t\,dt$,

$$A = \int y\,dx = \int_{0}^{3}(t^{3}+2t)(2t)\,dt = \int_{0}^{3}(2t^{4}+4t^{2})\,dt = \left[\frac{2}{5}t^{5}+\frac{4}{3}t^{3}\right]_{0}^{3} = \frac{486}{5}+36 = \frac{666}{5} = 133{,}2.$$

## Rubric Notes

Official solution (from the source PDF, math in KaTeX):

**Persamaan kartesian**

Diberikan

$$x = t^{2}+2, \qquad y = t^{3}+2t$$

Tinjau bahwa,

$$x = t^{2}+2 \iff t^{2} = x-2$$

$$y = t(t^{2}+2) \implies y^{2} = t^{2}(t^{2}+2)^{2}$$

Dengan substitusi $t^{2} = x-2$ didapat bahwa,

$$y^{2} = t^{2}(t^{2}+2)^{2} = (x-2)x^{2} = x^{3}-2x^{2}$$

$$y^{2} = x^{3}-2x^{2}$$

**Turunan pertama dan kedua**

Turunan terhadap $t$

$$\frac{dx}{dt} = 2t, \qquad \frac{dy}{dt} = 3t^{2}+2$$

Maka

$$\frac{dy}{dx} = \frac{3t^{2}+2}{2t}$$

**Luas daerah**

$$A = \int_{0}^{3}(t^{3}+2t)(2t)\,dt$$

$$A = \int_{0}^{3}(2t^{4}+4t^{2})\,dt$$

$$A = \left[\frac{2}{5}t^{5}+\frac{4}{3}t^{3}\right]_{0}^{3}$$

$$A = \left(\frac{2}{5}(3)^{5}+\frac{4}{3}(3)^{3}\right)-(0)$$

$$A = \frac{666}{5} \qquad \text{atau } 133{,}2$$
