---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q127"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 3 Applications of the Derivative - Problem Set 3.9 - Introduction to Differential Equations"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 34
question_label: "3.9 Exercise 34"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q127.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 218)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

A hot-air balloon left the ground rising at 4 feet per second. Sixteen seconds later, Victoria threw a ball straight up to her friend Colleen in the balloon. At what speed did she throw the ball if it just made it to Colleen?

## Hint

At time $\tau$ after the throw, ball and balloon must have the same height, and the ball's speed must just match the balloon's.

## Solution

After $\tau$ seconds, the balloon is at height $64 + 4\tau$ (it rose $16\cdot 4$ ft before the throw). The ball's height is $v_0\tau - 16\tau^2$ and its velocity is $v_0 - 32\tau$.

"Just made it" means the ball is at its highest relative to the balloon: its velocity equals the balloon's, $v_0 - 32\tau = 4$, and its height matches:
$$v_0\tau - 16\tau^2 = 64 + 4\tau.$$
With $v_0 = 4 + 32\tau$:
$$(4 + 32\tau)\tau - 16\tau^2 = 64 + 4\tau \;\Longrightarrow\; 16\tau^2 = 64 \;\Longrightarrow\; \tau = 2.$$
Hence
$$\boxed{v_0 = 4 + 32(2) = 68 \text{ ft/s}}.$$
