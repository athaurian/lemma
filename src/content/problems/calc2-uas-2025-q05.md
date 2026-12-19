---
id: "calc2-uas-2025-q05"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "uas"
assessment_title: "UAS Kalkulus 2 Semester Genap 2025/2026"
paper_slug: "calc2-uas-2025"
question_number: 5
question_label: "5"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-uas-2025-q05.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(UAS)/UAS Kalkulus2 Genap 2025-2026 (Unofficial Soft Copy).pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The source is an unofficial soft copy of the exam and provides no rubric or answer key. The solution was checked with SymPy in the verification script."
---

## Problem

5. Diberikan fungsi peubah banyak $f(x, y) = x\sin(x + y)$, tentukan:

(a) persamaan bidang singgung fungsi tersebut pada titik $(-1, 1)$;

(b) turunan berarah $f$ pada titik $(-1, 1)$ yang searah dengan vektor $v = (3, -2)$.

## Hint

Compute the gradient at $(-1, 1)$, use it for the tangent plane, and project it onto the unit vector of $v$ for the directional derivative.

## Solution

The partial derivatives are
$$f_x = \sin(x+y) + x\cos(x+y), \qquad f_y = x\cos(x+y).$$
At $(-1, 1)$, where $x + y = 0$:
$$f(-1, 1) = 0, \qquad f_x(-1, 1) = 0 - 1 = -1, \qquad f_y(-1, 1) = -1.$$

(a) The tangent plane at $(-1, 1)$ is
$$z = f(-1,1) + f_x(-1,1)(x+1) + f_y(-1,1)(y-1) = -(x+1) - (y-1),$$
that is $z = -x - y$, or $x + y + z = 0$.

(b) The unit vector in the direction of $v = (3, -2)$ is $u = \frac{1}{\sqrt{13}}(3, -2)$. Hence
$$D_u f(-1, 1) = \nabla f(-1,1) \cdot u = \frac{-3 + 2}{\sqrt{13}} = -\frac{1}{\sqrt{13}}.$$