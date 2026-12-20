---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q37"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 3 Applications of the Derivative - Problem Set 3.7 - Solving Equations Numerically"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 37
question_label: "3.7 Exercise 37"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q37.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 206)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

After differentiating and setting the result equal to zero, many practical max-min problems lead to an equation that cannot be solved exactly. For the following problems, use a numerical method to approximate the solution to the problem.

Two hallways meet in a right angle as shown in Figure 6 of Section 3.4, except the widths of the hallways are 8.6 feet and 6.2 feet. What is the length of the longest thin rod that can be carried around the corner?

## Hint

For a rod at angle $\theta$, the length that just clears the corner is $L(\theta) = a\csc\theta + b\sec\theta$; minimize it.

## Solution

Let the hallway widths be $a = 8.6$ and $b = 6.2$ ft, and let $\theta$ be the angle the rod makes with the floor of the first hallway. The rod just clears the corner when it touches both outer walls and the inner corner, giving
$$L(\theta) = a\csc\theta + b\sec\theta = \frac{8.6}{\sin\theta} + \frac{6.2}{\cos\theta}, \quad 0 < \theta < \frac{\pi}{2}.$$
The longest rod that can be carried around is the minimum of $L(\theta)$ (a longer rod would be blocked at some angle). Setting
$$L'(\theta) = -8.6\frac{\cos\theta}{\sin^2\theta} + 6.2\frac{\sin\theta}{\cos^2\theta} = 0$$
and solving numerically gives $\theta \approx 0.83983$ rad. Then
$$L_{\min} = \left(a^{2/3} + b^{2/3}\right)^{3/2} = \left(8.6^{2/3} + 6.2^{2/3}\right)^{3/2} \approx \boxed{20.84 \text{ ft}}.$$
