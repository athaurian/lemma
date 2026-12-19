---
id: "calc2-quiz-06-q03"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Kuis 6 Kalkulus 2 (24 April 2026) - Kode A dan B"
paper_slug: "calc2-quiz-06"
question_number: 3
question_label: "A-3"
points: 35
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
verification_script: null
rubric_typo_suspected: false
source_files:
  - "npc-guide/semester-2/Kalku2/Kuis/Solusi Kuis 6 Kode A.pdf (p. 4)"
rubric_files:
  - "npc-guide/semester-2/Kalku2/Kuis/Solusi Kuis 6 Kode A.pdf (p. 4)"
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: no question paper exists, so the problem statement was recovered from the official solution sheet."
  - "Kode A and Kode B are two versions of one quiz, filed under one paper slug with labels A-1 to B-3."
  - "Academic year and term inferred from the printed date (24 April 2026) as 2025/2026 Even."
---

## Problem

3. [35 poin] Diberikan fungsi $f(x, y) = x^{2}y + y^{3} + x$, tentukan:

a. gradien $f$

b. persamaan bidang singgung (tangent plane) $f$ di titik $p = (1, 1)$.

## Hint

The gradient is the vector of first partial derivatives. For the tangent plane, evaluate the gradient at $p$ and use it as the normal vector of the plane through the surface point above $p$.

## Solution

(a) Compute the first partial derivatives:

$$f_{x}(x,y) = 2xy + 1, \qquad f_{y}(x,y) = x^{2} + 3y^{2},$$

so

$$\nabla f(x,y) = \langle 2xy + 1,\ x^{2} + 3y^{2}\rangle.$$

(b) At $p = (1,1)$,

$$\nabla f(1,1) = \langle 3,\ 4\rangle, \qquad f(1,1) = 1 + 1 + 1 = 3.$$

For the surface $z = f(x,y)$, the tangent plane at $(x_{0}, y_{0})$ is

$$z - z_{0} = \nabla f(x_{0}, y_{0}) \cdot \langle x - x_{0},\ y - y_{0}\rangle.$$

With $z_{0} = 3$ and $\nabla f(1,1) = \langle 3, 4\rangle$,

$$z - 3 = 3(x - 1) + 4(y - 1) = 3x + 4y - 7,$$

so $z = 3x + 4y - 4$, equivalently $3x + 4y - z = 4$.

## Rubric Notes

Official solution, transcribed from the solution sheet (math in KaTeX):

a. Vektor gradien didefinisikan sebagai vektor yang komponen-komponennya adalah turunan parsial pertama dari fungsi tersebut:

$$\nabla f(x, y) = \langle f_{x}(x, y),\ f_{y}(x, y)\rangle$$

Kita hitung turunan parsial terhadap $x$ dan $y$:

$$f_{x}(x, y) = \frac{\partial}{\partial x}(x^{2}y + y^{3} + x) = 2xy + 1$$

$$f_{y}(x, y) = \frac{\partial}{\partial y}(x^{2}y + y^{3} + x) = x^{2} + 3y^{2}$$

Sehingga, vektor gradien secara umum adalah:

$$\nabla f(x, y) = \langle 2xy + 1,\ x^{2} + 3y^{2}\rangle$$

b. Substitusikan nilai $x = 1$ dan $y = 1$ ke dalam persamaan gradien:

$$\nabla f(1, 1) = \langle 2(1)(1) + 1,\ (1)^{2} + 3(1)^{2}\rangle = \langle 3, 4\rangle$$

dan ke persamaan fungsi:

$$z_{0} = f(1, 1) = 1^{2} \cdot 1 + 1^{3} + 1 = 3$$

Untuk permukaan $z = f(x, y)$, persamaan bidang singgung di titik $(x_{0}, y_{0}, f(x_{0}, y_{0}))$ adalah

$$z - z_{0} = \nabla f(x_{0}, y_{0}) \cdot \langle x - x_{0},\ y - y_{0}\rangle$$

Substitusikan nilai-nilai yang telah diperoleh ke dalam rumus:

$$z - 3 = \langle 3, 4\rangle \cdot \langle x - 1,\ y - 1\rangle$$

$$z - 3 = 3(x - 1) + 4(y - 1)$$

$$z - 3 = 3x + 4y - 7$$

$$z = 3x + 4y - 4$$

Jadi persamaan bidang singgungnya adalah $z = 3x + 4y - 4$ atau bisa juga ditulis sebagai $3x + 4y - z = 4$
