---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q38"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 3 Applications of the Derivative - Problem Set 3.7 - Solving Equations Numerically"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 38
question_label: "3.7 Exercise 38"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q38.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 206)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

After differentiating and setting the result equal to zero, many practical max-min problems lead to an equation that cannot be solved exactly. For the following problems, use a numerical method to approximate the solution to the problem.

An 8-foot-wide hallway makes a turn as shown in Figure 9. What is the length of the longest thin rod that can be carried around the corner?

## Hint

Both hallways are 8 ft wide and the turn is $105^\circ$ (Figure 9); for a rod at angle $\theta$, the length that just clears the corner is $8\csc\theta + 8\csc(105^\circ - \theta)$.

## Solution

Both hallways are 8 ft wide, and Figure 9 shows the turn through $105^\circ$. Let $\theta$ be the angle the rod makes with the first hallway wall. The rod just clears the corner when it touches both outer walls and the inner corner, so its length is
$$L(\theta) = 8\csc\theta + 8\csc(105^\circ - \theta), \quad 0 < \theta < 105^\circ.$$
Since the two widths are equal, $L$ is symmetric about $\theta = 52.5^\circ$, where it has its minimum (indeed $L \to \infty$ as $\theta \to 0$ or $105^\circ$). Thus the longest rod that can be carried around the corner is
$$L = 16\csc 52.5^\circ \approx \boxed{20.17 \text{ ft}}.$$
