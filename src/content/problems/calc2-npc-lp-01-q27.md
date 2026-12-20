---
id: "calc2-npc-lp-01-q27"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 1: Review Turunan & Integral (Kalkulus 2)"
paper_slug: "calc2-npc-lp-01"
question_number: 27
question_label: "7"
points: null
language: "id"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-01-q27.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP01 - Review Turunan & Integral.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Carilah hasil dari integral berikut:

$$\int x\arcsin(xa)\,dx$$

## Hint

Integrate by parts with $u = \arcsin(ax)$ and $dv = x\,dx$, then evaluate the remaining integral with the substitution $ax = \sin\theta$.

## Solution

For $a \neq 0$, integrate by parts with $u = \arcsin(ax)$, $dv = x\,dx$: then $du = \frac{a\,dx}{\sqrt{1 - a^2x^2}}$ and $v = \frac{x^2}{2}$, so

$$I = \frac{x^2}{2}\arcsin(ax) - \frac{a}{2}\int\frac{x^2}{\sqrt{1 - a^2x^2}}\,dx.$$

For the remaining integral set $ax = \sin\theta$, so $x = \frac{\sin\theta}{a}$, $dx = \frac{\cos\theta}{a}\,d\theta$ and $\sqrt{1 - a^2x^2} = \cos\theta$:

$$\int\frac{x^2}{\sqrt{1 - a^2x^2}}\,dx = \frac{1}{a^3}\int\sin^2\theta\,d\theta = \frac{1}{a^3}\left(\frac{\theta}{2} - \frac{\sin 2\theta}{4}\right) = \frac{\arcsin(ax)}{2a^3} - \frac{x\sqrt{1 - a^2x^2}}{2a^2}.$$

Substituting back,

$$I = \frac{x^2}{2}\arcsin(ax) - \frac{a}{2}\left(\frac{\arcsin(ax)}{2a^3} - \frac{x\sqrt{1 - a^2x^2}}{2a^2}\right),$$

so

$$\boxed{\int x\arcsin(ax)\,dx = \frac{x^2}{2}\arcsin(ax) - \frac{\arcsin(ax)}{4a^2} + \frac{x\sqrt{1 - a^2x^2}}{4a} + C}.$$
