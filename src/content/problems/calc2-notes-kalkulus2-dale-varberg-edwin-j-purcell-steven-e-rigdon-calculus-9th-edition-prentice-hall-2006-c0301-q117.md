---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q117"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.6, Problem Set 5.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps56"
question_number: 18
question_label: "18"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q117.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 323)"
rubric_files: []
has_diagram: false
---

## Problem

For the homogeneous lamina shown in Figure 17, find $m$, $M_y$, $M_x$, $\bar{x}$, and $\bar{y}$.

## Hint

Figure 17 shows the trapezoid with vertices $(0,0)$, $(1,1)$, $(3,1)$, $(3,0)$. With unit density, $m$ is its area and the moments are $\int x\,y\,dx$ and $\frac{1}{2}\int y^2\,dx$.

## Solution

From Figure 17 the lamina is the trapezoid bounded below by $y = 0$, above by $y = 1$ for $1 \le x \le 3$, and by the line $y = x$ for $0 \le x \le 1$. Take $\delta = 1$. Then

$$m = \int_0^1 x\,dx + \int_1^3 1\,dx = \frac{1}{2} + 2 = \frac{5}{2},$$

$$M_y = \int_0^1 x\cdot x\,dx + \int_1^3 x\,dx = \frac{1}{3} + 4 = \frac{13}{3},$$

$$M_x = \frac{1}{2}\int_0^1 x^2\,dx + \frac{1}{2}\int_1^3 1\,dx = \frac{1}{6} + 1 = \frac{7}{6}.$$

Therefore

$$\bar{x} = \frac{13/3}{5/2} = \frac{26}{15}, \qquad \bar{y} = \frac{7/6}{5/2} = \frac{7}{15}.$$

$$\boxed{m = \frac{5}{2}, \quad M_y = \frac{13}{3}, \quad M_x = \frac{7}{6}, \quad \bar{x} = \frac{26}{15}, \quad \bar{y} = \frac{7}{15}}$$
