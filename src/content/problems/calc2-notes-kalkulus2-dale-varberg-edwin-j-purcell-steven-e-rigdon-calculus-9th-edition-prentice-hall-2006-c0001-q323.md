---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q323"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus (9e) - Problem Set 0.5"
paper_slug: "varberg-calculus-9e-ps05"
question_number: 44
question_label: "44"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q323.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 43)"
rubric_files: []
has_diagram: false
---

## Problem

A baseball diamond is a square with sides of 90 feet. A player, after hitting a home run, loped around the diamond at 10 feet per second. Let $s$ represent the player's distance from home plate after $t$ seconds.

(a) Express $s$ as a function of $t$ by means of a four-part formula.
(b) Express $s$ as a function of $t$ by means of a three-part formula.

## Hint

One circuit of the diamond is 360 feet, so the trip takes 36 seconds. Place home plate at the origin and find the player's coordinates on each side, then compute the straight-line distance from home.

## Solution

The player covers 90 feet in 9 seconds per side, so the trip takes 36 seconds. With home plate at $(0, 0)$, first base at $(90, 0)$, second base at $(90, 90)$, and third base at $(0, 90)$, the distance from home is $s = \sqrt{x^{2} + y^{2}}$ for the position $(x, y)$ at time $t$.

(a) Four-part formula, one part per side:

$$s(t) = \begin{cases} 10t & \text{if } 0 \le t \le 9 \\ \sqrt{8100 + (10t - 90)^{2}} & \text{if } 9 \le t \le 18 \\ \sqrt{8100 + (270 - 10t)^{2}} & \text{if } 18 \le t \le 27 \\ 360 - 10t & \text{if } 27 \le t \le 36 \end{cases}$$

On the first side the distance grows linearly from $0$ to $90$. On the second side the player is at $(90, 10(t - 9))$, on the third side at $(270 - 10t, 90)$, and on the last side the distance falls linearly from $90$ at $t = 27$ to $0$ at $t = 36$.

(b) Three-part formula, combining the two middle sides with an absolute value:

$$s(t) = \begin{cases} 10t & \text{if } 0 \le t \le 9 \\ \sqrt{8100 + (90 - |10t - 180|)^{2}} & \text{if } 9 \le t \le 27 \\ 360 - 10t & \text{if } 27 \le t \le 36 \end{cases}$$

For $9 \le t \le 27$ the horizontal coordinate is $90$ and the vertical coordinate is $10(t - 9)$ up to second base, then $90 - 10(t - 18)$ after it, which is $90 - |10t - 180|$ in both cases. At $t = 18$ this gives $s = \sqrt{8100 + 8100} = 90\sqrt{2}$, the distance to second base, and at $t = 9$ and $t = 27$ it gives $90$.
