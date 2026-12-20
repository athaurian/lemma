---
id: "calc2-npc-lp-01-q19"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 1: Review Turunan & Integral (Kalkulus 2)"
paper_slug: "calc2-npc-lp-01"
question_number: 19
question_label: "19"
points: null
language: "id"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-01-q19.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP01 - Review Turunan & Integral.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Carilah $\frac{dy}{dx}$:

$$y = e^x\cos(2x)$$

## Hint

Product rule with $e^x$ and $\cos(2x)$; the second factor needs the chain rule.

## Solution

By the product rule,

$$\frac{dy}{dx} = e^x\cos(2x) + e^x\cdot\frac{d}{dx}\cos(2x) = e^x\cos(2x) - 2e^x\sin(2x).$$

Hence

$$\boxed{\frac{dy}{dx} = e^x\left(\cos(2x) - 2\sin(2x)\right)}.$$
