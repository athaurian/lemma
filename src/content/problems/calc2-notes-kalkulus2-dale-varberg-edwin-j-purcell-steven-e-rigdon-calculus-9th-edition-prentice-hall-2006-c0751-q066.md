---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q066"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps145"
question_number: 5
question_label: "14.5 Exercise 5"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q066.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 772)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-8, evaluate $\displaystyle\iint_G g(x, y, z)\,dS$.

$g(x, y, z) = \sqrt{4x^2 + 4y^2 + 1}$; $G$ is the part of $z = x^2 + y^2$ below $y = z$

## Hint

On $G$ the condition $y = z$ becomes $x^2 + y^2 = y$, a disk of radius $1/2$. Notice $g\,dS = (1 + 4r^2)\,dA$.

## Solution

For $z = x^2 + y^2$, $dS = \sqrt{1 + 4x^2 + 4y^2}\,dA$, so $g\,dS = (1 + 4r^2)\,dA$. The condition "below $y = z$" is $x^2 + y^2 \le y$, that is, $x^2 + (y - \frac{1}{2})^2 \le \frac{1}{4}$, a disk of radius $\frac{1}{2}$ and area $\frac{\pi}{4}$ centered at $(0, \frac{1}{2})$.

With $R = \frac{1}{2}$, $\iint x^2\,dA = \iint (y - \frac{1}{2})^2 dA = \frac{\pi R^4}{4} = \frac{\pi}{64}$ and $\iint y\,dA = \frac{1}{2}\cdot\frac{\pi}{4} = \frac{\pi}{8}$, so
$$\iint r^2\,dA = \frac{\pi}{64} + \frac{\pi}{64} + \frac{\pi}{8} - \frac{\pi}{16} = \frac{3\pi}{32}.$$
Therefore
$$\iint_G = \frac{\pi}{4} + 4\cdot\frac{3\pi}{32} = \boxed{\frac{5\pi}{8}}.
