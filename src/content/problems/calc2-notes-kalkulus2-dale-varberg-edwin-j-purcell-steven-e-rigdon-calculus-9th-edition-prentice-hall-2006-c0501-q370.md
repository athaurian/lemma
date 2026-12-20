---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q370"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps103"
question_number: 49
question_label: "10.3 Exercise 49"
points: null
language: "en"
topics:
  - "conic-sections"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q370.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 538)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 49–52, continue the directions for Problems 43–48. After finding $\cot 2\theta$, you will need to use one of the identities $\sin\theta = \pm\sqrt{(1-\cos 2\theta)/2}$ or $\cos\theta = \pm\sqrt{(1+\cos 2\theta)/2}$ in order to determine $\theta$.

$$4x^2 - 3xy = 18$$

## Hint

Here $A = 4$, $B = -3$ and $C = 0$, so $\cot 2\theta = -\frac{4}{3}$.

## Solution

$$\cot 2\theta = \frac{A-C}{B} = \frac{4-0}{-3} = -\frac{4}{3}.$$

Since $0 < 2\theta < \pi$ and the cotangent is negative, $2\theta$ lies in the second quadrant with $\cos 2\theta = -\frac{4}{5}$. Then

$$\sin\theta = \sqrt{\frac{1-\cos 2\theta}{2}} = \sqrt{\frac{9}{10}} = \frac{3}{\sqrt{10}}, \qquad \cos\theta = \sqrt{\frac{1+\cos 2\theta}{2}} = \sqrt{\frac{1}{10}} = \frac{1}{\sqrt{10}}.$$

The rotation formulas are

$$x = \frac{u-3v}{\sqrt{10}}, \qquad y = \frac{3u+v}{\sqrt{10}}.$$

Substituting,

$$4x^2 - 3xy = \frac{4(u-3v)^2 - 3(u-3v)(3u+v)}{10} = \frac{-5u^2 + 45v^2}{10} = -\frac{u^2}{2} + \frac{9v^2}{2}.$$

The equation becomes

$$-\frac{u^2}{2} + \frac{9v^2}{2} = 18, \qquad -u^2 + 9v^2 = 36, \qquad \frac{v^2}{4} - \frac{u^2}{36} = 1.$$

The graph is a hyperbola centered at the origin that opens along the $v$-axis.
