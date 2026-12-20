---
id: "calc2-npc-lp-01-q21"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 1: Review Turunan & Integral (Kalkulus 2)"
paper_slug: "calc2-npc-lp-01"
question_number: 21
question_label: "1"
points: null
language: "id"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-01-q21.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP01 - Review Turunan & Integral.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Hasil dari integral $\int x e^x\,dx$ dapat dinyatakan dalam bentuk $a e^x(bx + d) + C$ dengan $a, b, d \in \mathbb{R}$ dan $C$ adalah konstanta integrasi. Tentukan nilai dari $a + b + 2d$.

## Hint

Integrate by parts with $u = x$ and $dv = e^x\,dx$, then match coefficients with $a e^x(bx + d)$.

## Solution

Integrate by parts with $u = x$, $dv = e^x\,dx$, so $du = dx$ and $v = e^x$:

$$\int x e^x\,dx = x e^x - \int e^x\,dx = x e^x - e^x + C = e^x(x - 1) + C.$$

Comparing $e^x(x - 1)$ with $a e^x(bx + d)$ gives $a = 1$, $b = 1$, $d = -1$. Hence

$$a + b + 2d = 1 + 1 + 2(-1) = \boxed{0}.$$
