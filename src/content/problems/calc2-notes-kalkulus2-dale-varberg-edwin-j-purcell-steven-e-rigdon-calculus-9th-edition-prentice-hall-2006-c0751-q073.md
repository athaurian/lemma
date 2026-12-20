---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q073"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps145"
question_number: 12
question_label: "14.5 Exercise 12"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q073.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 772)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 9-12, use Theorem B to calculate the flux of $\mathbf{F}$ across $G$.

$\mathbf{F}(x, y, z) = 2\mathbf{i} + 5\mathbf{j} + 3\mathbf{k}$; $G$ is the part of the cone $z = (x^2 + y^2)^{1/2}$ that is inside the cylinder $x^2 + y^2 = 1$.

## Hint

On the cone, $\mathbf{n}\,dS = \left(-\frac{x}{r}, -\frac{y}{r}, 1\right)dx\,dy$. Odd terms integrate to zero over the disk.

## Solution

For $z = r = \sqrt{x^2 + y^2}$, $z_x = x/r$ and $z_y = y/r$, so
$$\mathbf{n}\,dS = \left(-\frac{x}{r}, -\frac{y}{r}, 1\right)dx\,dy.$$
Then
$$\mathbf{F}\cdot\mathbf{n}\,dS = -\frac{2x}{r} - \frac{5y}{r} + 3.$$
Over the unit disk the first two terms are odd, so they integrate to $0$. Hence
$$\text{flux} = \iint_{\text{disk}} 3\,dA = \boxed{3\pi}.
