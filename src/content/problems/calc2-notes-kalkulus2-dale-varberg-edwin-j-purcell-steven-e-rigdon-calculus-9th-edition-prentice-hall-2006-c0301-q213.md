---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q213"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.8, Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ch05-st"
question_number: 14
question_label: "14"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q213.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 332)"
rubric_files: []
has_diagram: false
---

## Problem

Find the total force exerted by the water in a right circular cylinder with height 3 feet and radius 8 feet

(a) on the lateral surface, and

(b) on the bottom surface.

## Hint

Force is pressure times area. The pressure at depth $y$ is the weight density times $y$, and the lateral surface is split into horizontal strips.

## Solution

Assume the cylinder is full of water, with weight density $62.4$ lb/ft$^3$.

(a) At depth $y$ a horizontal strip of the lateral surface has area $2\pi(8)\, dy = 16\pi\, dy$, so the force on it is $62.4y\cdot 16\pi\, dy$:

$$F_{\text{lat}} = \int_0^3 62.4(16\pi)y\, dy = 62.4\cdot 16\pi\cdot\frac{9}{2} = 4492.8\pi \approx 14{,}115 \text{ lb}.$$

(b) The bottom is at depth 3 ft and has area $\pi(8)^2 = 64\pi$:

$$F_{\text{bottom}} = 62.4\cdot 3\cdot 64\pi = 11980.8\pi \approx 37{,}639 \text{ lb}.$$

$$\boxed{F_{\text{lat}} = 4492.8\pi \approx 14{,}115 \text{ lb}, \qquad F_{\text{bottom}} = 11980.8\pi \approx 37{,}639 \text{ lb}}$$
