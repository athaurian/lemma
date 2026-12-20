---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q284"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps102"
question_number: 40
question_label: "10.2 Exercise 40"
points: null
language: "en"
topics:
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q284.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 530)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 35-42, find the equation of the tangent line to the given curve at the given point.

$$x^2 - y^2 = -1 \text{ at } (\sqrt{2}, \sqrt{3})$$

## Hint

Differentiate implicitly, or use $\frac{x x_0}{A} - \frac{y y_0}{B} = 1$ after writing the curve as $\frac{y^2}{1} - \frac{x^2}{1} = 1$.

## Solution

The point satisfies $2 - 3 = -1$. Differentiating $x^2 - y^2 = -1$ gives $2x - 2y\,y' = 0$, so the slope at $(\sqrt{2}, \sqrt{3})$ is

$$y' = \frac{x}{y} = \frac{\sqrt{2}}{\sqrt{3}}.$$

The tangent is

$$y - \sqrt{3} = \frac{\sqrt{2}}{\sqrt{3}}(x - \sqrt{2}) \implies \sqrt{3}\,y - 3 = \sqrt{2}\,x - 2 \implies \sqrt{2}\,x - \sqrt{3}\,y = -1.$$
