---
id: "calc2-npc-lp-12-q24"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 12: Turunan, Berarah, Lagrange Multiplier, and Double Integral"
paper_slug: "calc2-npc-lp-12"
question_number: 24
question_label: "B4"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP12 - Turunan Berarah, Lagrange Multiplier and Double Integral.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: true
audit_notes:
  - "The source prints the region as \"0 <= pi/2, 0 <= y <= 2\" without the variable and inequality that bound x. The x upper limit is carried as a and the missing part is marked [ILLEGIBLE]."
---

## Problem

Hitung integral lipat berikut pada daerah segi empat yang diberikan.

$$\iint_R (\sin x + 2y\cos x)\,dA, \qquad R = \{(x,y): 0 \le \frac{\pi}{2}\ \text{[ILLEGIBLE]},\ 0 \le y \le 2\}$$

[ILLEGIBLE: LP12 - Turunan Berarah, Lagrange Multiplier and Double Integral.pdf, page 2 - the variable and inequality that bound $x$ are missing from the region]

## Hint

Integrate in $y$ first. The inner integral is $2\sin x + 4\cos x$.

## Solution

The printed region says only $0 \le \frac{\pi}{2}$, so it does not bound $x$. Carry the upper limit of $x$ as $a$:

$$\iint_R (\sin x + 2y\cos x)\,dA = \int_0^{a}\int_0^{2} (\sin x + 2y\cos x)\,dy\,dx.$$

The inner integral is

$$\int_0^2 (\sin x + 2y\cos x)\,dy = \left[y\sin x + y^{2}\cos x\right]_{0}^{2} = 2\sin x + 4\cos x.$$

Then

$$\int_0^{a} (2\sin x + 4\cos x)\,dx = \left[-2\cos x + 4\sin x\right]_{0}^{a} = 2 - 2\cos a + 4\sin a.$$

With the printed value $a = \frac{\pi}{2}$ this equals $2 - 0 + 4 = 6$. As printed the value is not determined, because the bound of $x$ is missing.
