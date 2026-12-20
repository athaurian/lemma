---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q119"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.6, Problem Set 5.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps56"
question_number: 20
question_label: "20"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "self-derived"

source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 323)"
rubric_files: []
has_diagram: false
---

## Problem

Repeat Problem 19 for the laminas $R_1$ and $R_2$ shown in Figure 19.

## Hint

In Figure 19 the lamina $R_1$ lies between $y = g(x)$ and $y = h(x)$, while $R_2$ lies between $y = f(x)$ and $y = g(x)$ over the same interval. Split each integral as a difference of two integrals.

## Solution

I restate what is to be shown. For the laminas $R_1$ and $R_2$ of Figure 19 and their union $R_3 = R_1 \cup R_2$, with $m$, $M_y$ and $M_x$ denoting mass and moments about the $y$- and $x$-axes,

$$m(R_3) = m(R_1) + m(R_2), \qquad M_y(R_3) = M_y(R_1) + M_y(R_2), \qquad M_x(R_3) = M_x(R_1) + M_x(R_2).$$

In Figure 19 both laminas lie over the interval $[a, b]$. $R_1$ lies between $y = g(x)$ and $y = h(x)$, $R_2$ lies between $y = f(x)$ and $y = g(x)$, with $f \le g \le h$ on $[a, b]$, and $R_3$ lies between $f$ and $h$. With density $\delta$,

$$m(R_1) + m(R_2) = \delta\int_a^b [h(x) - g(x)]\,dx + \delta\int_a^b [g(x) - f(x)]\,dx = \delta\int_a^b [h(x) - f(x)]\,dx = m(R_3),$$

$$M_y(R_1) + M_y(R_2) = \delta\int_a^b x[h(x) - g(x)]\,dx + \delta\int_a^b x[g(x) - f(x)]\,dx = \delta\int_a^b x[h(x) - f(x)]\,dx = M_y(R_3),$$

$$M_x(R_1) + M_x(R_2) = \frac{\delta}{2}\int_a^b \left[(h(x))^2 - (g(x))^2\right]dx + \frac{\delta}{2}\int_a^b \left[(g(x))^2 - (f(x))^2\right]dx = \frac{\delta}{2}\int_a^b \left[(h(x))^2 - (f(x))^2\right]dx = M_x(R_3).$$

The middle terms cancel in each line, which proves all three statements. $\blacksquare$
