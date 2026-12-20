---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q164"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.7, Problem Set 5.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps57"
question_number: 29
question_label: "29"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q164.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 330)"
rubric_files: []
has_diagram: false
---

## Problem

Suppose that $X$ is a random variable that has a uniform distribution on the interval $[0, 1]$. (See Problem 20.) The point $(1, X)$ is plotted in the plane. Let $Y$ be the distance from $(1, X)$ to the origin. Find the CDF and the PDF of the random variable $Y$. *Hint:* Find the CDF first.

## Hint

The distance is $Y = \sqrt{1 + X^2}$, which ranges over $[1, \sqrt{2}]$. Solve $Y \le y$ as a condition on $X$, then differentiate the CDF.

## Solution

The distance from $(1, X)$ to the origin is
$$Y = \sqrt{1^2 + X^2} = \sqrt{1 + X^2}.$$
Since $X$ lies in $[0, 1]$, $Y$ lies in $[1, \sqrt{2}]$.

For $1 \le y \le \sqrt{2}$,
$$F_Y(y) = P(Y \le y) = P\left(\sqrt{1 + X^2} \le y\right) = P(X^2 \le y^2 - 1) = P\left(X \le \sqrt{y^2 - 1}\right).$$
Because $X$ is uniform on $[0, 1]$, $P(X \le s) = s$ for $0 \le s \le 1$, so
$$F_Y(y) = \sqrt{y^2 - 1}.$$
Also $F_Y(y) = 0$ for $y < 1$ and $F_Y(y) = 1$ for $y > \sqrt{2}$.

Differentiating for $1 < y < \sqrt{2}$,
$$f_Y(y) = F_Y'(y) = \frac{y}{\sqrt{y^2 - 1}}.$$

$$\boxed{F_Y(y) = \begin{cases} 0, & y < 1 \\ \sqrt{y^2 - 1}, & 1 \le y \le \sqrt{2} \\ 1, & y > \sqrt{2} \end{cases} \qquad f_Y(y) = \frac{y}{\sqrt{y^2-1}}, \ 1 < y < \sqrt{2}}$$
