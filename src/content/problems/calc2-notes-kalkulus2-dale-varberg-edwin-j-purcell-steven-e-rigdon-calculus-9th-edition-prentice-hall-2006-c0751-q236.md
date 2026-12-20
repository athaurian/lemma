---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q236"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 15 Differential Equations - Problem Set 15.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps153"
question_number: 18
question_label: "15.3 Exercise 18"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "differential-equations"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q236.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 795)"
rubric_files: []
has_diagram: false
---

## Problem

The equation derived in Problem 17 is nonlinear, but for small $\theta$ it is customary to approximate it by the equation
$$\frac{d^2\theta}{dt^2} + \frac{g}{L}\theta = 0$$
Here $g = GM/R^2$, where $G$ is a universal constant, $M$ is the mass of the earth, and $R$ is the distance from the pendulum to the center of the earth. Two clocks, with pendulums of length $L_1$ and $L_2$ and located at distances $R_1$ and $R_2$ from the center of the earth, have periods $p_1$ and $p_2$, respectively.
(a) Show that $\dfrac{p_1}{p_2} = \dfrac{R_1\sqrt{L_1}}{R_2\sqrt{L_2}}$.
(b) Find the height of a mountain if a clock that kept perfect time at sea level ($R = 3960$ miles) with $L = 81$ inches had to have its pendulum shortened to $L = 80.85$ inches to keep perfect time at the top of the mountain.

## Hint

The period is $p = 2\pi\sqrt{L/g} = 2\pi R\sqrt{L/(GM)}$.

## Solution

(a) Since $p = 2\pi\sqrt{L/g}$ and $g = GM/R^2$,
$$p = 2\pi R\sqrt{\frac{L}{GM}}, \qquad \frac{p_1}{p_2} = \frac{R_1\sqrt{L_1}}{R_2\sqrt{L_2}}.$$

(b) Equal periods give $R_2\sqrt{L_2} = R_1\sqrt{L_1}$, so
$$R_2 = 3960\sqrt{\frac{81}{80.85}} \approx 3963.67\text{ miles}.$$
The height of the mountain is $R_2 - R_1 \approx 3.67$ miles.
