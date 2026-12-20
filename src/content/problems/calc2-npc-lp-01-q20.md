---
id: "calc2-npc-lp-01-q20"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 1: Review Turunan & Integral (Kalkulus 2)"
paper_slug: "calc2-npc-lp-01"
question_number: 20
question_label: "20"
points: null
language: "id"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-01-q20.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP01 - Review Turunan & Integral.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "A handwritten student solution for this problem exists in LP1.pdf (npc-guide/semester-2/Kalku2/LP/LP1.pdf, p. 1). It is not an official rubric and was not treated as one."
---

## Problem

Carilah $\frac{dy}{dx}$:

$$y\cos^2(x) = x\cos^2(y)$$

## Hint

Implicit differentiation on both sides, with the chain rule on $\cos^2(y)$.

## Solution

Differentiate both sides with respect to $x$, using $\frac{d}{dx}\cos^2(x) = -2\cos x\sin x = -\sin(2x)$:

$$y'\cos^2(x) - y\sin(2x) = \cos^2(y) - x\sin(2y)\,y'.$$

Collect the $y'$ terms:

$$y'\left(\cos^2(x) + x\sin(2y)\right) = \cos^2(y) + y\sin(2x),$$

so

$$\boxed{\frac{dy}{dx} = \frac{\cos^2(y) + y\sin(2x)}{\cos^2(x) + x\sin(2y)}}.$$
