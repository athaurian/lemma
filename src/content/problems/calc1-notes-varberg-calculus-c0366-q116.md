---
id: "calc1-notes-varberg-calculus-c0366-q116"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - 6.8 Chapter Review - Sample Test Problems"
paper_slug: "calc1-notes-varberg-calculus-c0366"
question_number: 14
question_label: "6.8 Sample Test 14"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0366-q116.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 371)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the total force exerted by the water in a right circular cylinder with height 3 feet and radius 8 feet

(a) on the lateral surface, and

(b) on the bottom surface.

## Hint

At depth $3-y$, pressure is $62.4(3-y)$; integrate over the lateral surface, and multiply pressure at the bottom by its area.

## Solution

Take $y$ as the height above the bottom, so the depth is $3-y$.

(a) A strip of the lateral surface at height $y$ has area $2\pi(8)\,dy$ and pressure $62.4(3-y)$:
$$F_{\text{lat}} = \int_0^3 62.4(3-y)\,16\pi\,dy = 62.4\cdot 16\pi\cdot\frac{9}{2} = \boxed{4492.8\pi} \approx 14{,}115 \text{ lb}.$$

(b) The pressure on the bottom is $62.4\cdot 3$ lb/ft² and its area is $\pi(8)^2$:
$$F_{\text{bot}} = 62.4\cdot 3\cdot 64\pi = \boxed{11980.8\pi} \approx 37{,}639 \text{ lb}.$$
