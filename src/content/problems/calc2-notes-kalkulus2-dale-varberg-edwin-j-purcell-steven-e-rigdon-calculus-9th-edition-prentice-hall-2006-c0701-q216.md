---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q216"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Chapter 13 Review"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 10
question_label: "13.10 Concepts Test 10"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "true-false"
choices:
  - key: "T"
    text: "True"
  - key: "F"
    text: "False"
correct_choice: "T"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q216.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 737)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

If $\delta(x,y) = y^2/(1+x^2)$ gives the density of the lamina $\{(x,y): 0 \le x \le 1, 0 \le y \le 1\}$, we know without calculating that $\bar x < \frac{1}{2}$ and $\bar y > \frac{1}{2}$.

## Hint

The density decreases as $x$ grows and increases as $y$ grows, so the mass is shifted toward small $x$ and large $y$.

## Solution

On the unit square the density $\delta = y^2/(1+x^2)$ is a decreasing function of $x$ and an increasing function of $y$. The center of mass is the density-weighted average position, so the mass is concentrated toward $x=0$ and toward $y=1$, giving $\bar x < \frac{1}{2}$ and $\bar y > \frac{1}{2}$. Explicitly,
$$m = \frac{\pi}{4}\cdot\frac{1}{3} = \frac{\pi}{12}, \qquad \bar x = \frac{1}{m}\int_0^1\frac{x}{1+x^2}\,dx\int_0^1 y^2\,dy = \frac{2\ln 2}{\pi} \approx 0.441 < \frac{1}{2},$$
$$\bar y = \frac{1}{m}\int_0^1\frac{dx}{1+x^2}\int_0^1 y^3\,dy = \frac{3}{4} > \frac{1}{2}.$$
The assertion is **true**.
