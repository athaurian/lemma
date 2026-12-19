---
id: "calc2-quiz-07-q04"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Kuis 7 Kalkulus 2 (24 April 2026) - Kode B"
paper_slug: "calc2-quiz-07-b"
question_number: 1
question_label: "1B"
points: 30
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Kalku2/Kuis/Solusi Kuis 7 Kode B.pdf (p. 1)"
rubric_files:
  - "npc-guide/semester-2/Kalku2/Kuis/Solusi Kuis 7 Kode B.pdf (p. 1)"
has_diagram: false
audit_notes:
  - "Rubric-only unit: no question paper exists. The Problem section is recovered from the question stem printed in the solution sheet."
  - "Kode A and Kode B are two quiz codes, filed as separate papers."
  - "Academic year and term inferred from the printed date (24 April 2026) as 2025/2026 Even."
---

## Problem

Diberikan

$$f(x,y,z) = x^2y + 2yz^2 + e^{xz}$$

Tentukan turunan berarah $D_u f(1,-1,1)$, pada arah titik $P(1,-1,1)$ menuju titik $Q(3,0,3)$.

## Hint

The directional derivative is the gradient at $P$ dotted with the unit vector from $P$ toward $Q$. Compute the gradient, normalize the direction vector, then take the dot product.

## Solution

The direction vector from $P(1,-1,1)$ to $Q(3,0,3)$ is

$$a = Q - P = (2,1,2), \qquad \|a\| = \sqrt{2^2+1^2+2^2} = 3,$$

so the unit direction is

$$u = \frac{a}{\|a\|} = \left(\frac{2}{3}, \frac{1}{3}, \frac{2}{3}\right).$$

The gradient of $f$ is

$$\nabla f(x,y,z) = \left(2xy + ze^{xz},\ x^2+2z^2,\ 4yz + xe^{xz}\right).$$

At $P(1,-1,1)$,

$$\nabla f(1,-1,1) = (-2+e,\ 3,\ -4+e).$$

Therefore

$$D_u f(1,-1,1) = \nabla f(1,-1,1)\cdot u = (-2+e)\cdot\frac{2}{3} + 3\cdot\frac{1}{3} + (-4+e)\cdot\frac{2}{3} = \frac{4e-9}{3}.$$

## Rubric Notes

Point weight printed in the source: 30 points.

Official solution, transcribed from the solution sheet (math in KaTeX):

Vektor arah dari $P$ ke $Q$ adalah

$$a = Q - P = (2,1,2), \qquad \|a\| = \sqrt{2^2+1^2+2^2} = 3$$

Maka vektor satuannya adalah

$$u = \frac{a}{\|a\|} = \left(\frac{2}{3}, \frac{1}{3}, \frac{2}{3}\right)$$

Gradien fungsi

$$\nabla f(x,y,z) = (2xy + ze^{xz}, x^2+2z^2, 4yz + xe^{xz})$$

Pada titik $P(1,-1,1)$

$$\nabla f(1,-1,1) = (-2+e, 3, -4+e)$$

Jadi,

$$D_u f(1,-1,1) = \nabla f(1,-1,1)\cdot u = (-2+e)\cdot\frac{2}{3} + 3\cdot\frac{1}{3} + (-4+e)\cdot\frac{2}{3} = \frac{4e-9}{3}$$

Dengan demikian turunan berarahnya adalah $\frac{4e-9}{3}$