---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q411"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps123"
question_number: 22
question_label: "12.3 Exercise 22"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q411.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 643 / book p. 634)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 17-26, describe the largest set $S$ on which it is correct to say that $f$ is continuous.

$$f(x,y) = \begin{cases} \frac{\sin(xy)}{xy} & \text{if } xy \ne 0 \\ 1 & \text{if } xy = 0 \end{cases}$$

## Hint

Check the limit as $xy \to 0$.

## Solution

The only problematic points are where $xy = 0$. Letting $u = xy \to 0$,

$$\lim_{(x,y)\to(x_0,0)}\frac{\sin(xy)}{xy} = \lim_{u\to0}\frac{\sin u}{u} = 1 = f(x_0,0),$$

so the function agrees with its limit on the axes and is continuous everywhere:

$$S = \mathbb{R}^2.$$
